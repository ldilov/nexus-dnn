import { type ReactElement, type ReactNode, useEffect, useId, useState } from "react";
import {
  FRAMES_PER_SEGMENT,
  LENGTH_PRESETS_S,
  MAX_DURATION_S,
  MIN_DURATION_S,
  type RenderPhases,
  clampDuration,
  deriveSegments,
} from "../domain";
import * as s from "../studio.css";
import { formatDuration, formatEstimate, midMinutes } from "./eta";
import * as css from "./length.css";
import { Banner, Section, Segmented } from "./primitives";

const LONG_RENDER_MINUTES = 45;
const BEYOND_SCOPE_S = 60;
const SEGMENT_STEP = 5;

interface LengthSectionProps {
  durationSeconds: number;
  phases: RenderPhases;
  now: number;
  onDuration: (next: number) => void;
  children?: ReactNode;
}

export function LengthSection({ durationSeconds, phases, now, onDuration, children }: LengthSectionProps): ReactElement {
  const eta = phases.total;
  const customId = useId();
  const [draft, setDraft] = useState(String(durationSeconds));
  useEffect(() => setDraft(String(durationSeconds)), [durationSeconds]);

  const plan = deriveSegments(durationSeconds);
  const preset = LENGTH_PRESETS_S.includes(durationSeconds) ? durationSeconds : null;
  const perSegment = plan.segmentCount > 0 ? midMinutes(phases.segments) / plan.segmentCount : 0;
  const rounded = Math.abs(plan.actualSeconds - durationSeconds) >= 1;
  const commit = (): void => {
    const value = Number(draft);
    const next = Number.isFinite(value) && draft.trim() !== "" ? clampDuration(Math.round(value)) : durationSeconds;
    setDraft(String(next));
    if (next !== durationSeconds) onDuration(next);
  };

  return (
    <Section index="03" title="Length and seed">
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
      {rounded ? (
        <p className={css.rounded}>
          {`Rounded up to ${plan.actualSeconds.toFixed(1)} s: ${plan.segmentCount} whole segment${plan.segmentCount === 1 ? "" : "s"} of ${FRAMES_PER_SEGMENT} frames.`}
        </p>
      ) : null}
      <dl className={css.readout}>
        <Stat term="segments" value={String(plan.segmentCount)} />
        <Stat term="frames" value={`${plan.segmentCount}×${FRAMES_PER_SEGMENT}`} />
        <Stat term="actual length" value={`${plan.actualSeconds.toFixed(2)} s`} />
        <Stat term="est. render" value={`≈ ${formatDuration(midMinutes(eta))}`} strong />
        {phases.finishing.high > 0 ? (
          <Stat term="of which finishing" value={`≈ ${formatDuration(midMinutes(phases.finishing))}`} />
        ) : null}
      </dl>
      {eta.high >= LONG_RENDER_MINUTES ? (
        <Banner tone="warn" icon="schedule">
          <strong>
            {durationSeconds > BEYOND_SCOPE_S ? "Beyond the validated 60 s: " : "Long render: "}
            {formatEstimate(eta, now, phases.finishing)}.
          </strong>{" "}
          Each segment takes about {formatDuration(perSegment)} on this frame
          {phases.finishing.high > 0 ? "; RIFE and upscale then run once over the stitched video" : ""}. The run
          continues on the host if you leave this page. Cancel any time; finished segments are kept.
        </Banner>
      ) : null}
      {children}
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
