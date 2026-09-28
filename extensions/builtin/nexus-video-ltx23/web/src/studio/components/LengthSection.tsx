import { type ReactElement, useEffect, useId, useState } from "react";
import {
  FRAMES_PER_SEGMENT,
  LENGTH_PRESETS_S,
  MAX_DURATION_S,
  MIN_DURATION_S,
  clampDuration,
  deriveSegments,
  estimateRenderMinutes,
} from "../domain";
import * as s from "../studio.css";
import { formatMinutes, formatMinutesRange } from "./format";
import * as css from "./length.css";
import { Banner, Section, Segmented } from "./primitives";

const LONG_RENDER_MINUTES = 45;
const SEGMENT_STEP = 5;

interface LengthSectionProps {
  durationSeconds: number;
  rife: boolean;
  upscale: boolean;
  onDuration: (next: number) => void;
}

export function LengthSection({ durationSeconds, rife, upscale, onDuration }: LengthSectionProps): ReactElement {
  const customId = useId();
  const [draft, setDraft] = useState(String(durationSeconds));
  useEffect(() => setDraft(String(durationSeconds)), [durationSeconds]);

  const plan = deriveSegments(durationSeconds);
  const eta = estimateRenderMinutes(plan.segmentCount, { rife, upscale });
  const preset = LENGTH_PRESETS_S.includes(durationSeconds) ? durationSeconds : null;
  const commit = (): void => {
    const value = Number(draft);
    const next = Number.isFinite(value) && draft.trim() !== "" ? clampDuration(Math.round(value)) : durationSeconds;
    setDraft(String(next));
    if (next !== durationSeconds) onDuration(next);
  };

  return (
    <Section index="03" title="Length">
      <div className={css.controls}>
        <Segmented
          label="Length preset"
          options={LENGTH_PRESETS_S.map((v) => ({ value: v, label: `${v}s` }))}
          value={preset}
          onChange={onDuration}
        />
        <div className={css.custom}>
          <label className={s.label} htmlFor={customId}>
            Custom
          </label>
          <input
            id={customId}
            className={`${s.monoInput} ${css.customInput}`}
            type="number"
            inputMode="numeric"
            min={MIN_DURATION_S}
            max={MAX_DURATION_S}
            step={SEGMENT_STEP}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit();
            }}
          />
          <span className={css.unit}>s</span>
        </div>
      </div>
      <dl className={css.readout}>
        <Stat term="segments" value={String(plan.segmentCount)} />
        <Stat term="frames" value={`${plan.segmentCount}×${FRAMES_PER_SEGMENT}`} />
        <Stat term="actual length" value={`${plan.actualSeconds.toFixed(2)} s`} />
        <Stat term="est. render" value={formatMinutesRange(eta.low, eta.high)} strong />
      </dl>
      {eta.high >= LONG_RENDER_MINUTES ? (
        <Banner tone="warn" icon="schedule">
          <strong>Long render: up to {formatMinutes(eta.high)}.</strong> Each segment takes roughly 7–8 minutes
          on the GPU. The run continues on the host if you leave this page, and you can cancel between
          segments.
        </Banner>
      ) : null}
    </Section>
  );
}

function Stat({ term, value, strong = false }: { term: string; value: string; strong?: boolean }): ReactElement {
  return (
    <div className={css.stat}>
      <dt className={s.eyebrow}>{term}</dt>
      <dd className={`${s.mono} ${strong ? css.statStrong : css.statValue}`}>{value}</dd>
    </div>
  );
}
