import { nearestAspect, nominalRatio, presetForRatio, presetTerms, reduceRatio, validateRatio } from "./frame";
import type {
  AspectChoice,
  AspectRatio,
  DeliveredClass,
  FitMismatch,
  FitMode,
  FrameDims,
  FrameAspect,
  ResolvedFrame,
  StudioState,
} from "./types";

export const MIN_DELIVERED_SIDE = 256;
export const MAX_DELIVERED_SIDE = 2560;
export const MAX_DELIVERED_SHORT = 1440;
export const DELIVERED_CLASSES: readonly DeliveredClass[] = ["1080p", "1440p"];

const CLASS_SHORT: Readonly<Record<DeliveredClass, number>> = { "1080p": 1080, "1440p": 1440 };
const FIT_EPSILON = 0.002;

export type DeliveredChoice = "native" | DeliveredClass | "exact";
export type SizeState = Pick<
  StudioState,
  "aspect" | "customRatio" | "upscale" | "upscaleTarget" | "deliveredExact" | "exactWidth" | "exactHeight" | "fitMode"
>;

export function roundEvenHalfUp(value: number): number {
  return Math.floor(value / 2 + 0.5) * 2;
}

function evenFloor(value: number): number {
  return Math.floor(value / 2) * 2;
}

/** Delivered size for a short-side class at the ratio; the long side stays within the delivered cap. */
export function classDims(ratio: number, shortSide: number): FrameDims {
  const spread = Math.max(ratio, 1 / ratio);
  const short = roundEvenHalfUp(shortSide * spread) > MAX_DELIVERED_SIDE ? evenFloor(MAX_DELIVERED_SIDE / spread) : shortSide;
  const long = Math.min(MAX_DELIVERED_SIDE, roundEvenHalfUp(short * spread));
  return ratio >= 1 ? { width: long, height: short } : { width: short, height: long };
}

export function deliveredClassOf(dims: FrameDims): DeliveredClass {
  return Math.min(dims.width, dims.height) > CLASS_SHORT["1080p"] ? "1440p" : "1080p";
}

/** Error naming the limit that the size breaks, or null when it is deliverable. */
export function validateDelivered(width: number, height: number): string | null {
  if (!Number.isInteger(width) || !Number.isInteger(height)) return "Width and height must be whole numbers.";
  if (width % 2 !== 0) return "Width must be an even number.";
  if (height % 2 !== 0) return "Height must be an even number.";
  const [shortName, short] = width <= height ? (["Width", width] as const) : (["Height", height] as const);
  if (short > MAX_DELIVERED_SHORT) return `Largest delivered size is ${MAX_DELIVERED_SHORT} on the short side (${shortName}).`;
  if (Math.min(width, height) < MIN_DELIVERED_SIDE) return `Smallest delivered side is ${MIN_DELIVERED_SIDE}.`;
  if (Math.max(width, height) > MAX_DELIVERED_SIDE) return `Largest delivered side is ${MAX_DELIVERED_SIDE}.`;
  return null;
}

export function deliveredChoice(s: Pick<StudioState, "upscale" | "upscaleTarget" | "deliveredExact">): DeliveredChoice {
  if (!s.upscale) return "native";
  return s.deliveredExact ? "exact" : s.upscaleTarget;
}

export function ratioNumber(
  s: Pick<StudioState, "aspect" | "customRatio">,
  frame: { aspect?: ResolvedFrame["aspect"] },
): number | null {
  if (s.aspect === "custom") return s.customRatio.w / s.customRatio.h;
  return frame.aspect && frame.aspect !== "custom" ? nominalRatio(frame.aspect) : null;
}

/** Centre-crop or bars needed to fit the render into the delivered frame; null when shapes agree. */
export function fitMismatch(render: FrameDims, delivered: FrameDims): FitMismatch | null {
  const src = render.width / render.height;
  const dst = delivered.width / delivered.height;
  const fraction = src > dst ? 1 - dst / src : 1 - src / dst;
  if (!(fraction >= FIT_EPSILON)) return null;
  return { axis: src > dst ? "sides" : "top-bottom", fraction };
}

export function isUpscaled(render: FrameDims, delivered: FrameDims): boolean {
  return Math.min(delivered.width, delivered.height) > Math.min(render.width, render.height);
}

export function fitPercentLabel(fraction: number): string {
  return `${(Math.round(fraction * 1000) / 10).toFixed(1)}%`;
}

