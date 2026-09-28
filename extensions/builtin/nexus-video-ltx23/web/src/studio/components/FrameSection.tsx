import type { ReactElement } from "react";
import {
  type AspectChoice,
  FRAME_ASPECTS,
  FRAME_PRESETS,
  type FrameDims,
  type FrameTier,
  type ResolvedFrame,
  type StudioState,
  nearestAspect,
} from "../domain";
import * as s from "../studio.css";
import * as css from "./frame.css";
import { Segmented, type SegmentedOption } from "./primitives";

interface FrameControlsProps {
  frame: ResolvedFrame;
  source: FrameDims | null;
  onChange: (patch: Partial<Pick<StudioState, "aspect" | "tier">>) => void;
}

function tierOptions(frame: ResolvedFrame): SegmentedOption<FrameTier>[] {
  const dims = (tier: FrameTier): string => {
    const d = FRAME_PRESETS[frame.aspect][tier];
    return `${d.width}×${d.height}`;
  };
  return [
    { value: "standard", label: `Standard · ${dims("standard")}` },
    { value: "draft", label: `Draft · ${dims("draft")}` },
  ];
}

function aspectOptions(source: FrameDims | null): SegmentedOption<AspectChoice>[] {
  const match = source ? `Match source · ${nearestAspect(source)}` : "Match source";
  return [{ value: "auto", label: match }, ...FRAME_ASPECTS.map((a) => ({ value: a, label: a }))];
}

/** Aspect chips + Standard/Draft tier; the resolved frame drives request, viewfinder and output spec. */
export function FrameControls({ frame, source, onChange }: FrameControlsProps): ReactElement {
  const aspectValue: AspectChoice = frame.auto ? "auto" : frame.aspect;
  return (
    <div className={css.panel}>
      <div className={css.head}>
        <span className={s.eyebrow}>Frame</span>
        <span className={css.readout}>
          {`${frame.width}×${frame.height}`}
          <span className={css.readoutMuted}>{` · ${frame.aspect}${frame.auto ? " · auto" : ""}`}</span>
        </span>
      </div>
      <div className={css.controls}>
        <Segmented
          label="Frame aspect"
          options={aspectOptions(source)}
          value={aspectValue}
          onChange={(aspect) => onChange({ aspect })}
        />
        <Segmented label="Frame quality" options={tierOptions(frame)} value={frame.tier} onChange={(tier) => onChange({ tier })} />
      </div>
      <p className={s.hint}>{frameHint(frame, source)}</p>
    </div>
  );
}

const DRAFT_HINT =
  " Draft renders fewer pixels: faster, softer detail. Use it to test motion before an overnight Standard render" +
  " (not yet validated on the GPU; the ETA shows the time saved).";
const STANDARD_HINT = " Standard is the largest frame the model renders in this shape (≈1.4 MP).";

function frameHint(frame: ResolvedFrame, source: FrameDims | null): string {
  const tier = frame.tier === "draft" ? DRAFT_HINT : STANDARD_HINT;
  if (frame.auto && !source) return `Match source — uses 16:9 until you add an image.${tier}`;
  if (frame.auto) return `Match source picked the preset closest to your image's shape.${tier}`;
  return `Fixed at ${frame.aspect} regardless of the image.${tier}`;
}
