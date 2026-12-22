import { connection, NextResponse } from "next/server";
import { hasActiveSession } from "@/lib/access";

export async function GET() {
  await connection();
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  try {
    if (!await hasActiveSession()) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401, headers });
    }
    return NextResponse.json({ authenticated: true }, { headers });
  } catch (error) {
    console.error("Could not check session:", error);
    return NextResponse.json({ error: "access_unavailable" }, { status: 503, headers });
  }
}
