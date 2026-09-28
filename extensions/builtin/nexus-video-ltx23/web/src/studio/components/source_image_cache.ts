export const RENDER_WIDTH = 1536;
export const RENDER_HEIGHT = 896;
const CACHE_KEY = "nexus.ltx23.studio.source";
const THUMB_EDGE = 480;
const ASPECT_TOLERANCE = 0.03;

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

export interface AspectVerdict {
  matches: boolean;
  ratioLabel: string;
  deviationPercent: number;
}

export function compareAspect(width: number, height: number): AspectVerdict {
  const target = RENDER_WIDTH / RENDER_HEIGHT;
  const ratio = height > 0 ? width / height : target;
  const deviation = Math.abs(ratio / target - 1);
  return {
    matches: deviation <= ASPECT_TOLERANCE,
    ratioLabel: `${ratio.toFixed(2)}:1`,
    deviationPercent: Math.round(deviation * 100),
  };
}
