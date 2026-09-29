import { type ReactElement, useId, useRef, useState } from "react";
import { type SegmentRange, deriveSegments } from "../domain/length";
import type { SegmentOverride } from "../domain/types";
import * as s from "../studio.css";
import { Icon } from "./primitives";
import * as css from "./prompt.css";

interface SegmentOverridesProps {
  overrides: SegmentOverride[];
  segmentCount: number;
  ranges?: readonly SegmentRange[] | undefined;
  fallbackPrompt: string;
  onChange: (next: SegmentOverride[]) => void;
}

const SEGMENT_SPAN_S = 5;

function withOverride(list: SegmentOverride[], index: number, action: string): SegmentOverride[] {
  const rest = list.filter((o) => o.index !== index);
  const next = action === "" ? rest : [...rest, { index, action }];
  return next.sort((a, b) => a.index - b.index);
}

export function SegmentOverrides({
  overrides,
  segmentCount,
  ranges: given,
  fallbackPrompt,
  onChange,
}: SegmentOverridesProps): ReactElement {
  const regionId = useId();
  const [open, setOpen] = useState(() => overrides.length > 0);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const byIndex = new Map(overrides.map((o) => [o.index, o.action]));
  const active = overrides.filter((o) => o.index < segmentCount && o.action.trim() !== "").length;
  const beyond = overrides.filter((o) => o.index >= segmentCount).length;
  const ranges = given ?? deriveSegments(segmentCount * SEGMENT_SPAN_S).ranges;
  const indices = ranges.map((r) => r.index);

  const focusRow = (i: number): void => {
    setOpen(true);
    requestAnimationFrame(() => inputs.current[i]?.focus());
  };

  return (
    <div className={css.timeline}>
      <div className={css.timelineHead}>
        <button
          type="button"
          className={css.disclosure}
          aria-expanded={open}
          aria-controls={regionId}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "expand_less" : "expand_more"} />
          Per-range prompts
          <span className={`${s.mono} ${css.count}`}>
            {active} set
          </span>
        </button>
        <ol className={css.reel} aria-label="Time ranges; select one to edit its prompt">
          {indices.map((i) => (
            <li key={i} className={css.reelItem}>
              <button
                type="button"
                className={`${css.reelCell} ${byIndex.get(i)?.trim() ? css.reelCellSet : ""}`}
                aria-label={`Prompt for ${ranges[i]?.label ?? ""}${byIndex.get(i)?.trim() ? ", custom" : ""}`}
                onClick={() => focusRow(i)}
              />
            </li>
          ))}
        </ol>
      </div>
      <div id={regionId} className={css.rows} hidden={!open}>
        {indices.map((i) => {
          const value = byIndex.get(i) ?? "";
          const range = ranges[i];
          return (
            <div key={i} className={`${css.rowItem} ${value.trim() ? css.rowItemSet : ""}`}>
              <label className={css.rowLabel} htmlFor={`${regionId}-${i}`}>
                <span className={s.mono} aria-label={`Prompt for ${range?.ariaLabel ?? ""}`}>
                  {range?.label}
                </span>
              </label>
              <input
                id={`${regionId}-${i}`}
                ref={(el) => {
                  inputs.current[i] = el;
                }}
                className={s.input}
                value={value}
                placeholder={fallbackPrompt.trim() ? "Follows the prompt" : "Prompt for this range"}
                onChange={(e) => onChange(withOverride(overrides, i, e.target.value))}
              />
              {value ? (
                <button
                  type="button"
                  className={s.button.icon}
                  aria-label={`Clear prompt for ${range?.label ?? ""}`}
                  onClick={() => onChange(withOverride(overrides, i, ""))}
                >
                  <Icon name="backspace" />
                </button>
              ) : (
                <span className={css.rowSpacer} aria-hidden="true" />
              )}
            </div>
          );
        })}
        {beyond > 0 ? (
          <p className={s.hint}>
            {beyond} prompt{beyond === 1 ? "" : "s"} past the current length {beyond === 1 ? "is" : "are"} kept but
            not rendered.
          </p>
        ) : null}
      </div>
    </div>
  );
}
