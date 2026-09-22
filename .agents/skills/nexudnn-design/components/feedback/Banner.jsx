/* NexuDNN Banner — inline page-level notice. kind: info|warn|error|ai */
export function Banner({ kind = "info", icon, action, children }) {
  const cls = kind === "warn" ? " banner--warn" : kind === "error" ? " banner--error" : kind === "ai" ? " banner--ai" : "";
  const defaultIcon = { info: "info", warn: "warning", error: "error", ai: "auto_awesome" }[kind];
  return (
    <div className={`banner${cls}`}>
      <span className="material-symbols-outlined">{icon || defaultIcon}</span>
      <span>{children}</span>
      <span className="banner__spacer"></span>
      {action}
    </div>
  );
}
