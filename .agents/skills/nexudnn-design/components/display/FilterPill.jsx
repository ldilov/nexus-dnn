/* NexuDNN FilterPill — multi-select filter; applies on click, no Apply button. */
export function FilterPill({ active = false, count, onClick, children }) {
  return (
    <button type="button" className={`pill${active ? " is-active" : ""}`} onClick={onClick} aria-pressed={active}>
      {children}
      {count !== undefined && <span className="pill__count mono">{count}</span>}
    </button>
  );
}
