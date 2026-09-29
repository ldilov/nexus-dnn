import {
  type AspectChoice,
  FRAME_ASPECTS,
  type FitMismatch,
  type FitMode,
  type FrameDims,
  type FrameTier,
  type OutputSpec,
  type StudioState,
  fitPercentLabel,
  nearestAspect,
  resolveFrame,
} from "../domain";
import type { SegmentedOption } from "./primitives";

export function axisPhrase(axis: FitMismatch["axis"]): string {
  return axis === "sides" ? "the sides" : "the top and bottom";
}

export function fitNotice(mismatch: FitMismatch, mode: FitMode): string {
  if (mode === "pad") return "Adds bars, nothing is cut.";
  return `Trims ${fitPercentLabel(mismatch.fraction)} from ${axisPhrase(mismatch.axis)}.`;
}

export interface ResultChip {
  label: string;
  dot: "warn" | "idle" | null;
}

/** The only place these chips appear: upscaled, then trims or padded. */
export function resultChips(spec: OutputSpec, mode: FitMode): ResultChip[] {
  const chips: ResultChip[] = [];
  if (spec.upscaled) chips.push({ label: "upscaled", dot: null });
  if (spec.fit) {
    chips.push(
      mode === "pad"
        ? { label: "padded", dot: "idle" }
        : { label: `trims ~${fitPercentLabel(spec.fit.fraction)}`, dot: "warn" },
    );
  }
  return chips;
}

export function sizeText(dims: FrameDims): string {
  return `${dims.width}×${dims.height}`;
}

export function resultSentence(spec: OutputSpec): string {
  return `Renders at ${sizeText(spec.render)} · delivered at ${sizeText(spec)}`;
}

/** What the upscale did or did not do, stated whenever a delivered size other than Native is chosen. */
export function scaleNote(spec: OutputSpec): string | null {
  const { render } = spec;
  if (spec.upscaled) return null;
  if (spec.width === render.width && spec.height === render.height) return "Renders at this size, no upscale.";
  return "Scaled down from the render, no upscale.";
}

export function tierOptions(
  state: Pick<StudioState, "aspect" | "customRatio">,
  source: FrameDims | null,
): SegmentedOption<FrameTier>[] {
  const label = (tier: FrameTier, name: string): SegmentedOption<FrameTier> => ({
    value: tier,
    label: `${name} · ${sizeText(resolveFrame(state.aspect, tier, source, state.customRatio))}`,
  });
  return [label("standard", "Standard"), label("draft", "Draft")];
}

export function aspectOptions(source: FrameDims | null): SegmentedOption<AspectChoice>[] {
  const match = source ? `Match source · ${nearestAspect(source)}` : "Match source";
  return [
    { value: "auto", label: match },
    ...FRAME_ASPECTS.map((a) => ({ value: a, label: a })),
    { value: "custom", label: "Custom" },
  ];
}
