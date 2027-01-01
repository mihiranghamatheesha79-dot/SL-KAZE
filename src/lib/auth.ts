import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE = "slkaze_admin";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

export type AdminSession = { role: "owner"; issuedAt: number };

function secret() {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.OWNER_PASSWORD ||
    process.env.DATABASE_URL ||
    "slkaze-local-dev-secret"
  );
}

export function ownerPassword() {
  return process.env.OWNER_PASSWORD || "slkaze-admin-2027";
}

function base64url(value: string | Buffer) {
  return Buffer.from(value).toString("base64url");
}

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createSessionToken(session: AdminSession) {
  const payload = base64url(JSON.stringify(session));
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AdminSession;
    if (parsed.role !== "owner") return null;
    if (!parsed.issuedAt || Date.now() - parsed.issuedAt > MAX_AGE_SECONDS * 1000) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function checkOwnerPassword(candidate: string) {
  const expected = ownerPassword();
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function newSession(): AdminSession {
  return { role: "owner", issuedAt: Date.now() };
}

export function sessionToken() {
  return createSessionToken(newSession());
}

export function sessionMaxAge() {
  return MAX_AGE_SECONDS;
}

export function randomNonce() {
  return randomBytes(12).toString("base64url");
}

/** Read the admin session in a server component or route handler. */
export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const store = await cookies();
    return verifySessionToken(store.get(ADMIN_COOKIE)?.value);
  } catch {
    return null;
  }
}
