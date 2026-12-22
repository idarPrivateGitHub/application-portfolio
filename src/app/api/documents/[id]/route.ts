import { NextResponse } from "next/server";
import { connection } from "next/server";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";
import { documentIds } from "@/lib/documents";
import { hasActiveSession } from "@/lib/access";
import { listPrivateDocuments, readPrivateDocument } from "@/lib/private-documents";

const headers = {
  "Cache-Control": "private, no-store",
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; sandbox; frame-ancestors 'none'",
  "X-Frame-Options": "DENY",
};

function errorResponse(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers });
}

export async function GET(request: Request, context: RouteContext<"/api/documents/[id]">) {
  await connection();
  try {
    if (!await hasActiveSession()) return errorResponse("unauthorized", 401);

    const { id } = await context.params;
    if (![...documentIds, "combined", "zip"].some((allowed) => allowed === id)) {
      return errorResponse("not_found", 404);
    }

    const documents = await listPrivateDocuments();
    let bytes: Uint8Array;
    let fileName: string;
    let contentType = "application/pdf";

    if (id === "combined" || id === "zip") {
      if (documents.length !== documentIds.length) return errorResponse("not_found", 404);
      const files = await Promise.all(documents.map(readPrivateDocument));
      if (id === "combined") {
        const merged = await PDFDocument.create();
        for (const file of files) {
          const source = await PDFDocument.load(file);
          const pages = await merged.copyPages(source, source.getPageIndices());
          pages.forEach((page) => merged.addPage(page));
        }
        bytes = await merged.save();
        fileName = "application.pdf";
      } else {
        const zip = new JSZip();
        documents.forEach((document, index) => {
          zip.file(`${document.id}.${document.language}.pdf`, files[index]);
        });
        bytes = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE" });
        fileName = "application.zip";
        contentType = "application/zip";
      }
    } else {
      const document = documents.find((item) => item.id === id);
      if (!document) return errorResponse("not_found", 404);
      bytes = await readPrivateDocument(document);
      fileName = `${document.id}.${document.language}.pdf`;
    }

    const preview = new URL(request.url).searchParams.get("view") === "inline"
      && id !== "combined" && id !== "zip";
    return new Response(new Uint8Array(bytes), {
      headers: {
        ...headers,
        "Content-Type": contentType,
        "Content-Disposition": `${preview ? "inline" : "attachment"}; filename="${fileName}"`,
      },
    });
  } catch (error) {
    console.error("Could not retrieve private document:", error);
    return errorResponse("documents_unavailable", 503);
  }
}
