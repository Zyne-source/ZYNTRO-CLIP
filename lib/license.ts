import { createHash } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";

const COOKIE_NAME = "zyntro_license";

function sessionSecret() {
  const value = process.env.LICENSE_SESSION_SECRET;
  if (!value || Buffer.byteLength(value) < 32) {
    throw new Error("LICENSE_SESSION_SECRET must contain at least 32 bytes.");
  }
  return new TextEncoder().encode(value);
}

export function hashLicenseKey(key: string) {
  return createHash("sha256").update(key.trim().toUpperCase()).digest("hex");
}

export async function createLicenseSession(payload: { licenseId: string; deviceId: string; plan: string }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("12h")
    .sign(sessionSecret());
}

export async function verifyLicenseSession(token: string) {
  const { payload } = await jwtVerify(token, sessionSecret());
  return payload;
}

export { COOKIE_NAME };
