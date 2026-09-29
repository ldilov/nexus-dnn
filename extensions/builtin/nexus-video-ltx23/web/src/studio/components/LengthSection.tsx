import { type ReactElement, type ReactNode, useEffect, useId, useRef, useState } from "react";
import {
  LENGTH_PRESETS_S,
  type RenderPhases,
  type SegmentRange,
  collapseRanges,
  deriveSegments,
  formatSeconds,
  parseLengthInput,
} from "../domain";
import * as s from "../studio.css";
import { formatDuration, formatEstimate, midMinutes } from "./eta";
import * as css from "./length.css";
import { Banner, Section, Segmented, TimelineBar } from "./primitives";

const LONG_RENDER_MINUTES = 45;
const BEYOND_SCOPE_S = 60;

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
  const noteId = useId();
  const input = useRef<HTMLInputElement | null>(null);
  const [draft, setDraft] = useState(String(durationSeconds));
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => setDraft(String(durationSeconds)), [durationSeconds]);

  const plan = deriveSegments(durationSeconds);
  const preset = LENGTH_PRESETS_S.includes(durationSeconds) ? durationSeconds : null;
  const perFiveSeconds = plan.weightedSegments > 0 ? midMinutes(phases.segments) / plan.weightedSegments : 0;
  const dirty = draft !== String(durationSeconds);
  const commit = (): void => {
    const edit = parseLengthInput(draft, durationSeconds);
    setDraft(String(edit.value));
    setNote(edit.note);
    if (edit.value !== durationSeconds) onDuration(edit.value);
  };
  const revert = (): void => {
    setDraft(String(durationSeconds));
    setNote(null);
    input.current?.focus();
  };

  return (
    <Section index="04" title="Length & recipe">
      <div className={css.controls}>
        <Segmented
          label="Length preset"
          options={LENGTH_PRESETS_S.map((v) => ({ value: v, label: `${v} s` }))}
          value={preset}
          onChange={(v) => {
            setNote(null);
            onDuration(v);
          }}
        />
        <div className={css.custom}>
          <label className={s.label} htmlFor={customId}>
            Custom
          </label>
          <input
            id={customId}
            ref={input}
            className={`${s.monoInput} ${css.customInput}`}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            enterKeyHint="done"
            autoComplete="off"
            aria-describedby={note ? noteId : undefined}
            aria-invalid={note ? true : undefined}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              setNote(null);
            }}
            onFocus={(e) => e.currentTarget.select()}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit();
              else if (e.key === "Escape") revert();
            }}
          />
          <span className={css.unit}>s</span>
          {dirty ? (
            <button type="button" className={s.button.quiet} onMouseDown={(e) => e.preventDefault()} onClick={revert}>
              Revert
            </button>
          ) : null}
        </div>
      </div>
      {note ? (
        <p className={css.note} id={noteId} aria-live="polite">
          {note}
        </p>
      ) : null}
      <TimelineBar ranges={plan.ranges} />
      <RangeReadout ranges={plan.ranges} />
      <dl className={css.readout}>
        <Stat term="length" value={formatSeconds(plan.actualSeconds)} />
        <Stat term="est. render" value={`≈ ${formatDuration(midMinutes(eta))}`} strong />
        {phases.finishing.high > 0 ? (
          <Stat term="of which finishing" value={`≈ ${formatDuration(midMinutes(phases.finishing))}`} />
        ) : null}
      </dl>
      {eta.high >= LONG_RENDER_MINUTES || durationSeconds > BEYOND_SCOPE_S ? (
        <Banner tone="warn" icon="schedule">
          <strong>
            {durationSeconds > BEYOND_SCOPE_S ? "Beyond the validated 60 s: " : "Long render: "}
            {formatEstimate(eta, now, phases.finishing)}.
          </strong>{" "}
          Every 5 s of video takes about {formatDuration(perFiveSeconds)} on this frame
          {phases.finishing.high > 0 ? "; RIFE and upscale then run once over the finished video" : ""}. The run
          continues on the host if you leave this page. Cancel any time; finished work is kept.
        </Banner>
      ) : null}
      {children}
    </Section>
  );
}

/** Text list of time ranges; only past four ranges, collapsing to first, last and an expandable count. */
function RangeReadout({ ranges }: { ranges: readonly SegmentRange[] }): ReactElement | null {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const { visible, hidden } = collapseRanges(ranges);
  if (hidden === 0) return null;
  const shown = open ? ranges : visible;
  return (
    <ul id={listId} className={css.rangeRow} aria-label="Time ranges">
      {shown.map((range, i) => (
        <li key={range.index}>
          <span aria-label={range.ariaLabel}>{range.label}</span>
          {!open && i === 0 ? <span className={css.rangeGap}> …</span> : null}
        </li>
      ))}
      <li>
        <button
          type="button"
          className={css.moreButton}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "show fewer" : `${hidden} more`}
        </button>
      </li>
    </ul>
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
