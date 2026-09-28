import type { SegmentPlan } from "./types";

export const SEGMENT_SECONDS = 5;
export const FRAMES_PER_SEGMENT = 121;
export const BASE_FPS = 24;
export const LENGTH_PRESETS_S: readonly number[] = [5, 10, 20, 30, 60];

export const MIN_DURATION_S = 5;
export const MAX_DURATION_S = 300;
const MIN_PER_SEGMENT = { low: 7, high: 8.5 };
const RIFE_PER_SEGMENT = { low: 0.3, high: 0.5 };
const UPSCALE_PER_SEGMENT = { low: 0.8, high: 1.2 };

export function clampDuration(durationS: number): number {
  const finite = Number.isFinite(durationS) ? durationS : MIN_DURATION_S;
  return Math.min(MAX_DURATION_S, Math.max(MIN_DURATION_S, finite));
}

export function deriveSegments(durationS: number): SegmentPlan {
  const segmentCount = Math.ceil(clampDuration(durationS) / SEGMENT_SECONDS);
  const totalFrames = segmentCount * FRAMES_PER_SEGMENT;
  return { segmentCount, totalFrames, actualSeconds: totalFrames / BASE_FPS };
}

export function estimateRenderMinutes(
  segmentCount: number,
  opts: { rife: boolean; upscale: boolean },
): { low: number; high: number } {
  const n = Math.max(0, segmentCount);
  let low = MIN_PER_SEGMENT.low;
  let high = MIN_PER_SEGMENT.high;
  if (opts.rife) {
    low += RIFE_PER_SEGMENT.low;
    high += RIFE_PER_SEGMENT.high;
  }
  if (opts.upscale) {
    low += UPSCALE_PER_SEGMENT.low;
    high += UPSCALE_PER_SEGMENT.high;
  }
  return { low: Math.floor(low * n), high: Math.ceil(high * n) };
}
