import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import {
  AccessConfigurationError,
  hashSecret,
  isSameOrigin,
  revokeSession,
  SESSION_COOKIE,
} from "@/lib/access";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "invalid_request" }, { status: 403 });
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    try {
      const { error } = await revokeSession(hashSecret(token));
      if (error) throw error;
    } catch (error) {
      if (error instanceof AccessConfigurationError) {
        return NextResponse.json({ error: "access_unavailable" }, { status: 503 });
      }
      console.error("Session revocation failed:", error);
      return NextResponse.json({ error: "access_unavailable" }, { status: 503 });
    }
  }

  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
    expires: new Date(0),
  });
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
