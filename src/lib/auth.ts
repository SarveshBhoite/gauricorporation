import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE_NAME = "gauri_session";

function getSecretKey(): Uint8Array {
  const secret =
    process.env.AUTH_SECRET || "gauri-corp-dev-secret-2026-change-in-production";
  return new TextEncoder().encode(secret);
}

export interface SessionPayload {
  email: string;
  name: string;
  role: "CONSULTANT_ADMIN";
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecretKey());
}

export async function verifySessionToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    if (!payload.email) return null;
    return {
      email: String(payload.email),
      name: String(payload.name ?? "Senior Consultant"),
      role: "CONSULTANT_ADMIN",
    };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export const SESSION_COOKIE_NAME = COOKIE_NAME;
