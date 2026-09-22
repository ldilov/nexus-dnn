/* NexuDNN PlanStrip — segmented install-plan strip, one cell per step. */
export function PlanStrip({ segments = [] }) {
  return (
    <div className="dep-strip" aria-hidden="true">
      {segments.map((k, i) => (
        <span key={i} className={`dep-strip__seg${k ? ` is-${k}` : ""}`}></span>
      ))}
    </div>
  );
}
