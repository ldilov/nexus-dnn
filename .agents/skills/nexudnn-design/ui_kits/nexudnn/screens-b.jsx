/* ═══ UI kit screens B — Backends · Model Foundry · Blueprint ═════ */

/* ─── Backends ────────────────────────────────────────────────────── */
function ScreenBackends() {
  return (
    <div className="screen">
      <div className="hero">
        <span className="eyebrow mono">Operator surface · Inference runtimes</span>
        <div className="hero__row">
          <h1 className="hero__title">Backends</h1>
        </div>
        <div className="hero__meta">Install, validate, and configure local inference runtimes.</div>
      </div>

      <div className="muted-mono" style={{ fontSize: "12px" }}>Installed runtimes: 1&nbsp;&nbsp;Validated: 1&nbsp;&nbsp;Issues: 0</div>

      <div className="card-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))" }}>
        <article className="runtime-card">
          <div className="runtime-card__head">
            <span className="runtime-card__name">TensorRT-LLM</span>
            <span className="cap-chip cap-chip--ghost">Unavailable in this build</span>
          </div>
          <p className="runtime-card__desc" style={{ margin: 0 }}>NVIDIA TensorRT-LLM — native Windows support planned for later slice.</p>
          <div className="runtime-card__actions">
            <button type="button" className="btn btn-secondary btn--md">View Details</button>
          </div>
          <div className="runtime-card__note">Native Windows support planned for a later slice.</div>
        </article>

        <article className="runtime-card">
          <div className="runtime-card__head">
            <span className="runtime-card__name">llama.cpp</span>
            <span className="ready-tag">Ready</span>
          </div>
          <div className="runtime-card__build"><span>b8827</span><span className="meta-sep">·</span><span>windows-x64</span><span className="meta-sep">·</span><span>cuda13</span></div>
          <p className="runtime-card__desc" style={{ margin: 0 }}>GGUF-first local runtime using the upstream llama-server executable.</p>
          <div className="runtime-card__actions">
            <button type="button" className="btn btn-primary btn--md">Settings</button>
            <button type="button" className="btn btn-secondary btn--md">Validate</button>
          </div>
          <div className="runtime-card__note">Use this runtime from Deployments to load GGUF models.</div>
        </article>
      </div>
    </div>
  );
}

/* ─── Model Foundry ───────────────────────────────────────────────── */
const F_MODELS = [
  {
    owner: "sentence-transformers", name: "all-MiniLM-L6-v2", size: "230.8M",
    tags: ["PYTORCH_BIN", "EMBEDDING"],
    files: [
      ["model.safetensors", "safetensors · —"],
      ["openvino_model.bin", "pytorch_bin · —"],
      ["openvino_model_qint8_quantized.bin", "pytorch_bin · —"],
      ["pytorch_model.bin", "pytorch_bin · —"],
    ],
    fileCount: 6, warns: 2,
  },
  {
    owner: "cross-encoder", name: "ms-marco-MiniLM-L6-v2", size: "70.2M",
    tags: ["PYTORCH_BIN", "OTHER"],
    files: [
      ["model.safetensors", "safetensors · —"],
      ["openvino_model.bin", "pytorch_bin · —"],
      ["openvino_model_qint8_quantized.bin", "pytorch_bin · —"],
      ["pytorch_model.bin", "pytorch_bin · —"],
    ],
    fileCount: 6, warns: 2,
  },
  {
    owner: "google-bert", name: "bert-base-uncased", size: "58.4M",
    tags: ["PYTORCH_BIN", "OTHER"],
    files: [
      ["weight.bin", "pytorch_bin · —"],
      ["model.safetensors", "safetensors · —"],
      ["pytorch_model.bin", "pytorch_bin · —"],
      ["tokenizer.json", "unknown · —"],
    ],
    fileCount: 5, warns: 2,
  },
];

const F_FILTERS = {
  format: ["GGUF", "SAFETENSORS", "PYTORCH BIN", "PTH"],
  backend: ["LLAMA.CPP"],
  modality: ["LLM", "IMAGE", "VIDEO", "AUDIO", "UPSCALER", "EMBEDDING"],
  compat: ["READY", "DOWNLOAD ONLY", "NEEDS SETUP"],
};

