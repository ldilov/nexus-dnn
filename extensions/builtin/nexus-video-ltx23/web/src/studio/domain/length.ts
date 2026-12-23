import { MAX_FRAME_AREA } from "./frame";
import type { FrameDims, JoinMode, SegmentPlan, UpscaleTarget } from "./types";

export const SEGMENT_SECONDS = 5;
export const FRAMES_PER_SEGMENT = 121;
export const BASE_FPS = 24;
export const LENGTH_PRESETS_S: readonly number[] = [3, 5, 10, 20, 30, 60];

export const MIN_DURATION_S = 1;
export const MAX_DURATION_S = 300;
/* RTX 5070 Ti, 1536x896 two-stage, 121 f, after the VRAM fixes: load 8-40 s, denoise 50-66 s, decode+write 30-40 s. */
const MIN_PER_SEGMENT = { low: 1.7, high: 2.5 };
const FIXED_PER_SEGMENT = { low: 0.15, high: 0.65 };
/* One-time per run: Gemma text encode 60-80 s plus final stitch 10-20 s. */
const ONCE_PER_RUN = { low: 1.17, high: 1.68 };
const RIFE_PER_SEGMENT = { low: 0.14, high: 0.2 };
const UPSCALE_PER_SEGMENT = { low: 3.6, high: 4.3 };
/* Below the ESRGAN threshold the worker does a Lanczos resize: seconds per 5 s segment. */
const LANCZOS_PER_SEGMENT = { low: 0.01, high: 0.03 };
export const ESRGAN_MIN_FACTOR = 1.5;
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
  /** Frame-weighted part count for per-part costs (a short final part counts fractionally); joins use the real count. */
  weightedSegments?: number;
  rife: boolean;
  upscale: boolean;
  frame?: FrameDims | null;
  /** Delivered size; upscale and RIFE then price at its pixel area and the enlargement picks ESRGAN or Lanczos. */
  delivered?: FrameDims | null;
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

const CLOCK_SECONDS = 60;

function clock(totalSeconds: number): string {
  const whole = Math.max(0, Math.round(totalSeconds));
  return `${Math.floor(whole / CLOCK_SECONDS)}:${String(whole % CLOCK_SECONDS).padStart(2, "0")}`;
}

/** "0:05–0:10" with an en dash. */
export function formatRange(startS: number, endS: number): string {
  return `${clock(startS)}–${clock(endS)}`;
}

/** Frame count of one part: the next 8n+1 that covers `seconds` at the base fps (5 s is 121, 2 s is 49). */
export function partFrames(seconds: number): number {
  const wanted = Math.max(1, Math.round(seconds * BASE_FPS));
  return 8 * Math.ceil((wanted - 1) / 8) + 1;
}

export interface SegmentRange {
  index: number;
  startS: number;
  endS: number;
  seconds: number;
  frames: number;
  label: string;
  startLabel: string;
  ariaLabel: string;
}

export interface LengthPlan extends SegmentPlan {
  ranges: SegmentRange[];
  weightedSegments: number;
}

export function rangesFromDurations(durations: readonly number[]): SegmentRange[] {
  let start = 0;
  return durations.map((seconds, index) => {
    const range: SegmentRange = {
      index,
      startS: start,
      endS: start + seconds,
      seconds,
      frames: partFrames(seconds),
      label: formatRange(start, start + seconds),
      startLabel: clock(start),
      ariaLabel: `${Math.round(start)} to ${Math.round(start + seconds)} seconds`,
    };
    start += seconds;
    return range;
  });
}

export interface TimedSegment {
  index: number;
  duration_seconds: number;
}

/** Ranges of a stored run, ordered by segment index. */
export function rangesOfSegments(segments: readonly TimedSegment[]): SegmentRange[] {
  return rangesFromDurations([...segments].sort((a, b) => a.index - b.index).map((seg) => seg.duration_seconds));
}

/** Weighted part count: each part's frames over a full part's, so a 2 s remainder counts as about 0.4. */
export function weightedSegmentCount(ranges: readonly Pick<SegmentRange, "frames">[]): number {
  return ranges.reduce((sum, r) => sum + r.frames, 0) / FRAMES_PER_SEGMENT;
}

/** Clock time reached by `completed` finished ranges; a fully finished run reads its total length. */
export function finishedClock(completed: number, segmentCount: number, totalSeconds = 0): string {
  const done = completed >= segmentCount && totalSeconds > 0 ? totalSeconds : completed * SEGMENT_SECONDS;
  return clock(done);
}

/** Clock time a resume at `index` starts from, e.g. "0:05". */
export function resumeClock(durations: readonly number[], index: number): string {
  return clock(durations.slice(0, Math.max(0, index)).reduce((a, b) => a + b, 0));
}

/** "10 s" for whole seconds, one decimal otherwise. */
export function formatSeconds(seconds: number): string {
  return Number.isInteger(seconds) ? `${seconds} s` : `${seconds.toFixed(1)} s`;
}

export const RANGE_LABEL_LIMIT = 4;

