/* NexuDNN SelectField — native select in a recessed well. */
export function SelectField({ label, options = [], value, onChange, disabled = false }) {
  return (
    <div className="form-row">
      {label && <label className="form-label">{label}</label>}
      <select
        className="input-recess"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.value)}
      >
        {options.map((opt) => {
          const o = typeof opt === "string" ? { id: opt, label: opt } : opt;
          return (
            <option key={o.id} value={o.id}>{o.label}</option>
          );
        })}
      </select>
    </div>
  );
}
