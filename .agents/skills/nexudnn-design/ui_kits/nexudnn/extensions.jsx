/* ═══ UI kit — Extensions gallery + Dependencies tab (spec 035) ═══
   The reworked surfaces: one status chip per card, capabilities as a
   quiet mono line, one orange signal per card; deps tab with grouped
   model weights and one status signal per row. */

/* ─── Fixtures ────────────────────────────────────────────────────── */
const X_TOOLCHAIN = [
  { id: "python", glyph: "λ", type: "Runtime", sub: "language runtime" },
  { id: "ffmpeg", glyph: "▣", type: "Binary", sub: "ffmpeg >=4.0 (system path)" },
  { id: "pkgs", glyph: "{}", type: "Packages", sub: "third-party packages", req: ["python"] },
];

const X_MODELS = [
  { id: "model_wan_base", files: "0/2", size: "8.4 GB" },
  { id: "model_svi_lora", files: "0/2", size: "1.2 GB" },
  { id: "model_wan_encoder", files: "0/2", size: "2.3 GB" },
  { id: "model_tokenizer", files: "0/4", size: "12 MB" },
  { id: "model_vae", files: "0/1", size: "320 MB" },
  { id: "model_text_encoder", files: "0/2", size: "4.7 GB" },
  { id: "model_clip_vision", files: "0/1", size: "1.9 GB" },
  { id: "model_umt5_xxl", files: "0/2", size: "9.1 GB" },
  { id: "model_upscaler", files: "0/1", size: "680 MB" },
];

