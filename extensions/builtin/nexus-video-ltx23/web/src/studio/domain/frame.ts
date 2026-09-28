import type { AspectChoice, FrameAspect, FrameDims, FrameTier, ResolvedFrame } from "./types";

export const FRAME_ASPECTS: readonly FrameAspect[] = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"];
export const FRAME_TIERS: readonly FrameTier[] = ["standard", "draft"];
export const MAX_FRAME_AREA = 1536 * 896;
export const FALLBACK_ASPECT: FrameAspect = "16:9";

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

const MIN_REPORTED_CROP = 0.01;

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

export function resolveFrame(aspect: AspectChoice, tier: FrameTier, source?: FrameDims | null): ResolvedFrame {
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
