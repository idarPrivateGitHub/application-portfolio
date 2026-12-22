import { NextResponse } from "next/server";
import { connection } from "next/server";
import { hasActiveSession } from "@/lib/access";
import { listPrivateDocuments } from "@/lib/private-documents";

export async function GET() {
  await connection();
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  try {
    if (!await hasActiveSession()) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401, headers });
    }
    const documents = await listPrivateDocuments();
    return NextResponse.json({ documents }, { headers });
  } catch (error) {
    console.error("Could not list private documents:", error);
    return NextResponse.json({ error: "documents_unavailable" }, { status: 503, headers });
  }
}
