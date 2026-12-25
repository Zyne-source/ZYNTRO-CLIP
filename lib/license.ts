import { createHash } from "node:crypto";

export function hashLicenseKey(key: string) {
  return createHash("sha256").update(key.trim().toUpperCase()).digest("hex");
}
