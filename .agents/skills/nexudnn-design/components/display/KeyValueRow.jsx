/* NexuDNN KeyValueRow — hairline-topped fact grid (blueprint overviews). */
export function KeyValueRow({ items = [], columns = 4 }) {
  return (
    <div className="kv-row" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
      {items.map((it) => (
        <div className="kv" key={it.k}>
          <span className="kv__k">{it.k}</span>
          <span className={`kv__v${it.mono ? " mono" : ""}`} style={it.mono ? { fontSize: "13px" } : undefined}>{it.v}</span>
        </div>
      ))}
    </div>
  );
}
