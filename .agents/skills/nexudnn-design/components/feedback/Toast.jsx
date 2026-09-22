/* NexuDNN Toast — glass notification card. */
export function Toast({ kind = "info", icon, action, children }) {
  const cls = kind === "ok" ? " toast--ok" : kind === "error" ? " toast--error" : "";
  const defaultIcon = { info: "info", ok: "check_circle", error: "error" }[kind];
  return (
    <div className={`toast${cls}`} role="status">
      <span className="material-symbols-outlined">{icon || defaultIcon}</span>
      <span>{children}</span>
      {action && <span className="toast__action">{action}</span>}
    </div>
  );
}
