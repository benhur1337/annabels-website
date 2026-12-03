import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import type { Runner } from "./fun-run";

function dataKey() {
  const key = process.env.FUN_RUN_DATA_KEY ?? "";
  if (!/^[a-f\d]{64}$/i.test(key)) throw new Error("Configure FUN_RUN_DATA_KEY.");
  return Buffer.from(key, "hex");
}

export function seal(data: Buffer) {
  const nonce = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", dataKey(), nonce);
  const ciphertext = Buffer.concat([cipher.update(data), cipher.final()]);
  return Buffer.concat([nonce, cipher.getAuthTag(), ciphertext]);
}

export function unseal(data: Buffer) {
  const cipher = createDecipheriv("aes-256-gcm", dataKey(), data.subarray(0, 12));
  cipher.setAuthTag(data.subarray(12, 28));
  return Buffer.concat([cipher.update(data.subarray(28)), cipher.final()]);
}

export function receiptType(bytes: Buffer) {
  if (bytes.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"))) return "png";
  if (bytes.subarray(0, 3).equals(Buffer.from("ffd8ff", "hex"))) return "jpg";
  if (bytes.subarray(0, 5).toString() === "%PDF-") return "pdf";
  return null;
}

export function openRoster(bytes: Buffer) {
  const runners: (Omit<Runner, "ageGroup" | "distance" | "tshirtSize"> & Partial<Pick<Runner, "ageGroup" | "distance" | "tshirtSize">> & { fee?: number })[] = JSON.parse(unseal(bytes).toString());
  // Older registrations charged adults ฿500 and children entered free.
  return runners.map(({ name, category, ageGroup, distance, tshirtSize, fee }) => ({ name, category, ageGroup, distance, tshirtSize, fee: fee ?? (category === "adult" ? 500 : 0) }));
}
