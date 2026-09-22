import { forwardRef, type ChangeEvent, type ReactNode } from "react";
import * as css from "./checkbox.css";

export interface CheckboxProps {
  readonly checked: boolean;
  readonly onChange: (next: boolean) => void;
  readonly label?: ReactNode;
  readonly hint?: ReactNode;
  readonly disabled?: boolean;
  readonly id?: string;
  readonly "aria-label"?: string;
  readonly className?: string;
  /** When true, the rendered tone shifts to accent (used by Quick-mode toolbar). */
  readonly emphasis?: boolean;
}

/** Spectral Graphite checkbox with native keyboard and screen-reader semantics. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    { checked, onChange, label, hint, disabled, id, "aria-label": ariaLabel, className, emphasis = false },
    ref,
  ): JSX.Element {
    const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
      onChange(e.currentTarget.checked);
    };

    return (
      <label
        className={`${css.wrapper} ${
          emphasis && checked ? css.wrapperEmphasised : ""
        } ${className ?? ""}`}
        data-disabled={disabled || undefined}
      >
        <input
          ref={ref}
          id={id}
          aria-label={ariaLabel}
          type="checkbox"
          className={css.input}
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
        />
        <span className={css.box} aria-hidden="true">
          <span className={`material-symbols-outlined ${css.glyph}`}>check</span>
        </span>
        {(label || hint) && (
          <span className={css.labelBlock}>
            {label && <span className={css.label}>{label}</span>}
            {hint && <span className={css.hint}>{hint}</span>}
          </span>
        )}
      </label>
    );
  },
);