/** Up to four ranges shown whole; beyond that only the first and last, with the hidden count. */
export function collapseRanges(
  ranges: readonly SegmentRange[],
  limit = RANGE_LABEL_LIMIT,
): { visible: SegmentRange[]; hidden: number } {
  if (ranges.length <= limit) return { visible: [...ranges], hidden: 0 };
  const first = ranges[0];
  const last = ranges[ranges.length - 1];
  return { visible: first && last ? [first, last] : [], hidden: ranges.length - 2 };
}

export interface LengthEdit {
  value: number;
  note: string | null;
}

/** Commit a typed length: whole seconds, clamped to the allowed span with a stated reason. */
export function parseLengthInput(draft: string, current: number): LengthEdit {
  const text = draft.trim();
  const typed = Number(text);
  if (text === "" || !Number.isFinite(typed)) {
    return { value: current, note: `Enter whole seconds, ${MIN_DURATION_S}–${MAX_DURATION_S}.` };
  }
  const whole = Math.round(typed);
  if (whole < MIN_DURATION_S) return { value: MIN_DURATION_S, note: `Shortest length is ${MIN_DURATION_S} s.` };
  if (whole > MAX_DURATION_S) return { value: MAX_DURATION_S, note: `Longest length is ${MAX_DURATION_S} s.` };
  return { value: whole, note: null };
}

/** Whole seconds, parts of at most 5 s (a shorter final remainder), delivered length equal to the request. */
export function deriveSegments(durationS: number): LengthPlan {
  const seconds = Math.round(clampDuration(durationS));
  const full = Math.floor(seconds / SEGMENT_SECONDS);
  const rest = seconds - full * SEGMENT_SECONDS;
  const durations = [...Array.from({ length: full }, () => SEGMENT_SECONDS), ...(rest > 0 ? [rest] : [])];
  const ranges = rangesFromDurations(durations);
  return {
    segmentCount: ranges.length,
    totalFrames: seconds * BASE_FPS,
    actualSeconds: seconds,
    ranges,
    weightedSegments: weightedSegmentCount(ranges),
  };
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

/** Short-side enlargement of the render into the delivered size; 1 when either is unknown. */
export function enlargementFactor(frame: FrameDims | null | undefined, delivered: FrameDims | null | undefined): number {
  if (!frame || !delivered) return 1;
  const short = Math.min(frame.width, frame.height);
  return short > 0 ? Math.min(delivered.width, delivered.height) / short : 1;
}

/* Upscale runs first on base-fps frames (ESRGAN only from 1.5x, else Lanczos); RIFE then runs at the delivered size. */
function finishingRaw(opts: RenderEtaOptions, k: number): MinutesRange {
  const fps = opts.outputFps ?? 2 * BASE_FPS;
  const rifeFactor = opts.rife ? Math.max(0, fps / BASE_FPS - 1) : 0;
  const deliveredScale = opts.delivered ? frameAreaScale(opts.delivered) : k;
  const lanczos = Boolean(opts.delivered) && enlargementFactor(opts.frame, opts.delivered) < ESRGAN_MIN_FACTOR;
  const encode = opts.upscaleTarget === UHD_TARGET ? UHD_ENCODE_FACTOR : 1;
  const upscale = lanczos ? LANCZOS_PER_SEGMENT : UPSCALE_PER_SEGMENT;
  const upscaleUnits = opts.upscale ? (lanczos ? 1 : deliveredScale * encode) : 0;
  return {
    low: RIFE_PER_SEGMENT.low * rifeFactor * deliveredScale + upscale.low * upscaleUnits,
    high: RIFE_PER_SEGMENT.high * rifeFactor * deliveredScale + upscale.high * upscaleUnits,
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
  const w = n > 0 ? Math.max(0, opts.weightedSegments ?? n) : 0;
  const k = frameAreaScale(opts.frame);
  const seg = segmentRaw(k);
  const fin = finishingRaw(opts, k);
  const once = plus(ONCE_PER_RUN, extendSurcharge(seg, n, opts.joinMode));
  return {
    segments: scaled(seg, w, once),
    finishing: scaled(fin, w),
    total: scaled(plus(seg, fin), w, once),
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

/** Marginal minutes one toggle adds given the others (RIFE runs at the delivered size when upscaled). */
export function toggleCostMinutes(
  segmentCount: number,
  toggle: PostToggle,
  opts: Omit<RenderEtaOptions, "rife" | "upscale"> & { rife?: boolean; upscale?: boolean } = {},
): MinutesRange {
  const n = Math.max(0, segmentCount);
  const w = n > 0 ? Math.max(0, opts.weightedSegments ?? n) : 0;
  const k = frameAreaScale(opts.frame);
  const base = { ...opts, rife: opts.rife ?? false, upscale: opts.upscale ?? false };
  const on = finishingRaw({ ...base, [toggle]: true }, k);
  const off = finishingRaw({ ...base, [toggle]: false }, k);
  return scaled({ low: on.low - off.low, high: on.high - off.high }, w);
}
