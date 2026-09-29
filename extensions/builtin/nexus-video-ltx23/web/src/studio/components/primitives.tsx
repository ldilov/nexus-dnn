import { type ReactElement, type ReactNode, useId } from "react";
import { RANGE_LABEL_LIMIT, type SegmentRange } from "../domain/length";
import * as s from "../studio.css";
import * as p from "./primitives.css";

export function Icon({ name }: { name: string }): ReactElement {
  return (
    <span className={`material-symbols-outlined ${s.icon}`} aria-hidden="true">
      {name}
    </span>
  );
}

interface SectionProps {
  index: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}

export function Section({ index, title, aside, children }: SectionProps): ReactElement {
  const headingId = useId();
  return (
    <section className={s.section} aria-labelledby={headingId}>
      <header className={s.sectionHead}>
        <h2 className={s.sectionTitle} id={headingId}>
          <span className={s.stepIndex} aria-hidden="true">
            {index}
          </span>
          {title}
        </h2>
        {aside}
      </header>
      {children}
    </section>
  );
}

export interface SegmentedOption<T extends string | number> {
  value: T;
  label: string;
}

interface SegmentedProps<T extends string | number> {
  label: string;
  options: readonly SegmentedOption<T>[];
  value: T | null;
  onChange: (next: T) => void;
  disabled?: boolean;
}

/** Radiogroup of mono segments; arrow keys move and select like native radios. */
export function Segmented<T extends string | number>({
  label,
  options,
  value,
  onChange,
  disabled = false,
}: SegmentedProps<T>): ReactElement {
  const move = (from: number, delta: number, group: HTMLElement | null): void => {
    const to = (from + delta + options.length) % options.length;
    const next = options[to];
    if (next === undefined) return;
    onChange(next.value);
    (group?.children[to] as HTMLElement | undefined)?.focus();
  };
  const focusIndex = Math.max(
    0,
    options.findIndex((o) => o.value === value),
  );
  return (
    <div className={s.segmented} role="radiogroup" aria-label={label} aria-disabled={disabled}>
      {options.map((opt, i) => (
        <button
          key={String(opt.value)}
          type="button"
          // biome-ignore lint/a11y/useSemanticElements: segmented radiogroup
          role="radio"
          aria-checked={opt.value === value}
          tabIndex={i === focusIndex ? 0 : -1}
          className={s.segment}
          disabled={disabled}
          onClick={() => onChange(opt.value)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowDown") {
              e.preventDefault();
              move(i, 1, e.currentTarget.parentElement);
            } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
              e.preventDefault();
              move(i, -1, e.currentTarget.parentElement);
            }
          }}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

interface ToggleProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}

export function Toggle({ label, description, checked, onChange }: ToggleProps): ReactElement {
  const descId = useId();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-describedby={description ? descId : undefined}
      className={p.toggle}
      onClick={() => onChange(!checked)}
    >
      <span className={p.track} aria-hidden="true">
        <span className={p.thumb} />
      </span>
      <span className={p.toggleText}>
        <span className={p.toggleLabel}>{label}</span>
        {description ? (
          <span className={p.toggleDesc} id={descId}>
            {description}
          </span>
        ) : null}
      </span>
    </button>
  );
}

type BannerTone = "warn" | "error" | "info";

const BANNER_ICON: Record<BannerTone, string> = { warn: "warning", error: "error", info: "info" };

interface BannerProps {
  tone: BannerTone;
  icon?: string;
  children: ReactNode;
}

export function Banner({ tone, icon, children }: BannerProps): ReactElement {
  return (
    <div className={`${s.banner} ${s.bannerTone[tone]}`} role={tone === "error" ? "alert" : "status"}>
      <Icon name={icon ?? BANNER_ICON[tone]} />
      <div>{children}</div>
    </div>
  );
}

export type RangeState = "ready" | "pending" | "running" | "done";

interface TimelineBarProps {
  ranges: readonly SegmentRange[];
  states?: readonly RangeState[];
}

/** One block per time range, widths by seconds; labelled up to four ranges, decorative beyond. */
export function TimelineBar({ ranges, states }: TimelineBarProps): ReactElement {
  const labelled = ranges.length <= RANGE_LABEL_LIMIT;
  return (
    <ol className={p.timeline} aria-hidden={labelled ? undefined : true} aria-label="Timeline">
      {ranges.map((range, i) => {
        const state = states?.[i] ?? "ready";
        return (
          <li key={range.index} className={`${p.timelineItem} ${labelled ? p.timelineItemLabelled : ""}`} style={{ flexGrow: range.seconds }} data-state={state}>
            <span className={`${p.timelineBlock} ${p.timelineState[state]}`} />
            {labelled ? (
              <span className={`${p.timelineLabel} ${p.timelineLabelState[state]}`} aria-label={range.ariaLabel}>
                {range.label}
              </span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
