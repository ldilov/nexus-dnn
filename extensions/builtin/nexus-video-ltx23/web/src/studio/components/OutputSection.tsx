import type { ReactElement } from "react";
import {
  type OutputFps,
  type StudioState,
  type UpscaleTarget,
  computeOutputSpec,
  deriveSegments,
  estimateFileSizeMb,
} from "../domain";
import * as s from "../studio.css";
import { formatMegabytes } from "./format";
import * as css from "./output.css";
import { Section, Segmented, Toggle } from "./primitives";

type OutputFields = Pick<StudioState, "rife" | "outputFps" | "upscale" | "upscaleTarget" | "durationSeconds">;

interface OutputSectionProps {
  value: OutputFields;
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

export function OutputSection({ value, onChange }: OutputSectionProps): ReactElement {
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
            description="Real-ESRGAN, then an aspect-fit resize to the target."
            checked={value.upscale}
            onChange={(upscale) => onChange({ upscale })}
          />
          {value.upscale ? (
            <Segmented
              label="Upscale target"
              options={TARGET_OPTIONS}
              value={value.upscaleTarget}
              onChange={(upscaleTarget) => onChange({ upscaleTarget })}
            />
          ) : null}
        </div>
      </div>
      <OutputSpecBar value={value} />
    </Section>
  );
}

function OutputSpecBar({ value }: { value: OutputFields }): ReactElement {
  const spec = computeOutputSpec(value);
  const seconds = deriveSegments(value.durationSeconds).actualSeconds;
  const size = estimateFileSizeMb(spec, seconds);
  const items: readonly [string, string][] = [
    ["resolution", `${spec.width}×${spec.height}`],
    ["frame rate", `${spec.fps} fps`],
    ["length", `${seconds.toFixed(1)} s`],
    ["est. size", `~${formatMegabytes(size)}`],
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
