/* ─── Spec 035 rework — Dependencies tab (4 states) + Extensions gallery ───
   Same objects as production (dependencies.tab.tsx / step_row.tsx /
   gallery.ui.tsx), regrouped + rehierarchized. No new objects. */

/* ═══ Fixtures — SVI 2.0 Pro Video Generator's 13-step plan ═══════ */

const TOOLCHAIN = [
  { id: "python", glyph: "λ", type: "Runtime", sub: "language runtime" },
  { id: "ffmpeg", glyph: "▣", type: "Binary", sub: "ffmpeg >=4.0 (system path)" },
  { id: "pkgs", glyph: "{}", type: "Packages", sub: "third-party packages", req: ["python"] },
];

const MODELS = [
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

const VALIDATION = [
  { id: "validate", glyph: "✓", type: "Validation", sub: "worker handshake", req: ["pkgs"] },
];

const STATUS_META = {
  pending: { cls: "", label: "Pending" },
  running: { cls: "dep-status--running", label: "Installing" },
  ok: { cls: "dep-status--ok", label: "Installed" },
  failed: { cls: "dep-status--failed", label: "Failed" },
  paused: { cls: "dep-status--paused", label: "Paused" },
};

/* ═══ Dependencies tab primitives ═════════════════════════════════ */

function DepStatus({ kind }) {
  const m = STATUS_META[kind] || STATUS_META.pending;
  return (
    <span className={`dep-status ${m.cls}`}>
      <span className="dep-status__dot"></span>
      {m.label}
    </span>
  );
}

function DepTrail({ kind, locked }) {
  return (
    <div className="dep-trail">
      <DepStatus kind={kind} />
      {kind === "ok" && (
        <button type="button" className="dep-act" data-disabled={locked || undefined}>Reinstall</button>
      )}
      {(kind === "pending" || kind === "paused") && (
        <button
          type="button"
          className="dep-act"
          data-disabled={locked || undefined}
          title={locked ? "Install upstream first" : "Install only this step"}
        >
          Install only this
        </button>
      )}
      {kind === "failed" && (
        <button type="button" className="dep-retry">Retry</button>
      )}
    </div>
  );
}

function Requires({ req }) {
  if (!req || req.length === 0) return null;
  return (
    <span className="dep-req">
      requires <b>{req.join(", ")}</b>
    </span>
  );
}

/* Toolchain / validation row — keeps the glyph tile */
function ToolRow({ step, kind, locked, live, error, errorOpen }) {
  return (
    <article className={`dep-row${kind === "running" ? " dep-row--running" : ""}`}>
      <span className={`dep-tile${kind === "pending" || kind === "paused" ? " dep-tile--dim" : ""}`} aria-hidden="true">{step.glyph}</span>
      <div className="dep-body">
        <div className="dep-title-row">
          <span className="dep-id">{step.id}</span>
          <span className="dep-type">{step.type}</span>
        </div>
        <span className="dep-sub">{step.sub}</span>
        {step.req && (
          <div className="dep-meta-row"><Requires req={step.req} /></div>
        )}
        {live && (
          <React.Fragment>
            <div className="dep-progress" role="progressbar" aria-valuenow={live.pct} aria-valuemin="0" aria-valuemax="100">
              <span className="dep-progress__fill" style={{ width: `${live.pct}%` }}></span>
            </div>
            <div className="dep-live">
              <b>{live.phase}</b>
              <span className="sep">·</span>
              <span>{live.detail}</span>
            </div>
          </React.Fragment>
        )}
        {error && !errorOpen && (
          <button type="button" className="dep-error-toggle">View error details</button>
        )}
        {error && errorOpen && (
          <React.Fragment>
            <button type="button" className="dep-error-toggle">Hide error details</button>
            <div className="dep-error" role="alert">
              <span className="dep-error__line">{error.line}</span>
              <span className="dep-error__hint">{error.hint}</span>
              <pre className="dep-error__log">{error.log}</pre>
            </div>
          </React.Fragment>
        )}
      </div>
      <DepTrail kind={kind} locked={locked} />
    </article>
  );
}

/* Model row — denser, no tile; the group header carries the ✦ identity */
function ModelRow({ m, kind, locked, live }) {
  return (
    <article className="dep-row">
      <span className="dep-tile dep-tile--dim" style={{ width: "26px", height: "26px", fontSize: "11px", borderRadius: "var(--r-sm)" }} aria-hidden="true">✦</span>
      <div className="dep-body">
        <div className="dep-title-row">
          <span className="dep-id">{m.id}</span>
        </div>
        <div className="dep-meta-row">
          <span>{live ? live.files : m.files} files</span>
          <span className="sep">·</span>
          <span>{m.size}</span>
          <span className="sep">·</span>
          <Requires req={["python"]} />
        </div>
        {live && (
          <React.Fragment>
            <div className={`dep-progress${kind === "paused" ? " dep-progress--paused" : ""}`} role="progressbar" aria-valuenow={live.pct} aria-valuemin="0" aria-valuemax="100">
              <span className="dep-progress__fill" style={{ width: `${live.pct}%` }}></span>
            </div>
            <div className="dep-live">
              <b>{live.phase}</b>
              <span className="sep">·</span>
              <span>{live.detail}</span>
            </div>
          </React.Fragment>
        )}
      </div>
      <DepTrail kind={kind} locked={locked} />
    </article>
  );
}

function DepGroupHead({ num, title, right }) {
  return (
    <div className="section__head">
      <span className="section__num mono">{num}</span>
      <h3 className="section__title">{title}</h3>
      <span className="section__right muted-mono">{right}</span>
    </div>
  );
}

function DepBanner({ done, headline, note, strip, actions }) {
  return (
    <header className="dep-banner">
      <div className="dep-banner__row">
        <span className="dep-banner__fraction">
          {done}<span className="den">/13</span>
        </span>
        <div className="dep-banner__text">
          <span className="dep-banner__eyebrow">Dependency plan · 13 steps</span>
          <span className="dep-banner__headline">{headline}</span>
          {note && <span className="dep-banner__note">{note}</span>}
        </div>
        <div className="dep-banner__actions">{actions}</div>
      </div>
      <div className="dep-strip" aria-hidden="true">
        {strip.map((k, i) => (
          <span key={i} className={`dep-strip__seg${k ? ` is-${k}` : ""}`}></span>
        ))}
      </div>
    </header>
  );
}

/* ═══ The four states ═════════════════════════════════════════════ */

function DepsScreen({ state }) {
  /* per-state status of toolchain / models / validation */
  const S = state;
  const modelKinds = MODELS.map((m) => (S.modelOverrides && S.modelOverrides[m.id] ? S.modelOverrides[m.id].kind : S.modelDefault));
  const okModels = modelKinds.filter((k) => k === "ok").length;
  const modelSummary =
    okModels === MODELS.length
      ? "9 items · 17/17 files · 28.6 GB on disk"
      : `9 items · ${S.modelFiles} files · ${S.modelRemaining} to download`;

  return (
    <div className="dep-screen">
      <DepBanner
        done={S.done}
        headline={S.headline}
        note={S.note}
        strip={S.strip}
        actions={S.actions}
      />

      <div className="section">
        <DepGroupHead num="01" title="Toolchain" right="3 steps" />
        <div className="dep-group">
          {TOOLCHAIN.map((step) => {
            const o = S.tool[step.id];
            return (
              <ToolRow
                key={step.id}
                step={step}
                kind={o.kind}
                locked={o.locked}
                live={o.live}
                error={o.error}
                errorOpen={o.errorOpen}
              />
            );
          })}
        </div>
      </div>

      <div className="section">
        <DepGroupHead num="02" title="Model weights" right={modelSummary} />
        <div className="dep-group">
          {MODELS.map((m) => {
            const o = (S.modelOverrides && S.modelOverrides[m.id]) || {};
            return (
              <ModelRow
                key={m.id}
                m={m}
                kind={o.kind || S.modelDefault}
                locked={o.locked !== undefined ? o.locked : S.modelLocked}
                live={o.live}
              />
            );
          })}
        </div>
      </div>

      <div className="section">
        <DepGroupHead num="03" title="Validation" right="1 step" />
        <div className="dep-group">
          {VALIDATION.map((step) => (
            <ToolRow key={step.id} step={step} kind={S.validate.kind} locked={S.validate.locked} />
          ))}
        </div>
      </div>
    </div>
  );
}

const ACT = {
  cancel: <button type="button" className="btn btn-secondary">Cancel</button>,
  idle: (anyOk, primary) => (
    <React.Fragment>
      {anyOk && <button type="button" className="btn btn-ghost btn-uninstall">Uninstall</button>}
      <button type="button" className="btn btn-secondary">Reinstall everything</button>
      {primary}
    </React.Fragment>
  ),
};

const DEP_STATES = {
  installing: {
    done: 1,
    headline: "27.3 GB remaining · ↓ 8.4 MB/s",
    note: null,
    strip: ["run", "ok", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: ACT.cancel,
    tool: {
      python: {
        kind: "running",
        live: { pct: 59, phase: "Installing", detail: "124 MB / 210 MB · 59% · 8.4 MB/s · ETA 12s" },
      },
      ffmpeg: { kind: "ok", locked: true },
      pkgs: { kind: "pending", locked: true },
    },
    modelDefault: "pending",
    modelLocked: true,
    modelFiles: "0/17",
    modelRemaining: "28.6 GB",
    validate: { kind: "pending", locked: true },
  },

  failed: {
    done: 2,
    headline: "Some steps need attention",
    note: null,
    strip: ["ok", "ok", "fail", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: ACT.idle(true, <button type="button" className="btn btn-primary">Install all</button>),
    tool: {
      python: { kind: "ok" },
      ffmpeg: { kind: "ok" },
      pkgs: {
        kind: "failed",
        errorOpen: true,
        error: {
          line: "pip: subprocess exited with code 1",
          hint: "A wheel failed to build. Retry usually resolves transient network errors; if it persists, check the log for the failing package.",
          log: "Collecting xformers==0.0.27\n  Downloading xformers-0.0.27.tar.gz (7.9 MB)\nERROR: Failed building wheel for xformers\nerror: command '/usr/bin/gcc' failed with exit code 1",
        },
      },
    },
    modelDefault: "pending",
    modelLocked: true,
    modelFiles: "0/17",
    modelRemaining: "28.6 GB",
    validate: { kind: "pending", locked: true },
  },

  paused: {
    done: 3,
    headline: "25.4 GB remaining",
    note: "paused — resume to continue from 3.2 GB already downloaded",
    strip: ["ok", "ok", "ok", "part", 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: ACT.idle(true, <button type="button" className="btn btn-primary">Resume install</button>),
    tool: {
      python: { kind: "ok" },
      ffmpeg: { kind: "ok" },
      pkgs: { kind: "ok" },
    },
    modelDefault: "pending",
    modelLocked: false,
    modelFiles: "1/17",
    modelRemaining: "25.4 GB",
    modelOverrides: {
      model_wan_base: {
        kind: "paused",
        live: { pct: 38, files: "1/2", phase: "Paused", detail: "3.2 GB / 8.4 GB · 38%" },
      },
    },
    validate: { kind: "pending", locked: true },
  },

  done: {
    done: 13,
    headline: "All dependencies satisfied",
    note: null,
    strip: ["ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok"],
    actions: ACT.idle(true, <button type="button" className="btn btn-primary" disabled style={{ opacity: 0.45, cursor: "default" }}>All set</button>),
    tool: {
      python: { kind: "ok" },
      ffmpeg: { kind: "ok" },
      pkgs: { kind: "ok" },
    },
    modelDefault: "ok",
    modelLocked: false,
    modelFiles: "17/17",
    modelRemaining: "0 B",
    validate: { kind: "ok" },
  },
};

/* ═══ Extensions gallery ══════════════════════════════════════════ */

const EXTS = [
  {
    initials: "LL", name: "Local LLM Chat & RAG", core: true,
    version: "0.2.0", pub: "nexus", missing: 3,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "NETWORK.LOOPBACK", "NETWORK.REMOTE"],
  },
  {
    initials: "E", name: "EmotionTTS", core: true,
    version: "0.2.0", pub: "nexus", ready: true, on: true,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"],
    metrics: { mem: "1.9 GB", lat: "412 ms" },
  },
  {
    initials: "LV", name: "LTX 2.3 Video Generator", core: true,
    version: "0.1.0", pub: "nexus", missing: 1,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"],
  },
  {
    initials: "LV", name: "LongCat Video Generator", core: true,
    version: "0.1.0", pub: "nexus", missing: 3,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"],
  },
  {
    initials: "SP", name: "SVI 2.0 Pro Video Generator", core: true,
    version: "0.1.0", pub: "nexus", missing: 10,
    caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"],
  },
];

function XgCard({ ext }) {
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
          <button type="button" className="xg-setup">
            <span className="xg-setup__pulse" aria-hidden="true"></span>
            Set up
            <span className="xg-setup__count">{ext.missing} missing</span>
          </button>
        ) : (
          <button type="button" className={`xg-toggle${ext.on ? " is-on" : ""}`} role="switch" aria-checked={ext.on ? "true" : "false"}>
            <span className="xg-toggle__knob"></span>
          </button>
        )}
      </div>
    </article>
  );
}

function ScreenExtensionsGallery() {
  const setupCount = EXTS.filter((e) => e.missing).length;
  return (
    <div className="xg-screen">
      <div className="hero">
        <span className="eyebrow">Operator surface · Capability registry</span>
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
          {EXTS.map((ext) => (
            <li key={ext.name}><XgCard ext={ext} /></li>
          ))}
        </ul>
      </div>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">02</span>
          <h2 className="section__title">External</h2>
        </div>
        <ul className="xg-grid">
          <li>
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

Object.assign(window, { DepsScreen, DEP_STATES, ScreenExtensionsGallery });
