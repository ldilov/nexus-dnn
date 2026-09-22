/* NexuDNN TextInput — recessed well on surface-floor with accent
   underline focus. multiline renders a textarea. manual switches the
   focus ring to magma (user-input duty). */
export function TextInput({
  label,
  placeholder,
  value,
  onChange,
  multiline = false,
  rows = 4,
  manual = false,
  invalid = false,
  help,
  error,
  disabled = false,
  type = "text",
}) {
  const inputProps = {
    className: `input-recess${multiline ? " input-recess--multi" : ""}`,
    placeholder,
    value,
    disabled,
    "data-invalid": invalid || undefined,
    onChange: (e) => onChange && onChange(e.target.value),
  };
  return (
    <div className="form-row" data-role={manual ? "manual" : undefined}>
      {label && <label className="form-label">{label}</label>}
      {multiline ? <textarea rows={rows} {...inputProps}></textarea> : <input type={type} {...inputProps} />}
      {help && !error && <span className="form-help">{help}</span>}
      {error && <span className="form-error">{error}</span>}
    </div>
  );
}
