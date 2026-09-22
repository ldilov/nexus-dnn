/* NexuDNN ToggleSwitch — 36×20 accent switch (extension enable, filters). */
export function ToggleSwitch({ checked = false, onChange, label, disabled = false }) {
  return (
    <label className={`switch${disabled ? " is-disabled" : ""}`}>
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked)}
      />
      <span className="switch__track"></span>
      {label && <span className="switch__label">{label}</span>}
    </label>
  );
}
