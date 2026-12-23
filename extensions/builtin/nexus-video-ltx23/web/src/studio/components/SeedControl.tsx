import { type ReactElement, useEffect, useId, useState } from "react";
import { MAX_SEED, type SeedMode, type StudioState, parseSeed, randomSeed } from "../domain";
import * as s from "../studio.css";
import * as css from "./length.css";
import { Icon, Segmented, type SegmentedOption } from "./primitives";

type SeedFields = Pick<StudioState, "seed" | "seedMode">;

interface SeedControlProps {
  value: SeedFields;
  onChange: (patch: Partial<SeedFields>) => void;
}

const MODE_OPTIONS: readonly SegmentedOption<SeedMode>[] = [
  { value: "keep", label: "Keep seed" },
  { value: "new", label: "New seed each render" },
];

function hintFor(mode: SeedMode, seed: number): string {
  if (mode === "new") return `A fresh seed is drawn at each Generate and shown in the render monitor (last used ${seed}).`;
  return "The same seed with the same settings reproduces the same shot.";
}

/** First-class seed: editable value, randomize, and keep-vs-new-each-render. */
export function SeedControl({ value, onChange }: SeedControlProps): ReactElement {
  const inputId = useId();
  const hintId = useId();
  const [draft, setDraft] = useState(String(value.seed));
  useEffect(() => {
    setDraft((text) => (parseSeed(text) === value.seed ? text : String(value.seed)));
  }, [value.seed]);
  const parsed = parseSeed(draft);
  const invalid = parsed === null;
  const fresh = value.seedMode === "new";
  const edit = (text: string): void => {
    setDraft(text);
    const seed = parseSeed(text);
    if (seed !== null && seed !== value.seed) {
      onChange({ seed });
    }
  };
  const tidy = (): void => setDraft(String(value.seed));

  return (
    <div className={css.seedRow}>
      <div className={s.field}>
        <label className={s.label} htmlFor={inputId}>
          Seed
        </label>
        <div className={s.row}>
          <input
            id={inputId}
            className={`${s.monoInput} ${css.seedInput}`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={draft}
            disabled={fresh}
            aria-invalid={invalid}
            aria-describedby={hintId}
            onChange={(e) => edit(e.target.value)}
            onBlur={tidy}
            onKeyDown={(e) => {
              if (e.key === "Enter") tidy();
            }}
          />
          <button
            type="button"
            className={s.button.ghost}
            disabled={fresh}
            onClick={() => onChange({ seed: randomSeed() })}
          >
            <Icon name="casino" />
            Randomize
          </button>
        </div>
      </div>
      <div className={s.field}>
        <span className={s.label}>Each render</span>
        <Segmented
          label="Seed for each render"
          options={MODE_OPTIONS}
          value={value.seedMode}
          onChange={(seedMode) => onChange({ seedMode })}
        />
      </div>
      <p id={hintId} className={invalid && !fresh ? css.seedError : css.seedHint}>
        {invalid && !fresh ? `Use a whole number from 0 to ${MAX_SEED}.` : hintFor(value.seedMode, value.seed)}
      </p>
    </div>
  );
}
