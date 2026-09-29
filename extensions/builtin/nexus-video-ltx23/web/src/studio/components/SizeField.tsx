import { type ReactElement, useEffect, useId, useState } from "react";
import * as s from "../studio.css";
import * as css from "./frame.css";

interface SizeFieldProps {
  label: string;
  value: number;
  validate: (next: number) => string | null;
  onCommit: (next: number) => void;
  onError: (message: string | null) => void;
}

/** Whole-number field: commits on blur or Enter, selects all on focus, reverts on Esc or the Revert button. */
export function SizeField({ label, value, validate, onCommit, onError }: SizeFieldProps): ReactElement {
  const id = useId();
  const errorId = useId();
  const [draft, setDraft] = useState(String(value));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDraft(String(value));
    setError(null);
  }, [value]);
  useEffect(() => onError(error), [error, onError]);
  useEffect(() => () => onError(null), [onError]);

  const revert = (): void => {
    setDraft(String(value));
    setError(null);
  };
  const commit = (): void => {
    const trimmed = draft.trim();
    const next = /^\d+$/.test(trimmed) ? Number(trimmed) : Number.NaN;
    const problem = Number.isNaN(next) ? `${label} needs a whole number.` : validate(next);
    setError(problem);
    if (problem === null && next !== value) onCommit(next);
  };
  const dirty = draft !== String(value) || error !== null;

  return (
    <div className={css.numField}>
      <label className={s.label} htmlFor={id}>
        {label}
      </label>
      <div className={css.numRow}>
        <input
          id={id}
          className={css.numInput}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          enterKeyHint="done"
          autoComplete="off"
          value={draft}
          aria-invalid={error !== null}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => setDraft(e.target.value)}
          onFocus={(e) => e.currentTarget.select()}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
            else if (e.key === "Escape") revert();
          }}
        />
        {dirty ? (
          <button type="button" className={`${s.button.quiet} ${css.revert}`} onMouseDown={(e) => e.preventDefault()} onClick={revert}>
            Revert
          </button>
        ) : null}
      </div>
      {error ? (
        <p className={css.fieldError} id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
