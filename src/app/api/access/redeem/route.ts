import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  AccessConfigurationError,
  consumeAccessAttempt,
  hashClientAddress,
  hashSecret,
  isSameOrigin,
  redeemInvitation,
  SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
} from "@/lib/access";

function json(body: object, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request) || !request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "invalid_request" }, 403);
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > 1024) {
    return json({ error: "request_too_large" }, 413);
  }

  let body: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return json({ error: "invalid_request" }, 400);

    const decoder = new TextDecoder();
    let text = "";
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 1024) {
        await reader.cancel();
        return json({ error: "request_too_large" }, 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    body = JSON.parse(text);
  } catch {
    return json({ error: "invalid_request" }, 400);
  }

  const code = typeof body === "object" && body !== null && "code" in body
    ? body.code
    : undefined;
  if (typeof code !== "string" || !/^[A-Za-z0-9_-]{43}$/.test(code.trim())) {
    return json({ error: "invalid_invitation" }, 401);
  }

  const forwardedAddress = request.headers.get("x-forwarded-for")
    ?.split(",")
    .map((value) => value.trim())
    .filter(Boolean)
    .at(-1);
  const address = request.headers.get("x-real-ip")?.trim()
    || forwardedAddress
    || (process.env.NODE_ENV === "production" ? "" : "local-development");
  if (!address) return json({ error: "access_unavailable" }, 503);

  try {
    const attempt = await consumeAccessAttempt(hashClientAddress(address));
    if (attempt.error) throw attempt.error;
    if (attempt.data !== true) return json({ error: "too_many_attempts" }, 429);

    const sessionToken = randomBytes(32).toString("base64url");
    const sessionExpiresAt = new Date(Date.now() + SESSION_MAX_AGE_SECONDS * 1000);
    const redemption = await redeemInvitation(
      hashSecret(code.trim()),
      hashSecret(sessionToken),
      sessionExpiresAt.toISOString(),
    );
    if (redemption.error) throw redemption.error;
    if (redemption.data !== true) return json({ error: "invalid_invitation" }, 401);

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
      expires: sessionExpiresAt,
    });

    return json({ ok: true });
  } catch (error) {
    if (error instanceof AccessConfigurationError) {
      return json({ error: "access_unavailable" }, 503);
    }
    console.error("Invitation redemption failed:", error);
    return json({ error: "access_unavailable" }, 503);
  }
}
