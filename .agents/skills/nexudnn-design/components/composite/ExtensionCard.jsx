/* NexuDNN ExtensionCard — reworked gallery card (spec 035): one status
   chip in the head, capabilities as a quiet mono line, and exactly one
   orange signal per card (the Set up CTA). */
export function ExtensionCard({
  initials,
  name,
  core = false,
  version,
  publisher = "nexus",
  ready = false,
  active = true,
  enabled = true,
  missing = 0,
  caps = [],
  metrics,
  onToggle,
  onSetup,
  onSettings,
  onFolder,
}) {
  return (
    <article className="xg-card">
      <div className="xg-head">
        <span className="xg-tile" aria-hidden="true">{initials}</span>
        <div className="xg-headtext">
          <div className="xg-name-row">
            <a className="xg-name" title="Open extension settings">{name}</a>
            {core && <span className="xg-core">Core</span>}
          </div>
          <span className="xg-version">
            v{version} · {publisher}
            {ready && <span className="ready"> · ✓ ready</span>}
          </span>
        </div>
        {active && <span className="chip live"><span className="chip-dot pulse"></span>Active</span>}
      </div>

      <div className="xg-caps">
        {caps.map((c, i) => (
          <React.Fragment key={c}>
            {i > 0 && <span className="sep">{" · "}</span>}
            <span>{c}</span>
          </React.Fragment>
        ))}
      </div>

      {metrics && (
        <div className="xg-metrics">
          <div className="xg-metric">
            <span className="xg-metric__label">Peak memory</span>
            <span className="xg-metric__value">{metrics.mem}</span>
          </div>
          <div className="xg-metric">
            <span className="xg-metric__label">Avg latency</span>
            <span className="xg-metric__value">{metrics.lat}</span>
          </div>
        </div>
      )}

      <div className="xg-footer">
        <div className="xg-footer__icons">
          <button type="button" className="icon-btn" title="Settings" onClick={onSettings}><span className="material-symbols-outlined">settings</span></button>
          <button type="button" className="icon-btn" title="Open extension folder" onClick={onFolder}><span className="material-symbols-outlined">folder_open</span></button>
        </div>
        {missing > 0 ? (
          <button type="button" className="xg-setup" onClick={onSetup}>
            <span className="xg-setup__pulse" aria-hidden="true"></span>
            Set up
            <span className="xg-setup__count">{missing} missing</span>
          </button>
        ) : (
          <button
            type="button"
            className={`xg-toggle${enabled ? " is-on" : ""}`}
            role="switch"
            aria-checked={enabled ? "true" : "false"}
            onClick={onToggle}
          >
            <span className="xg-toggle__knob"></span>
          </button>
        )}
      </div>
    </article>
  );
}
