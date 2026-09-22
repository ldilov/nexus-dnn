/* NexuDNN StatTile — oversized tabular number with mono micro-caps label. */
export function StatTile({ label, value = "—", hint, tone }) {
  return (
    <div className={`stat${tone === "ok" ? " stat--ok" : tone === "warn" ? " stat--warn" : ""}`}>
      <span className="stat__k">{label}</span>
      <span className="stat__v mono">{value}</span>
      {hint && <span className="stat__hint">{hint}</span>}
    </div>
  );
}
