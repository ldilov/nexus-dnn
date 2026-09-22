/* NexuDNN SegmentedControl — mutually-exclusive view switcher. */
export function SegmentedControl({ options = [], value, onChange, mini = false }) {
  return (
    <div className={`seg${mini ? " seg--mini" : ""}`} role="tablist">
      {options.map((opt) => {
        const o = typeof opt === "string" ? { id: opt, label: opt } : opt;
        return (
          <button
            key={o.id}
            type="button"
            role="tab"
            aria-selected={value === o.id}
            className={`seg__btn${value === o.id ? " is-active" : ""}`}
            onClick={() => onChange && onChange(o.id)}
          >
            {o.icon && <span className="material-symbols-outlined">{o.icon}</span>}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
