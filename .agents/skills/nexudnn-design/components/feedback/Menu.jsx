/* NexuDNN Menu — glass dropdown. items: {id,label,icon?,selected?} or "—" divider. */
export function Menu({ items = [], label, onSelect, style }) {
  return (
    <div className="menu" role="menu" style={style}>
      {label && <div className="menu__label">{label}</div>}
      {items.map((it, i) =>
        it === "—" ? (
          <div className="menu__divider" key={`d${i}`}></div>
        ) : (
          <button
            type="button"
            key={it.id}
            className={`menu__item${it.selected ? " is-selected" : ""}`}
            role="menuitem"
            onClick={() => onSelect && onSelect(it.id)}
          >
            {it.icon && <span className="material-symbols-outlined">{it.icon}</span>}
            <span style={{ flex: 1 }}>{it.label}</span>
            {it.selected && <span className="material-symbols-outlined">check</span>}
          </button>
        )
      )}
    </div>
  );
}
