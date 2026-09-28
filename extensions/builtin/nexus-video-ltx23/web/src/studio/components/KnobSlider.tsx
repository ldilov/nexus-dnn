import { type ReactElement, useId } from "react";
import * as s from "../studio.css";
import * as css from "./advanced.css";

interface KnobSliderProps {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  step: number;
  profileValue: number;
  format?: (v: number) => string;
  onChange: (next: number) => void;
}

export function KnobSlider({
  label,
  hint,
  value,
  min,
  max,
  step,
  profileValue,
  format = (v) => String(v),
  onChange,
}: KnobSliderProps): ReactElement {
  const id = useId();
  const hintId = useId();
  const drifted = value !== profileValue;
  const fill = `${((value - min) / (max - min)) * 100}%`;
  return (
    <div className={css.knob}>
      <div className={css.knobHead}>
        <label className={s.label} htmlFor={id}>
          {label}
        </label>
        <output htmlFor={id} className={`${s.mono} ${drifted ? css.knobValueDrift : css.knobValue}`}>
          {format(value)}
        </output>
      </div>
      <input
        id={id}
        className={css.range}
        style={{ ["--fill" as string]: fill }}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={format(value)}
        aria-describedby={hintId}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span className={css.knobHint} id={hintId}>
        {hint}
      </span>
      <span className={`${s.mono} ${css.knobFoot}`}>recommended {format(profileValue)}</span>
    </div>
  );
}
