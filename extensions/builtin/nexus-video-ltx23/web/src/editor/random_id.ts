const RANDOM_BYTES = 16;
const HEX = 16;

/** A random id. Browsers offer `randomUUID` only on HTTPS and localhost, not on a LAN address. */
export function randomId(): string {
  if (typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = crypto.getRandomValues(new Uint8Array(RANDOM_BYTES));
  return Array.from(bytes, (byte) => byte.toString(HEX).padStart(2, "0")).join("");
}
