import { NextResponse } from "next/server";
import { connection } from "next/server";
import { hasDocumentAccess, listPrivateDocuments } from "@/lib/private-documents";

export async function GET() {
  await connection();
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  try {
    if (!await hasDocumentAccess()) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401, headers });
    }
    const documents = await listPrivateDocuments();
    return NextResponse.json({ documents }, { headers });
  } catch (error) {
    console.error("Could not list private documents:", error);
    return NextResponse.json({ error: "documents_unavailable" }, { status: 503, headers });
  }
}
