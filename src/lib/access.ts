import "server-only";

import { createHash, createHmac } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

export const SESSION_COOKIE = process.env.NODE_ENV === "production"
  ? "__Host-portfolio_session"
  : "portfolio_session";
export const SESSION_MAX_AGE_SECONDS = 24 * 60 * 60;

export class AccessConfigurationError extends Error {
  constructor() {
    super("Invitation access is not configured.");
    this.name = "AccessConfigurationError";
  }
}

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new AccessConfigurationError();
  return value;
}

export function supabaseAdmin() {
  return createClient(
    requiredEnv("SUPABASE_URL"),
    requiredEnv("SUPABASE_SERVICE_ROLE_KEY"),
    {
      auth: { autoRefreshToken: false, persistSession: false, detectSessionInUrl: false },
      global: { fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }) },
    },
  );
}

export function hashSecret(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

export function hashClientAddress(address: string): string {
  const secret = requiredEnv("RATE_LIMIT_SECRET");
  if (Buffer.byteLength(secret) < 32) throw new AccessConfigurationError();
  return createHmac("sha256", secret).update(address).digest("hex");
}

export function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  const host = request.headers.get("host");
  if (!host) return false;
  const protocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim()
    ?? new URL(request.url).protocol.replace(":", "");

  try {
    return new URL(origin).origin === `${protocol}://${host}`;
  } catch {
    return false;
  }
}

export async function redeemInvitation(codeHash: string, sessionHash: string, expiresAt: string) {
  return supabaseAdmin().rpc("redeem_portfolio_invitation", {
    p_code_hash: codeHash,
    p_session_hash: sessionHash,
    p_session_expires_at: expiresAt,
  });
}

export async function consumeAccessAttempt(clientHash: string) {
  return supabaseAdmin().rpc("consume_portfolio_access_attempt", { p_client_hash: clientHash });
}

export async function isSessionValid(sessionHash: string): Promise<boolean> {
  const { data, error } = await supabaseAdmin().rpc("validate_portfolio_session", {
    p_session_hash: sessionHash,
  });
  if (error) throw error;
  return data === true;
}

export async function hasActiveSession(): Promise<boolean> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? isSessionValid(hashSecret(token)) : false;
}

export async function revokeSession(sessionHash: string) {
  return supabaseAdmin().rpc("revoke_portfolio_session", { p_session_hash: sessionHash });
}
