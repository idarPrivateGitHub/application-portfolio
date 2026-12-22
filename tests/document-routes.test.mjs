import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";

const ids = ["cv", "diploma", "transcript", "references"];
const files = new Map();
let bucketPublic = false;
let sessionValid = true;
let sessionFailure = false;
let backendFailure = false;
let backend;
let app;
let appUrl;
let requests = [];
const sessionHeaders = { Cookie: "__Host-portfolio_session=test-session" };

async function listen(server) {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  return server.address().port;
}

function json(response, value, status = 200) {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(value));
}

before(async () => {
  for (const id of ids) {
    const pdf = await PDFDocument.create();
    pdf.addPage([200, 200]);
    files.set(`${id}.de.pdf`, Buffer.from(await pdf.save()));
  }

  backend = createServer((request, response) => {
    const path = new URL(request.url, "http://localhost").pathname;
    requests.push(path);
    if (path === "/rest/v1/rpc/validate_portfolio_session") {
      return sessionFailure ? json(response, { message: "Unavailable" }, 503) : json(response, sessionValid);
    }
    if (path === "/storage/v1/bucket/application-documents") {
      return backendFailure
        ? json(response, { message: "Unavailable" }, 503)
        : json(response, { id: "application-documents", public: bucketPublic });
    }
    if (path === "/storage/v1/object/list/application-documents") {
      return json(response, [...files.entries()].map(([name, file]) => ({ name, metadata: { size: file.length } })));
    }
    const prefix = "/storage/v1/object/application-documents/";
    if (path.startsWith(prefix)) {
      const file = files.get(decodeURIComponent(path.slice(prefix.length)));
      if (!file) return json(response, { message: "Not found" }, 404);
      response.writeHead(200, { "Content-Type": "application/pdf" });
      return response.end(file);
    }
    return json(response, { message: `Unexpected request: ${path}` }, 404);
  });
  const backendPort = await listen(backend);
  const reservation = createServer();
  const port = await listen(reservation);
  await new Promise((resolve) => reservation.close(resolve));
  appUrl = `http://127.0.0.1:${port}`;
  app = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], {
    env: {
      ...process.env,
      NODE_ENV: "production",
      SUPABASE_URL: `http://127.0.0.1:${backendPort}`,
      SUPABASE_SERVICE_ROLE_KEY: "sb_secret_test_only",
      RATE_LIMIT_SECRET: "test-secret-only-not-used-for-real-access",
    },
    stdio: "ignore",
  });
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    if (app.exitCode !== null) throw new Error("Next.js test server exited before starting.");
    try {
      await fetch(appUrl);
      ready = true;
      break;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  if (!ready) throw new Error("Next.js test server did not start.");
});

after(async () => {
  if (app && app.exitCode === null) {
    const exited = once(app, "exit");
    app.kill();
    await exited;
  }
  if (backend?.listening) await new Promise((resolve) => backend.close(resolve));
});

test("unauthenticated and revoked requests never access storage", async () => {
  requests = [];
  for (const path of ["/api/documents", "/api/documents/cv", "/api/documents/combined", "/api/documents/zip"]) {
    const response = await fetch(appUrl + path);
    assert.equal(response.status, 401);
    assert.match(response.headers.get("cache-control"), /no-store/);
  }
  assert.equal(requests.length, 0);

  sessionValid = false;
  const response = await fetch(appUrl + "/api/documents/cv", { headers: sessionHeaders });
  assert.equal(response.status, 401);
  assert.equal((await fetch(appUrl + "/api/documents/combined", { headers: sessionHeaders })).status, 401);
  assert.equal((await fetch(appUrl + "/api/documents/zip", { headers: sessionHeaders })).status, 401);
  assert.equal(requests.some((path) => path.startsWith("/storage/")), false);
  sessionValid = true;
});

