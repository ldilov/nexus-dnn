/* NexuDNN Checkbox — sharp 18px square, accent fill when checked. */
export function Checkbox({ checked = false, onChange, label, disabled = false }) {
  return (
    <label className={`check${disabled ? " is-disabled" : ""}`}>
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked)}
      />
      <span className="check__box"><span className="material-symbols-outlined">check</span></span>
      {label && <span className="check__label">{label}</span>}
    </label>
  );
}
