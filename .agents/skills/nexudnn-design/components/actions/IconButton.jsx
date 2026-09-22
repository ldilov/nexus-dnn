/* NexuDNN IconButton — 32px square glyph button. */
export function IconButton({ icon, outlined = false, active = false, title, onClick, badge = false }) {
  return (
    <button
      type="button"
      className={`icon-btn${outlined ? " icon-btn--outlined" : ""}${active ? " is-active" : ""}`}
      title={title}
      aria-label={title}
      onClick={onClick}
      style={badge ? { position: "relative" } : undefined}
    >
      <span className="material-symbols-outlined">{icon}</span>
      {badge && (
        <span
          style={{
            position: "absolute", top: "5px", right: "5px",
            width: "7px", height: "7px", borderRadius: "999px",
            background: "var(--tertiary)", boxShadow: "0 0 6px rgba(255,132,57,0.6)",
          }}
        ></span>
      )}
    </button>
  );
}
