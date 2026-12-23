export const NARRATION_HANDOFF_KEY = "nexus:handoff:narration-bundle.v1";
const HANDOFF_VERSION = 1;
const MAX_URL_LENGTH = 2048;
const MAX_TITLE_LENGTH = 200;
const MAX_FILE_STEM_LENGTH = 60;
const ZIP_MARK = [0x50, 0x4b];
const BUNDLE_PATH =
  /^\/api\/v1\/extensions\/[A-Za-z0-9._~-]+(?:\/[A-Za-z0-9._~-]+)+(?:\?[A-Za-z0-9._~=&-]*)?$/;

export type NarrationHandoff = { url: string; title: string; createdAt: string; raw: string };

/** Accepts only a plain same-origin extension path: no escapes or encoding. */
export function isBundleUrl(url: unknown): url is string {
  if (typeof url !== "string" || url.length > MAX_URL_LENGTH || !BUNDLE_PATH.test(url))
    return false;
  const [path = ""] = url.split("?");
  return !path.split("/").some((segment) => segment === "." || segment === "..");
}
export function parseHandoff(raw: string | null): NarrationHandoff | null {
  if (!raw) return null;
  let record: Record<string, unknown> | null;
  try {
    record = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof record !== "object" || record === null || record.version !== HANDOFF_VERSION)
    return null;
  const { url, title, createdAt } = record;
  if (!isBundleUrl(url) || typeof title !== "string" || typeof createdAt !== "string") return null;
  const cleanTitle = title
    .replace(/\p{Cc}/gu, " ")
    .trim()
    .slice(0, MAX_TITLE_LENGTH);
  if (!cleanTitle || Number.isNaN(Date.parse(createdAt))) return null;
  return { url, title: cleanTitle, createdAt, raw };
}
export function readHandoff(): NarrationHandoff | null {
  try {
    return parseHandoff(localStorage.getItem(NARRATION_HANDOFF_KEY));
  } catch {
    return null;
  }
}
/** Clears the record unless a newer handoff has replaced it. */
export function clearHandoff(raw: string): void {
  try {
    if (localStorage.getItem(NARRATION_HANDOFF_KEY) === raw)
      localStorage.removeItem(NARRATION_HANDOFF_KEY);
  } catch {
    /* Without storage there is no record to clear. */
  }
}
function bundleFileName(title: string): string {
  const stem = [...title.replace(/[\\/:*?"<>|]/g, " ")].slice(0, MAX_FILE_STEM_LENGTH).join("");
  return `${stem.trim() || "Narration"}.zip`;
}
/** Downloads the bundle; a stable name and date let the upload resume. */
export async function downloadBundle(
  handoff: NarrationHandoff,
  maxBytes: number,
  signal: AbortSignal,
): Promise<File> {
  const response = await fetch(handoff.url, { signal, redirect: "error" });
  if (!response.ok)
    throw new Error(
      `The narration could not be downloaded (${response.status}). Create its export again, then retry.`,
    );
  const declared = Number(response.headers.get("content-length") ?? 0);
  if (declared > maxBytes) throw new Error("This narration exceeds the server's upload limit.");
  const bundle = await response.blob();
  if (bundle.size > maxBytes) throw new Error("This narration exceeds the server's upload limit.");
  const mark = new Uint8Array(await bundle.slice(0, ZIP_MARK.length).arrayBuffer());
  if (!ZIP_MARK.every((byte, index) => mark[index] === byte))
    throw new Error("The narration download is not a ZIP bundle.");
  return new File([bundle], bundleFileName(handoff.title), {
    type: "application/zip",
    lastModified: Date.parse(handoff.createdAt),
  });
}
