import type { ReactElement } from "react";
import {
  type FrameDims,
  type OutputFps,
  type OutputSpec,
  type StudioState,
  deriveSegments,
  estimateFileSizeMb,
  formatSeconds,
  toggleCostMinutes,
} from "../domain";
import * as s from "../studio.css";
import { formatCost } from "./eta";
import { formatMegabytes } from "./format";
import * as css from "./output.css";
import { Section, Segmented, Toggle } from "./primitives";

type OutputFields = Pick<StudioState, "rife" | "outputFps" | "generateAudio" | "durationSeconds">;

interface OutputSectionProps {
  value: OutputFields;
  frame: FrameDims;
  spec: OutputSpec;
  segmentCount: number;
  eta: string;
  onChange: (patch: Partial<OutputFields>) => void;
}

const FPS_OPTIONS: readonly { value: OutputFps; label: string }[] = [
  { value: 48, label: "48 fps" },
  { value: 60, label: "60 fps" },
];

/** 05 Output: frame interpolation and the spec of the file that will be delivered. */
export function OutputSection({ value, frame, spec, segmentCount, eta, onChange }: OutputSectionProps): ReactElement {
  const plan = deriveSegments(value.durationSeconds);
  const rifeCost = formatCost(
    toggleCostMinutes(segmentCount, "rife", {
      frame,
      delivered: spec,
      outputFps: value.outputFps,
      upscale: spec.upscaled,
      weightedSegments: plan.weightedSegments,
    }),
  );
  return (
    <Section index="05" title="Output">
      <div className={css.option}>
        <Toggle
          label="Frame interpolation"
          description="RIFE lifts the native 24 fps to a smoother rate."
          checked={value.rife}
          onChange={(rife) => onChange({ rife })}
        />
        <span className={css.cost}>
          {rifeCost}
          <span className={s.srOnly}> of render time</span>
        </span>
        {value.rife ? (
          <Segmented
            label="Output frame rate"
            options={FPS_OPTIONS}
            value={value.outputFps}
            onChange={(outputFps) => onChange({ outputFps })}
          />
        ) : null}
      </div>
      <Toggle
        label="Soundtrack"
        description="Generate matching sound together with the video. Describe the sounds you want in the prompt."
        checked={value.generateAudio}
        onChange={(generateAudio) => onChange({ generateAudio })}
      />
      <OutputSpecBar seconds={plan.actualSeconds} spec={spec} eta={eta} />
    </Section>
  );
}

function OutputSpecBar({ seconds, spec, eta }: { seconds: number; spec: OutputSpec; eta: string }): ReactElement {
  const size = estimateFileSizeMb(spec, seconds);
  const items: readonly [string, string][] = [
    ["resolution", `${spec.width}×${spec.height}`],
    ["frame rate", `${spec.fps} fps`],
    ["length", formatSeconds(seconds)],
    ["est. size", `~${formatMegabytes(size)}`],
    ["est. render time", eta],
  ];
  return (
    <div className={css.specBar} aria-label="Output specification">
      <span className={css.specEyebrow}>final file</span>
      <dl className={css.specList}>
        {items.map(([term, val]) => (
          <div key={term} className={css.specItem}>
            <dt className={s.srOnly}>{term}</dt>
            <dd className={css.specValue}>{val}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
