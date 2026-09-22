/* NexuDNN SliderField — display slider with mono value readout.
   value is 0–1; display is the formatted readout string. */
export function SliderField({ label, value = 0.5, display, manual = false, onChange }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  const handle = (e) => {
    if (!onChange) return;
    const r = e.currentTarget.getBoundingClientRect();
    onChange(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
  };
  return (
    <div className="form-row" data-role={manual ? "manual" : undefined}>
      {label && (
        <div className="slider-row">
          <label className="form-label">{label}</label>
          {display && <span className="mono">{display}</span>}
        </div>
      )}
      <div className="slider" onClick={handle}>
        <div className="slider__track"><div className="slider__fill" style={{ width: `${pct}%` }}></div></div>
        <div className="slider__thumb" style={{ left: `${pct}%` }}></div>
      </div>
    </div>
  );
}
