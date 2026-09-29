import { MAX_FRAME_AREA } from "./frame";
import type { FrameDims, JoinMode, SegmentPlan, UpscaleTarget } from "./types";

export const SEGMENT_SECONDS = 5;
export const FRAMES_PER_SEGMENT = 121;
export const BASE_FPS = 24;
export const LENGTH_PRESETS_S: readonly number[] = [5, 10, 20, 30, 60];

export const MIN_DURATION_S = 5;
export const MAX_DURATION_S = 300;
/* RTX 5070 Ti, 1536x896 two-stage, 121 f, after the VRAM fixes: load 8-40 s, denoise 50-66 s, decode+write 30-40 s. */
const MIN_PER_SEGMENT = { low: 1.7, high: 2.5 };
const FIXED_PER_SEGMENT = { low: 0.15, high: 0.65 };
/* One-time per run: Gemma text encode 60-80 s plus final stitch 10-20 s. */
const ONCE_PER_RUN = { low: 1.17, high: 1.68 };
const RIFE_PER_SEGMENT = { low: 0.14, high: 0.2 };
const UPSCALE_PER_SEGMENT = { low: 3.6, high: 4.3 };
const UHD_ENCODE_FACTOR = 1.1;
/* Extend segments after the first: 150-180 s against 120 s for a last-frame handoff segment. */
const EXTEND_SURCHARGE = { low: 0.25, high: 0.5 };
const UHD_TARGET: UpscaleTarget = "2160p";

export interface MinutesRange {
  low: number;
  high: number;
}

export type PostToggle = "rife" | "upscale";

export interface RenderEtaOptions {
  rife: boolean;
  upscale: boolean;
  frame?: FrameDims | null;
  outputFps?: number;
  upscaleTarget?: UpscaleTarget;
  joinMode?: JoinMode;
}

/** Segment denoising, then one finishing pass (RIFE, then upscale) over the stitched video. */
export interface RenderPhases {
  segments: MinutesRange;
  finishing: MinutesRange;
  total: MinutesRange;
}

export function clampDuration(durationS: number): number {
  const finite = Number.isFinite(durationS) ? durationS : MIN_DURATION_S;
  return Math.min(MAX_DURATION_S, Math.max(MIN_DURATION_S, finite));
}

export function deriveSegments(durationS: number): SegmentPlan {
  const segmentCount = Math.ceil(clampDuration(durationS) / SEGMENT_SECONDS);
  const totalFrames = segmentCount * FRAMES_PER_SEGMENT;
  return { segmentCount, totalFrames, actualSeconds: totalFrames / BASE_FPS };
}

/** Pixel area relative to the Standard 16:9 frame the timings were measured on; 1 when unknown. */
export function frameAreaScale(frame: FrameDims | null | undefined): number {
  if (!frame || !(frame.width > 0) || !(frame.height > 0)) return 1;
  return (frame.width * frame.height) / MAX_FRAME_AREA;
}

function segmentRaw(k: number): MinutesRange {
  return {
    low: FIXED_PER_SEGMENT.low + (MIN_PER_SEGMENT.low - FIXED_PER_SEGMENT.low) * k,
    high: FIXED_PER_SEGMENT.high + (MIN_PER_SEGMENT.high - FIXED_PER_SEGMENT.high) * k,
  };
}

/** Per-segment finishing cost; upscale runs after RIFE, so it processes the interpolated frame count. */
function finishingRaw(opts: RenderEtaOptions, k: number): MinutesRange {
  const fps = opts.outputFps ?? 2 * BASE_FPS;
  const rifeFactor = opts.rife ? Math.max(0, fps / BASE_FPS - 1) : 0;
  const frameFactor = opts.rife ? fps / BASE_FPS : 1;
  const encode = opts.upscaleTarget === UHD_TARGET ? UHD_ENCODE_FACTOR : 1;
  const upscaleFactor = opts.upscale ? frameFactor * encode : 0;
  return {
    low: (RIFE_PER_SEGMENT.low * rifeFactor + UPSCALE_PER_SEGMENT.low * upscaleFactor) * k,
    high: (RIFE_PER_SEGMENT.high * rifeFactor + UPSCALE_PER_SEGMENT.high * upscaleFactor) * k,
  };
}

/** Extra minutes the extend joins add: every segment after the first re-renders overlapping context. */
function extendSurcharge(seg: MinutesRange, n: number, joinMode: JoinMode | undefined): MinutesRange {
  const joins = joinMode === "extend" ? Math.max(0, n - 1) : 0;
  return { low: seg.low * EXTEND_SURCHARGE.low * joins, high: seg.high * EXTEND_SURCHARGE.high * joins };
}

function plus(a: MinutesRange, b: MinutesRange): MinutesRange {
  return { low: a.low + b.low, high: a.high + b.high };
}

function scaled(raw: MinutesRange, n: number, once: MinutesRange = { low: 0, high: 0 }): MinutesRange {
  const fixed = n > 0 ? once : { low: 0, high: 0 };
  return {
    low: Math.max(0, Math.floor(raw.low * n + fixed.low + 1e-9)),
    high: Math.max(0, Math.ceil(raw.high * n + fixed.high - 1e-9)),
  };
}

/** Wall-clock phases for a chain; the model load and one-time encode/stitch do not scale with pixels. */
export function estimateRenderPhases(segmentCount: number, opts: RenderEtaOptions): RenderPhases {
  const n = Math.max(0, segmentCount);
  const k = frameAreaScale(opts.frame);
  const seg = segmentRaw(k);
  const fin = finishingRaw(opts, k);
  const once = plus(ONCE_PER_RUN, extendSurcharge(seg, n, opts.joinMode));
  return {
    segments: scaled(seg, n, once),
    finishing: scaled(fin, n),
    total: scaled(plus(seg, fin), n, once),
  };
}

/** Marginal minutes extend joins cost over last-frame handoffs for this chain. */
export function extendCostMinutes(segmentCount: number, frame?: FrameDims | null): MinutesRange {
  const n = Math.max(0, segmentCount);
  return scaled(extendSurcharge(segmentRaw(frameAreaScale(frame)), n, "extend"), 1);
}

export function estimateRenderMinutes(segmentCount: number, opts: RenderEtaOptions): MinutesRange {
  return estimateRenderPhases(segmentCount, opts).total;
}

/** Marginal minutes one toggle adds given the others (RIFE also multiplies the upscale's frame count). */
export function toggleCostMinutes(
  segmentCount: number,
  toggle: PostToggle,
  opts: Omit<RenderEtaOptions, "rife" | "upscale"> & { rife?: boolean; upscale?: boolean } = {},
): MinutesRange {
  const n = Math.max(0, segmentCount);
  const k = frameAreaScale(opts.frame);
  const base = { ...opts, rife: opts.rife ?? false, upscale: opts.upscale ?? false };
  const on = finishingRaw({ ...base, [toggle]: true }, k);
  const off = finishingRaw({ ...base, [toggle]: false }, k);
  return scaled({ low: on.low - off.low, high: on.high - off.high }, n);
}