const X_EXTS = [
  { initials: "LL", name: "Local LLM Chat & RAG", core: true, version: "0.2.0", pub: "nexus", missing: 3,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "NETWORK.LOOPBACK", "NETWORK.REMOTE"] },
  { initials: "E", name: "EmotionTTS", core: true, version: "0.2.0", pub: "nexus", ready: true, on: true,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"],
    metrics: { mem: "1.9 GB", lat: "412 ms" } },
  { initials: "LV", name: "LTX 2.3 Video Generator", core: true, version: "0.1.0", pub: "nexus", missing: 1,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"] },
  { initials: "LV", name: "LongCat Video Generator", core: true, version: "0.1.0", pub: "nexus", missing: 3,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"] },
  { initials: "SP", name: "SVI 2.0 Pro Video Generator", core: true, version: "0.1.0", pub: "nexus", missing: 10,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"] },
];

/* ─── Gallery ─────────────────────────────────────────────────────── */
function XgCard({ ext, onSetup }) {
  const [on, setOn] = React.useState(!!ext.on);
  return (
    <article className="xg-card">
      <div className="xg-head">
        <span className="xg-tile" aria-hidden="true">{ext.initials}</span>
        <div className="xg-headtext">
          <div className="xg-name-row">
            <a className="xg-name" title="Open extension settings">{ext.name}</a>
            {ext.core && <span className="xg-core">Core</span>}
          </div>
          <span className="xg-version">
            v{ext.version} · {ext.pub}
            {ext.ready && <span className="ready"> · ✓ ready</span>}
          </span>
        </div>
        <span className="chip live"><span className="chip-dot pulse"></span>Active</span>
      </div>

      <div className="xg-caps">
        {ext.caps.map((c, i) => (
          <React.Fragment key={c}>
            {i > 0 && <span className="sep">{" · "}</span>}
            <span>{c}</span>
          </React.Fragment>
        ))}
      </div>

      {ext.metrics && (
        <div className="xg-metrics">
          <div className="xg-metric">
            <span className="xg-metric__label">Peak memory</span>
            <span className="xg-metric__value">{ext.metrics.mem}</span>
          </div>
          <div className="xg-metric">
            <span className="xg-metric__label">Avg latency</span>
            <span className="xg-metric__value">{ext.metrics.lat}</span>
          </div>
        </div>
      )}

      <div className="xg-footer">
        <div className="xg-footer__icons">
          <button type="button" className="icon-btn" title="Settings"><span className="material-symbols-outlined">settings</span></button>
          <button type="button" className="icon-btn" title="Open extension folder"><span className="material-symbols-outlined">folder_open</span></button>
        </div>
        {ext.missing ? (
          <button type="button" className="xg-setup" onClick={onSetup}>
            <span className="xg-setup__pulse" aria-hidden="true"></span>
            Set up
            <span className="xg-setup__count">{ext.missing} missing</span>
          </button>
        ) : (
          <button type="button" className={`xg-toggle${on ? " is-on" : ""}`} role="switch" aria-checked={on ? "true" : "false"} onClick={() => setOn(!on)}>
            <span className="xg-toggle__knob"></span>
          </button>
        )}
      </div>
    </article>
  );
}

function ScreenExtensions({ go }) {
  const setupCount = X_EXTS.filter((e) => e.missing).length;
  return (
    <div className="screen xg-screen" style={{ gap: "var(--d-7)" }}>
      <div className="hero">
        <span className="eyebrow mono">Operator surface · Capability registry</span>
        <div className="hero__row">
          <h1 className="hero__title">Extensions<span className="hero__count mono">· 5</span></h1>
        </div>
        <div className="hero__meta">
          Built-in and externally installed extensions. Toggle to enable, manage dependencies, or open the gallery to install more.
        </div>
      </div>

      <div className="xg-stats">
        <div className="xg-stat"><span className="xg-stat__value">5</span><span className="xg-stat__label">Total</span></div>
        <div className="xg-stat"><span className="xg-stat__value">5</span><span className="xg-stat__label">Active</span></div>
        <div className="xg-stat"><span className={`xg-stat__value${setupCount > 0 ? " xg-stat__value--warn" : ""}`}>{setupCount}</span><span className="xg-stat__label">Setup required</span></div>
      </div>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">01</span>
          <h2 className="section__title">Built-in</h2>
        </div>
        <ul className="xg-grid">
          {X_EXTS.map((ext) => (
            <li key={ext.name} style={{ listStyle: "none" }}><XgCard ext={ext} onSetup={() => go("deps")} /></li>
          ))}
        </ul>
      </div>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">02</span>
          <h2 className="section__title">External</h2>
        </div>
        <ul className="xg-grid">
          <li style={{ listStyle: "none" }}>
            <div className="xg-install" role="button" tabIndex="0" aria-label="Install new extension">
              <span className="material-symbols-outlined" aria-hidden="true">add_box</span>
              <span className="xg-install__title">Install new extension</span>
              <span className="xg-install__hint">Open ZIP installer</span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

/* ─── Dependencies tab ────────────────────────────────────────────── */
function XDepStatus({ kind }) {
  const META = {
    pending: { cls: "", label: "Pending" },
    running: { cls: " dep-status--running", label: "Installing" },
    ok: { cls: " dep-status--ok", label: "Installed" },
    failed: { cls: " dep-status--failed", label: "Failed" },
    paused: { cls: " dep-status--paused", label: "Paused" },
  };
  const m = META[kind] || META.pending;
  return <span className={`dep-status${m.cls}`}><span className="dep-status__dot"></span>{m.label}</span>;
}

function XDepTrail({ kind, locked }) {
  return (
    <div className="dep-trail">
      <XDepStatus kind={kind} />
      {kind === "ok" && <button type="button" className="dep-act" data-disabled={locked || undefined}>Reinstall</button>}
      {(kind === "pending" || kind === "paused") && (
        <button type="button" className="dep-act" data-disabled={locked || undefined} title={locked ? "Install upstream first" : "Install only this step"}>
          Install only this
        </button>
      )}
      {kind === "failed" && <button type="button" className="dep-retry">Retry</button>}
    </div>
  );
}

function XRequires({ req }) {
  if (!req || req.length === 0) return null;
  return <span className="dep-req">requires <b>{req.join(", ")}</b></span>;
}

function XToolRow({ step, kind, locked, live, error, errorOpen }) {
  const [open, setOpen] = React.useState(!!errorOpen);
  return (
    <article className={`dep-row${kind === "running" ? " dep-row--running" : ""}`}>
      <span className={`dep-tile${kind === "pending" || kind === "paused" ? " dep-tile--dim" : ""}`} aria-hidden="true">{step.glyph}</span>
      <div className="dep-body">
        <div className="dep-title-row">
          <span className="dep-id">{step.id}</span>
          <span className="dep-type">{step.type}</span>
        </div>
        <span className="dep-sub">{step.sub}</span>
        {step.req && <div className="dep-meta-row"><XRequires req={step.req} /></div>}
        {live && (
          <React.Fragment>
            <div className="dep-progress" role="progressbar" aria-valuenow={live.pct} aria-valuemin="0" aria-valuemax="100">
              <span className="dep-progress__fill" style={{ width: `${live.pct}%` }}></span>
            </div>
            <div className="dep-live"><b>{live.phase}</b><span className="sep">·</span><span>{live.detail}</span></div>
          </React.Fragment>
        )}
        {error && (
          <React.Fragment>
            <button type="button" className="dep-error-toggle" onClick={() => setOpen(!open)}>{open ? "Hide" : "View"} error details</button>
            {open && (
              <div className="dep-error" role="alert">
                <span className="dep-error__line">{error.line}</span>
                <span className="dep-error__hint">{error.hint}</span>
                <pre className="dep-error__log">{error.log}</pre>
              </div>
            )}
          </React.Fragment>
        )}
      </div>
      <XDepTrail kind={kind} locked={locked} />
    </article>
  );
}

function XModelRow({ m, kind, locked, live }) {
  return (
    <article className="dep-row">
      <span className="dep-tile dep-tile--dim" style={{ width: "26px", height: "26px", fontSize: "11px", borderRadius: "var(--r-sm)" }} aria-hidden="true">✦</span>
      <div className="dep-body">
        <div className="dep-title-row"><span className="dep-id">{m.id}</span></div>
        <div className="dep-meta-row">
          <span>{live ? live.files : m.files} files</span>
          <span className="sep">·</span>
          <span>{m.size}</span>
          <span className="sep">·</span>
          <XRequires req={["python"]} />
        </div>
        {live && (
          <React.Fragment>
            <div className={`dep-progress${kind === "paused" ? " dep-progress--paused" : ""}`}>
              <span className="dep-progress__fill" style={{ width: `${live.pct}%` }}></span>
            </div>
            <div className="dep-live"><b>{live.phase}</b><span className="sep">·</span><span>{live.detail}</span></div>
          </React.Fragment>
        )}
      </div>
      <XDepTrail kind={kind} locked={locked} />
    </article>
  );
}

const X_DEP_STATES = {
  installing: {
    label: "Installing", done: 1, headline: "27.3 GB remaining · ↓ 8.4 MB/s", note: null,
    strip: ["run", "ok", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: "cancel",
    tool: {
      python: { kind: "running", live: { pct: 59, phase: "Installing", detail: "124 MB / 210 MB · 59% · 8.4 MB/s · ETA 12s" } },
      ffmpeg: { kind: "ok", locked: true },
      pkgs: { kind: "pending", locked: true },
    },
    modelDefault: "pending", modelLocked: true, modelFiles: "0/17", modelRemaining: "28.6 GB",
    validate: { kind: "pending", locked: true },
  },
  failed: {
    label: "Failed", done: 2, headline: "Some steps need attention", note: null,
    strip: ["ok", "ok", "fail", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: "idle", primary: "Install all",
    tool: {
      python: { kind: "ok" },
      ffmpeg: { kind: "ok" },
      pkgs: {
        kind: "failed", errorOpen: true,
        error: {
          line: "pip: subprocess exited with code 1",
          hint: "A wheel failed to build. Retry usually resolves transient network errors; if it persists, check the log for the failing package.",
          log: "Collecting xformers==0.0.27\n  Downloading xformers-0.0.27.tar.gz (7.9 MB)\nERROR: Failed building wheel for xformers\nerror: command '/usr/bin/gcc' failed with exit code 1",
        },
      },
    },
    modelDefault: "pending", modelLocked: true, modelFiles: "0/17", modelRemaining: "28.6 GB",
    validate: { kind: "pending", locked: true },
  },
  paused: {
    label: "Paused", done: 3, headline: "25.4 GB remaining",
    note: "paused — resume to continue from 3.2 GB already downloaded",
    strip: ["ok", "ok", "ok", "part", 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: "idle", primary: "Resume install",
    tool: { python: { kind: "ok" }, ffmpeg: { kind: "ok" }, pkgs: { kind: "ok" } },
    modelDefault: "pending", modelLocked: false, modelFiles: "1/17", modelRemaining: "25.4 GB",
    modelOverrides: {
      model_wan_base: { kind: "paused", live: { pct: 38, files: "1/2", phase: "Paused", detail: "3.2 GB / 8.4 GB · 38%" } },
    },
    validate: { kind: "pending", locked: true },
  },
  done: {
    label: "All set", done: 13, headline: "All dependencies satisfied", note: null,
    strip: ["ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok"],
    actions: "idle", primary: null,
    tool: { python: { kind: "ok" }, ffmpeg: { kind: "ok" }, pkgs: { kind: "ok" } },
    modelDefault: "ok", modelLocked: false, modelFiles: "17/17", modelRemaining: "0 B",
    validate: { kind: "ok" },
  },
};

function ScreenDeps({ go }) {
  const [stateId, setStateId] = React.useState("installing");
  const S = X_DEP_STATES[stateId];
  const okModels = X_MODELS.filter((m) => ((S.modelOverrides && S.modelOverrides[m.id]) || {}).kind === "ok" || S.modelDefault === "ok").length;
  const modelSummary = okModels === X_MODELS.length
    ? "9 items · 17/17 files · 28.6 GB on disk"
    : `9 items · ${S.modelFiles} files · ${S.modelRemaining} to download`;

  return (
    <div className="screen dep-screen" style={{ gap: "var(--d-6)" }}>
      <button type="button" className="back-link mono" onClick={() => go("extensions")} style={{ letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "11px" }}>
        <span className="material-symbols-outlined">arrow_back</span>Back to extensions
      </button>

      <div className="hero" style={{ gap: "var(--d-2)" }}>
        <span className="eyebrow mono">SVI 2.0 Pro Video Generator · Dependencies</span>
        <div className="hero__row">
          <h1 className="hero__title" style={{ fontSize: "clamp(28px, 1.6rem + 1vw, 40px)" }}>Dependencies</h1>
          <div className="seg seg--mini">
            {Object.entries(X_DEP_STATES).map(([id, s]) => (
              <button type="button" key={id} className={`seg__btn${stateId === id ? " is-active" : ""}`} onClick={() => setStateId(id)}>{s.label}</button>
            ))}
          </div>
        </div>
      </div>

      <header className="dep-banner">
        <div className="dep-banner__row">
          <span className="dep-banner__fraction">{S.done}<span className="den">/13</span></span>
          <div className="dep-banner__text">
            <span className="dep-banner__eyebrow">Dependency plan · 13 steps</span>
            <span className="dep-banner__headline">{S.headline}</span>
            {S.note && <span className="dep-banner__note">{S.note}</span>}
          </div>
          <div className="dep-banner__actions">
            {S.actions === "cancel" ? (
              <button type="button" className="btn btn-secondary">Cancel</button>
            ) : (
              <React.Fragment>
                <button type="button" className="btn btn-ghost btn-uninstall">Uninstall</button>
                <button type="button" className="btn btn-secondary">Reinstall everything</button>
                {S.primary ? (
                  <button type="button" className="btn btn-primary">{S.primary}</button>
                ) : (
                  <button type="button" className="btn btn-primary" disabled>All set</button>
                )}
              </React.Fragment>
            )}
          </div>
        </div>
        <div className="dep-strip" aria-hidden="true">
          {S.strip.map((k, i) => <span key={i} className={`dep-strip__seg${k ? ` is-${k}` : ""}`}></span>)}
        </div>
      </header>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">01</span>
          <h3 className="section__title">Toolchain</h3>
          <span className="section__right muted-mono">3 steps</span>
        </div>
        <div className="dep-group">
          {X_TOOLCHAIN.map((step) => {
            const o = S.tool[step.id];
            return <XToolRow key={`${stateId}-${step.id}`} step={step} kind={o.kind} locked={o.locked} live={o.live} error={o.error} errorOpen={o.errorOpen} />;
          })}
        </div>
      </div>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">02</span>
          <h3 className="section__title">Model weights</h3>
          <span className="section__right muted-mono">{modelSummary}</span>
        </div>
        <div className="dep-group">
          {X_MODELS.map((m) => {
            const o = (S.modelOverrides && S.modelOverrides[m.id]) || {};
            return <XModelRow key={m.id} m={m} kind={o.kind || S.modelDefault} locked={o.locked !== undefined ? o.locked : S.modelLocked} live={o.live} />;
          })}
        </div>
      </div>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">03</span>
          <h3 className="section__title">Validation</h3>
          <span className="section__right muted-mono">1 step</span>
        </div>
        <div className="dep-group">
          <XToolRow step={{ id: "validate", glyph: "✓", type: "Validation", sub: "worker handshake", req: ["pkgs"] }} kind={S.validate.kind} locked={S.validate.locked} />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenExtensions, ScreenDeps });
