/* NexuDNN ProgressBar — 3px hairline bar (6px thick variant). */
export function ProgressBar({ value = 0, tone, thick = false, label, detail }) {
  const cls = tone === "alt" ? " bar__fill--alt" : tone === "ok" ? " bar__fill--ok" : tone === "err" ? " bar__fill--err" : "";
  const bar = (
    <div className={`bar${thick ? " bar--thick" : ""}`}>
      <div className={`bar__fill${cls}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }}></div>
    </div>
  );
  if (!label) return bar;
  return (
    <div className="bar-row">
      <span>{label}</span>
      {bar}
      <span className="mono" style={{ textAlign: "right" }}>{detail}</span>
    </div>
  );
}
