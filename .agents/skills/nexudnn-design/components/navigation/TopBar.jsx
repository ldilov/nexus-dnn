/* NexuDNN TopBar — mono uppercase breadcrumbs (› separators), host
   chips, ⌘K search, notifications, avatar. No logo here — it lives in
   the sidebar. */
export function TopBar({ breadcrumbs = [], chips, runtime = "Host online", children }) {
  return (
    <header className="shell-topbar">
      <div className="shell-topbar__crumbs">
        {breadcrumbs.map((c, i) => (
          <React.Fragment key={i}>
            <span className={`shell-topbar__crumb ${i === breadcrumbs.length - 1 ? "is-leaf" : ""}`}>{c}</span>
            {i < breadcrumbs.length - 1 && <span className="shell-topbar__sep">›</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="shell-topbar__spacer"></div>
      {chips}
      <div className="shell-topbar__runtime chip live">
        <span className="chip-dot pulse"></span>
        <span className="mono" style={{ fontSize: 11 }}>{runtime}</span>
      </div>
      <button type="button" className="shell-topbar__icon" title="Command palette">
        <span className="material-symbols-outlined">search</span>
        <span className="shell-topbar__kbd mono">⌘K</span>
      </button>
      <button type="button" className="shell-topbar__icon" title="Tweaks">
        <span className="material-symbols-outlined">tune</span>
      </button>
      <button type="button" className="shell-topbar__icon" title="Notifications">
        <span className="material-symbols-outlined">notifications</span>
        <span className="shell-topbar__dot"></span>
      </button>
      <button type="button" className="shell-topbar__avatar" title="Operator">·</button>
      {children}
    </header>
  );
}
