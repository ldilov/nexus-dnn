import type { ReactElement } from "react";
import {
  type FrameDims,
  type OutputFps,
  type OutputSpec,
  type StudioState,
  type UpscaleTarget,
  computeOutputSpec,
  deriveSegments,
  estimateFileSizeMb,
  toggleCostMinutes,
  upscaleApplies,
  upscaleDims,
} from "../domain";
import * as s from "../studio.css";
import { formatCost } from "./eta";
import { formatMegabytes } from "./format";
import * as css from "./output.css";
import { Section, Segmented, Toggle } from "./primitives";

type OutputFields = Pick<StudioState, "rife" | "outputFps" | "upscale" | "upscaleTarget" | "durationSeconds">;

interface OutputSectionProps {
  value: OutputFields;
  frame: FrameDims;
  segmentCount: number;
  eta: string;
  onChange: (patch: Partial<OutputFields>) => void;
}

const FPS_OPTIONS: readonly { value: OutputFps; label: string }[] = [
  { value: 48, label: "48 fps" },
  { value: 60, label: "60 fps" },
];

const TARGET_OPTIONS: readonly { value: UpscaleTarget; label: string }[] = [
  { value: "1080p", label: "1080p" },
  { value: "1440p", label: "1440p" },
  { value: "2160p", label: "4K" },
];

function upscaleHint(frame: FrameDims, target: UpscaleTarget): string {
  const out = upscaleDims(frame, target);
  return `Real-ESRGAN, then a resize so the short side meets the target: this frame becomes ${out.width}×${out.height}.`;
}

export function OutputSection({ value, frame, segmentCount, eta, onChange }: OutputSectionProps): ReactElement {
  const spec = computeOutputSpec(value, frame);
  const upscaleSkipped = value.upscale && !upscaleApplies(frame, value.upscaleTarget);
  const upscaleOn = value.upscale && !upscaleSkipped;
  const costOpts = { frame, outputFps: value.outputFps, upscaleTarget: value.upscaleTarget };
  const rifeCost = formatCost(toggleCostMinutes(segmentCount, "rife", { ...costOpts, upscale: upscaleOn }));
  const upscaleCost = upscaleApplies(frame, value.upscaleTarget)
    ? formatCost(toggleCostMinutes(segmentCount, "upscale", { ...costOpts, rife: value.rife }))
    : "+0 min";
  return (
    <Section index="04" title="Output">
      <div className={css.grid}>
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
        <div className={css.option}>
          <Toggle
            label="Upscale"
            description={upscaleHint(frame, value.upscaleTarget)}
            checked={value.upscale}
            onChange={(upscale) => onChange({ upscale })}
          />
          <span className={css.cost}>
            {upscaleCost}
            <span className={s.srOnly}> of render time</span>
          </span>
          {value.upscale ? (
            <Segmented
              label="Upscale target"
              options={TARGET_OPTIONS}
              value={value.upscaleTarget}
              onChange={(upscaleTarget) => onChange({ upscaleTarget })}
            />
          ) : null}
          {upscaleSkipped ? (
            <p className={s.hint}>
              The {frame.width}×{frame.height} frame already meets {value.upscaleTarget} on its short side, so the
              upscale is skipped.
            </p>
          ) : null}
        </div>
      </div>
      <OutputSpecBar value={value} spec={spec} eta={eta} />
    </Section>
  );
}

function OutputSpecBar({ value, spec, eta }: { value: OutputFields; spec: OutputSpec; eta: string }): ReactElement {
  const seconds = deriveSegments(value.durationSeconds).actualSeconds;
  const size = estimateFileSizeMb(spec, seconds);
  const items: readonly [string, string][] = [
    ["resolution", `${spec.width}×${spec.height}`],
    ["frame rate", `${spec.fps} fps`],
    ["length", `${seconds.toFixed(1)} s`],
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