/** Axis the overlay draws on: the trimmed strips (Trim) or the bars on the opposite axis (Pad). */
export function fitEdges(mismatch: FitMismatch, mode: FitMode): "sides" | "top-bottom" {
  if (mode === "trim") return mismatch.axis;
  return mismatch.axis === "sides" ? "top-bottom" : "sides";
}

export interface NamedTarget {
  id: "shorts" | "youtube";
  label: string;
  aspect: FrameAspect;
  size: FrameDims;
}

export const NAMED_TARGETS: readonly NamedTarget[] = [
  { id: "shorts", label: "Shorts / Reels / TikTok", aspect: "9:16", size: { width: 1080, height: 1920 } },
  { id: "youtube", label: "YouTube 1080p", aspect: "16:9", size: { width: 1920, height: 1080 } },
];

export function targetPatch(t: NamedTarget): Partial<StudioState> {
  return { aspect: t.aspect, tier: "standard", upscale: true, upscaleTarget: "1080p", deliveredExact: false };
}

/** A target stays selected only while every field it sets still holds. */
export function activeTarget(s: Pick<StudioState, "aspect" | "tier" | "upscale" | "upscaleTarget" | "deliveredExact">): NamedTarget["id"] | null {
  const held = s.tier === "standard" && s.upscale && !s.deliveredExact && s.upscaleTarget === "1080p";
  return held ? (NAMED_TARGETS.find((t) => t.aspect === s.aspect)?.id ?? null) : null;
}

function exactAtShortSide(ratio: number, shortSide: number): FrameDims {
  const capped = Math.min(shortSide, MAX_DELIVERED_SHORT);
  return classDims(ratio, Math.max(MIN_DELIVERED_SIDE, evenFloor(capped)));
}

/** Aspect chips: Custom starts from the current shape; an Exact size follows the new shape at its short side. */
export function aspectPatch(
  s: Pick<StudioState, "aspect" | "deliveredExact" | "exactWidth" | "exactHeight">,
  choice: AspectChoice,
  current: ResolvedFrame,
  source: FrameDims | null,
): Partial<StudioState> {
  const shape = choice === "auto" ? nearestAspect(source) : choice === "custom" ? presetOf(current) : choice;
  const ratio = shape === null ? null : presetTerms(shape);
  const patch: Partial<StudioState> = { aspect: choice };
  if (choice === "custom" && s.aspect !== "custom" && ratio) patch.customRatio = ratio;
  if (s.deliveredExact && ratio) {
    const dims = exactAtShortSide(ratio.w / ratio.h, Math.min(s.exactWidth, s.exactHeight));
    patch.exactWidth = dims.width;
    patch.exactHeight = dims.height;
  }
  return patch;
}

function presetOf(frame: ResolvedFrame): FrameAspect | null {
  return frame.aspect === "custom" ? null : frame.aspect;
}

/** Custom ratio fields: sets the ratio; an Exact size follows at its short side. */
export function ratioPatch(
  s: Pick<StudioState, "deliveredExact" | "exactWidth" | "exactHeight">,
  ratio: AspectRatio,
): Partial<StudioState> {
  const patch: Partial<StudioState> = { aspect: "custom", customRatio: ratio };
  if (s.deliveredExact && validateRatio(ratio.w, ratio.h) === null) {
    const dims = exactAtShortSide(ratio.w / ratio.h, Math.min(s.exactWidth, s.exactHeight));
    patch.exactWidth = dims.width;
    patch.exactHeight = dims.height;
  }
  return patch;
}

/** Exact W×H fields: the ratio is recomputed from the size (a preset when it matches). */
export function exactPatch(width: number, height: number): Partial<StudioState> {
  const ratio = reduceRatio({ w: width, h: height });
  const preset = presetForRatio(ratio);
  const patch: Partial<StudioState> = { upscale: true, deliveredExact: true, exactWidth: width, exactHeight: height };
  if (preset) patch.aspect = preset;
  else if (validateRatio(ratio.w, ratio.h) === null) Object.assign(patch, { aspect: "custom", customRatio: ratio });
  return patch;
}

/** Picking a delivered choice; Exact starts from the size the current choice delivers. */
export function deliveredPatch(choice: DeliveredChoice, current: FrameDims): Partial<StudioState> {
  if (choice === "native") return { upscale: false, deliveredExact: false };
  if (choice === "exact") {
    return { upscale: true, deliveredExact: true, exactWidth: current.width, exactHeight: current.height };
  }
  return { upscale: true, deliveredExact: false, upscaleTarget: choice };
}
