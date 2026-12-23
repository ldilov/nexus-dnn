import { SOURCE_PREVIEW_KEY as CACHE_KEY } from "../domain/scoped_storage";

const THUMB_EDGE = 480;

export interface SourcePreview {
  artifactId: string;
  dataUrl: string;
  width: number;
  height: number;
  fileName: string;
}

export function readCachedPreview(artifactId: string | null): SourcePreview | null {
  if (artifactId === null) return null;
  try {
    const raw = globalThis.localStorage?.getItem(CACHE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Partial<SourcePreview>) : null;
    return parsed?.artifactId === artifactId && typeof parsed.dataUrl === "string"
      ? (parsed as SourcePreview)
      : null;
  } catch {
    return null;
  }
}

export function writeCachedPreview(preview: SourcePreview): void {
  try {
    globalThis.localStorage?.setItem(CACHE_KEY, JSON.stringify(preview));
  } catch {
    /* quota exceeded: the preview simply will not survive a reload */
  }
}

/** Decode the file, then downscale it to a JPEG data URL small enough to persist. */
export async function makeThumbnail(file: File): Promise<{ dataUrl: string; width: number; height: number }> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, THUMB_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const result = { dataUrl: canvas.toDataURL("image/jpeg", 0.82), width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return result;
}

/** Re-encode a cached preview as a tiny JPEG for the recent-renders list; null when decoding fails. */
export function shrinkDataUrl(dataUrl: string, edge: number): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, edge / Math.max(img.naturalWidth, img.naturalHeight, 1));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(null);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}