test("session status distinguishes active, revoked, and unavailable sessions", async () => {
  let response = await fetch(appUrl + "/api/access/session");
  assert.equal(response.status, 401);
  assert.match(response.headers.get("cache-control"), /no-store/);

  response = await fetch(appUrl + "/api/access/session", { headers: sessionHeaders });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { authenticated: true });

  sessionValid = false;
  response = await fetch(appUrl + "/api/access/session", { headers: sessionHeaders });
  assert.equal(response.status, 401);
  sessionValid = true;

  sessionFailure = true;
  response = await fetch(appUrl + "/api/access/session", { headers: sessionHeaders });
  assert.equal(response.status, 503);
  sessionFailure = false;
});

test("authorized listing, preview and download return private responses", async () => {
  const listing = await fetch(appUrl + "/api/documents", { headers: sessionHeaders });
  assert.equal(listing.status, 200);
  assert.deepEqual((await listing.json()).documents, ids.map((id) => ({ id, language: "de" })));
  assert.match(listing.headers.get("cache-control"), /no-store/);

  for (const id of ids) {
    const preview = await fetch(`${appUrl}/api/documents/${id}?view=inline`, { headers: sessionHeaders });
    assert.equal(preview.status, 200);
    assert.match(preview.headers.get("content-disposition"), /^inline/);
    assert.equal(preview.headers.get("content-type"), "application/pdf");
    assert.match(preview.headers.get("cache-control"), /no-store/);
    assert.match(preview.headers.get("x-content-type-options"), /nosniff/);
    assert.deepEqual(Buffer.from(await preview.arrayBuffer()), files.get(`${id}.de.pdf`));
    const download = await fetch(`${appUrl}/api/documents/${id}`, { headers: sessionHeaders });
    assert.equal(download.status, 200);
    assert.match(download.headers.get("content-disposition"), /^attachment/);
    assert.deepEqual(Buffer.from(await download.arrayBuffer()), files.get(`${id}.de.pdf`));
  }
  assert.equal((await fetch(appUrl + "/api/documents/unknown", { headers: sessionHeaders })).status, 404);
});

test("combined PDF and ZIP contain all four original categories", async () => {
  const combined = await fetch(appUrl + "/api/documents/combined", { headers: sessionHeaders });
  assert.equal(combined.status, 200);
  assert.equal((await PDFDocument.load(await combined.arrayBuffer())).getPageCount(), 4);

  const zipped = await fetch(appUrl + "/api/documents/zip", { headers: sessionHeaders });
  assert.equal(zipped.status, 200);
  assert.equal(zipped.headers.get("content-type"), "application/zip");
  const zip = await JSZip.loadAsync(await zipped.arrayBuffer());
  assert.deepEqual(Object.keys(zip.files).sort(), [...files.keys()].sort());
  for (const [name, bytes] of files) {
    assert.deepEqual(await zip.file(name).async("nodebuffer"), bytes);
  }
});

test("missing, duplicate, public-bucket and backend-error states fail safely", async () => {
  const saved = files.get("cv.de.pdf");
  files.delete("cv.de.pdf");
  assert.equal((await fetch(appUrl + "/api/documents/cv", { headers: sessionHeaders })).status, 404);
  assert.equal((await fetch(appUrl + "/api/documents/zip", { headers: sessionHeaders })).status, 404);
  files.set("cv.de.pdf", saved);
  files.set("cv.en.pdf", saved);
  assert.equal((await fetch(appUrl + "/api/documents", { headers: sessionHeaders })).status, 503);
  files.delete("cv.en.pdf");
  files.set("cv.de.pdf", Buffer.from("not a PDF"));
  assert.equal((await fetch(appUrl + "/api/documents/cv", { headers: sessionHeaders })).status, 503);
  files.set("cv.de.pdf", Buffer.alloc(10 * 1024 * 1024 + 1));
  assert.equal((await fetch(appUrl + "/api/documents/cv", { headers: sessionHeaders })).status, 503);
  files.set("cv.de.pdf", saved);
  bucketPublic = true;
  assert.equal((await fetch(appUrl + "/api/documents/cv", { headers: sessionHeaders })).status, 503);
  bucketPublic = false;
  backendFailure = true;
  assert.equal((await fetch(appUrl + "/api/documents", { headers: sessionHeaders })).status, 503);
  backendFailure = false;
});