function FPillRow({ label, options, active, onPick, trailing }) {
  return (
    <div className="f-filter-row">
      <span className="f-filter-row__label">{label}</span>
      {options.map((o) => (
        <button type="button" key={o} className={`pill${active === o ? " is-active" : ""}`} style={{ height: "28px", fontSize: "11px", fontFamily: "var(--font-mono)" }} onClick={() => onPick && onPick(o)}>{o}</button>
      ))}
      {trailing}
    </div>
  );
}

function ScreenFoundry() {
  const [compat, setCompat] = React.useState(null);
  const [unsupported, setUnsupported] = React.useState(false);
  return (
    <div className="screen">
      <div className="hero">
        <span className="eyebrow mono">Operator surface · Model registry</span>
        <div className="hero__row">
          <h1 className="hero__title">Model Foundry</h1>
          <div className="hero__actions">
            <button type="button" className="btn btn-secondary"><span className="material-symbols-outlined">sync</span>Revalidate</button>
          </div>
        </div>
        <div className="hero__meta">Discover and quantize state-of-the-art architectures<span className="meta-sep">·</span>Showing <span className="mono accent-text" style={{ fontSize: "12px" }}>29 models</span></div>
      </div>

      <div className="f-controls">
        <div className="search-field">
          <span className="material-symbols-outlined">search</span>
          <input className="input-recess mono" style={{ fontFamily: "var(--font-mono)", fontSize: "12.5px" }} placeholder="search neural registry…" />
        </div>
        <input className="input-recess mono" style={{ fontFamily: "var(--font-mono)", fontSize: "12.5px" }} placeholder="repo filter (owner/name)…" />
      </div>

      <div className="f-filter-rows">
        <FPillRow label="Format" options={F_FILTERS.format} />
        <FPillRow label="Backend" options={F_FILTERS.backend} />
        <FPillRow label="Modality" options={F_FILTERS.modality} />
        <FPillRow
          label="Compat"
          options={F_FILTERS.compat}
          active={compat}
          onPick={(o) => setCompat(compat === o ? null : o)}
          trailing={
            <React.Fragment>
              <label className="switch" style={{ marginLeft: "var(--d-3)" }}>
                <input type="checkbox" checked={unsupported} onChange={(e) => setUnsupported(e.target.checked)} />
                <span className="switch__track"></span>
                <span className="switch__label">Show unsupported</span>
              </label>
              <button type="button" className="pill" style={{ height: "28px", fontSize: "11px", fontFamily: "var(--font-mono)" }}>DOWNLOADED</button>
            </React.Fragment>
          }
        />
      </div>

      <div className="f-toolbar">
        <select className="input-recess" style={{ width: "200px" }}><option>Sort — Most relevant</option><option>Sort — Smallest</option><option>Sort — Newest</option></select>
        <span style={{ flex: 1 }}></span>
        <div className="seg seg--mini">
          <button type="button" className="seg__btn is-active"><span className="material-symbols-outlined">grid_view</span></button>
          <button type="button" className="seg__btn"><span className="material-symbols-outlined">view_list</span></button>
        </div>
      </div>

      <div className="f-grid">
        {F_MODELS.map((m) => (
          <article className="f-card" key={m.name}>
            <div className="f-card__eyebrow">
              <span>{m.owner}</span>
              <span className="f-card__size"><span className="material-symbols-outlined">download</span>{m.size}</span>
            </div>
            <span className="f-card__name">{m.name}</span>
            <div className="f-card__tags">
              <span className="chip warn" style={{ height: "22px", fontSize: "10px", fontFamily: "var(--font-mono)", letterSpacing: "0.08em", textTransform: "uppercase" }}><span className="chip-dot"></span>Download only</span>
              {m.tags.map((t, i) => (
                <span key={t} className={`cap-chip${i === 0 ? " cap-chip--accent" : ""}`}>{t}</span>
              ))}
            </div>
            <span className="f-files-label">Files · {m.fileCount}</span>
            <div className="f-files">
              {m.files.map(([n, meta]) => (
                <div className="f-file" key={n}>
                  <span className="f-file__name">{n}</span>
                  <span className="f-file__meta">{meta}</span>
                  <button type="button" className="icon-btn" title="Download file"><span className="material-symbols-outlined">download_for_offline</span></button>
                </div>
              ))}
            </div>
            <div className="f-warns">
              <span className="f-warn">Tokenizer · required</span>
              <span className="f-warn">Tokenizer · required</span>
            </div>
            <div className="f-card__actions">
              <button type="button" className="btn btn--md btn-download"><span className="material-symbols-outlined">download</span>Download</button>
              <button type="button" className="btn btn-secondary btn--md">Details</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ─── Blueprint (read-only x-ray) ─────────────────────────────────── */
function ScreenBlueprint({ go }) {
  const [view, setView] = React.useState("recipe");
  return (
    <div className="screen">
      <button type="button" className="back-link mono" onClick={() => go("modules")} style={{ letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "11px" }}>
        <span className="material-symbols-outlined">arrow_back</span>Back to module
      </button>

      <div className="hero">
        <span className="eyebrow mono">Module blueprint · Read-only x-ray</span>
        <div className="hero__row">
          <h1 className="hero__title" style={{ fontSize: "clamp(30px, 1.8rem + 1.2vw, 48px)" }}>
            SVI 2.0 Pro Video Generator — <span className="hero__accent">SVI 2.0 Pro — Long Image-to-Video</span>
          </h1>
        </div>
        <div className="hero__row" style={{ justifyContent: "flex-end" }}>
          <div className="hero__actions">
            <button type="button" className="btn btn-secondary"><span className="material-symbols-outlined">play_arrow</span>Dry Run</button>
            <button type="button" className="btn btn-primary"><span className="material-symbols-outlined">rocket_launch</span>Clone to Deployment</button>
          </div>
        </div>
        <div className="hero__meta">Recipe projection<span className="meta-sep">·</span><span className="mono" style={{ fontSize: "12px" }}>0 steps</span></div>
      </div>

      <div className="seg" style={{ alignSelf: "flex-start" }}>
        <button type="button" className={`seg__btn${view === "recipe" ? " is-active" : ""}`} onClick={() => setView("recipe")}>Recipe</button>
        <button type="button" className={`seg__btn${view === "graph" ? " is-active" : ""}`} onClick={() => setView("graph")}>Workflow graph</button>
      </div>

      {view === "recipe" ? (
        <React.Fragment>
          <div className="section">
            <div className="section__head">
              <span className="section__num mono">01 / Overview</span>
            </div>
            <p className="overview">Drop a reference image, pick a preset, write one motion prompt, render an identity-locked long take.</p>
            <div className="kv-row">
              <div className="kv"><span className="kv__k">Input</span><span className="kv__v mono" style={{ fontSize: "13px" }}>reference_image, prompt</span></div>
              <div className="kv"><span className="kv__k">Output</span><span className="kv__v mono" style={{ fontSize: "13px" }}>artifact[video.mp4]</span></div>
              <div className="kv"><span className="kv__k">Runtime</span><span className="kv__v mono" style={{ fontSize: "13px" }}>GPU · local</span></div>
              <div className="kv"><span className="kv__k">Extension</span><span className="kv__v mono" style={{ fontSize: "13px" }}>nexus.video.svi2-pro</span></div>
            </div>
          </div>

          <div className="section">
            <div className="section__head">
              <span className="section__num mono">02 / Steps (0)</span>
            </div>
            <p className="overview" style={{ fontStyle: "italic", color: "var(--on-surface-variant)", fontSize: "14px" }}>
              This module has no workflow bound yet — recipes describe the intent but the graph projection is pending.
            </p>
          </div>
        </React.Fragment>
      ) : (
        <div className="surface-card">
          <div className="empty-state">
            <span className="empty-state__zero">—</span>
            <span className="empty-state__copy">No compiled graph for this recipe yet. Bind a workflow in Draft to project it here.</span>
          </div>
        </div>
      )}

      <div className="bp-instances">
        <span className="bp-instances__label">Instances of this module (0)</span>
        <span className="bp-instances__copy">No instances yet. Click <b>Clone to Deployment</b> above to spin the first one up from this blueprint.</span>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenBackends, ScreenFoundry, ScreenBlueprint });
