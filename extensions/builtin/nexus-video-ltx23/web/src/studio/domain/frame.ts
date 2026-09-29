import type { AspectChoice, AspectRatio, FrameAspect, FrameDims, FrameTier, ResolvedFrame } from "./types";

export const FRAME_ASPECTS: readonly FrameAspect[] = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"];
export const FRAME_TIERS: readonly FrameTier[] = ["standard", "draft"];
export const MAX_FRAME_AREA = 1536 * 896;
export const FALLBACK_ASPECT: FrameAspect = "16:9";
export const DRAFT_MAX_AREA = 1216 * 512;
export const RENDER_GRID = 64;
export const MIN_RENDER_SIDE = 256;
export const MAX_RENDER_SIDE = 2048;
export const MAX_RATIO_TERM = 999;
export const MAX_RATIO_SPREAD = 8;
export const DEFAULT_CUSTOM_RATIO: AspectRatio = { w: 4, h: 5 };

export const FRAME_PRESETS: Readonly<Record<FrameAspect, Readonly<Record<FrameTier, FrameDims>>>> = {
  "16:9": { standard: { width: 1536, height: 896 }, draft: { width: 1024, height: 576 } },
  "9:16": { standard: { width: 896, height: 1536 }, draft: { width: 576, height: 1024 } },
  "1:1": { standard: { width: 1152, height: 1152 }, draft: { width: 768, height: 768 } },
  "4:3": { standard: { width: 1344, height: 1024 }, draft: { width: 896, height: 704 } },
  "3:4": { standard: { width: 1024, height: 1344 }, draft: { width: 704, height: 896 } },
  "21:9": { standard: { width: 1792, height: 768 }, draft: { width: 1216, height: 512 } },
};

const NOMINAL_RATIO: Readonly<Record<FrameAspect, number>> = {
  "16:9": 16 / 9,
  "9:16": 9 / 16,
  "1:1": 1,
  "4:3": 4 / 3,
  "3:4": 3 / 4,
  "21:9": 21 / 9,
};

const PRESET_TERMS: Readonly<Record<FrameAspect, AspectRatio>> = {
  "16:9": { w: 16, h: 9 },
  "9:16": { w: 9, h: 16 },
  "1:1": { w: 1, h: 1 },
  "4:3": { w: 4, h: 3 },
  "3:4": { w: 3, h: 4 },
  "21:9": { w: 21, h: 9 },
};

const MIN_REPORTED_CROP = 0.01;
const TIE_EPSILON = 1e-12;

function usableRatio(dims: FrameDims | null | undefined): number | null {
  if (!dims) return null;
  const { width, height } = dims;
  const ok = Number.isFinite(width) && Number.isFinite(height) && width > 0 && height > 0;
  return ok ? width / height : null;
}

/** Preset aspect closest to the image by |ln(ratio)| distance; 16:9 when dims are unknown. */
export function nearestAspect(source: FrameDims | null | undefined): FrameAspect {
  const ratio = usableRatio(source);
  if (ratio === null) return FALLBACK_ASPECT;
  const distance = (a: FrameAspect): number => Math.abs(Math.log(ratio / NOMINAL_RATIO[a]));
  return FRAME_ASPECTS.reduce((best, a) => (distance(a) < distance(best) ? a : best), FALLBACK_ASPECT);
}

export function presetTerms(aspect: FrameAspect): AspectRatio {
  return PRESET_TERMS[aspect];
}

export function nominalRatio(aspect: FrameAspect): number {
  return NOMINAL_RATIO[aspect];
}

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export function reduceRatio({ w, h }: AspectRatio): AspectRatio {
  const g = gcd(w, h) || 1;
  return { w: w / g, h: h / g };
}

/** Preset whose terms equal the ratio (any multiple), else null. */
export function presetForRatio(ratio: AspectRatio): FrameAspect | null {
  return FRAME_ASPECTS.find((a) => PRESET_TERMS[a].w * ratio.h === PRESET_TERMS[a].h * ratio.w) ?? null;
}

/** Error naming the limit, or null when both terms are whole numbers with a renderable shape. */
export function validateRatio(w: number, h: number): string | null {
  const whole = Number.isInteger(w) && Number.isInteger(h) && w >= 1 && h >= 1;
  if (!whole) return "Ratio needs whole numbers of at least 1.";
  if (w > MAX_RATIO_TERM || h > MAX_RATIO_TERM) return `Ratio terms go up to ${MAX_RATIO_TERM}.`;
  if (Math.max(w, h) / Math.min(w, h) > MAX_RATIO_SPREAD) return `Ratio can be at most ${MAX_RATIO_SPREAD}:1 either way.`;
  return null;
}

/** Largest 64-grid frame within the tier's pixel budget nearest the ratio; ties take the larger area. */
export function customRenderDims(ratio: AspectRatio, tier: FrameTier): FrameDims {
  const preset = presetForRatio(ratio);
  if (preset) return FRAME_PRESETS[preset][tier];
  const budget = tier === "draft" ? DRAFT_MAX_AREA : MAX_FRAME_AREA;
  const target = Math.log(ratio.w / ratio.h);
  let best = { width: MIN_RENDER_SIDE, height: MIN_RENDER_SIDE, err: Number.POSITIVE_INFINITY };
  for (let width = MIN_RENDER_SIDE; width <= MAX_RENDER_SIDE; width += RENDER_GRID) {
    for (let height = MIN_RENDER_SIDE; height <= MAX_RENDER_SIDE; height += RENDER_GRID) {
      if (width * height > budget) continue;
      const err = Math.abs(Math.log(width / height) - target);
      const tied = Math.abs(err - best.err) < TIE_EPSILON && width * height > best.width * best.height;
      if (err < best.err - TIE_EPSILON || tied) best = { width, height, err };
    }
  }
  return { width: best.width, height: best.height };
}

export function resolveFrame(
  aspect: AspectChoice,
  tier: FrameTier,
  source?: FrameDims | null,
  customRatio: AspectRatio = DEFAULT_CUSTOM_RATIO,
): ResolvedFrame {
  if (aspect === "custom") return { aspect, tier, auto: false, ...customRenderDims(reduceRatio(customRatio), tier) };
  const auto = aspect === "auto";
  const resolved = auto ? nearestAspect(source) : aspect;
  return { aspect: resolved, tier, auto, ...FRAME_PRESETS[resolved][tier] };
}

export interface CoverCrop {
  axis: "sides" | "top-bottom" | null;
  percent: number;
}

/** Share of the image the worker's cover-fit + centre-crop discards to fill `frame`. */
export function coverCrop(frame: FrameDims, source: FrameDims | null | undefined): CoverCrop {
  const src = usableRatio(source);
  const dst = usableRatio(frame);
  if (src === null || dst === null) return { axis: null, percent: 0 };
  const lost = src > dst ? 1 - dst / src : 1 - src / dst;
  if (lost < MIN_REPORTED_CROP) return { axis: null, percent: 0 };
  return { axis: src > dst ? "sides" : "top-bottom", percent: Math.round(lost * 100) };
}
