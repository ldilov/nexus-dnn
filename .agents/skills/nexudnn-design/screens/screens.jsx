/* eslint-disable no-undef */
/* All five priority screens, plus shared mini-components.
   Each screen is a self-contained React component that takes no props
   and renders a complete page. */

const { useState: rUseState } = React;

// ─── Shared mini-primitives ──────────────────────────────────────────
function Eyebrow({ children, accent }) {
  return <div className="eyebrow" data-accent-text={accent || ""}>{children}</div>;
}
function PageHero({ eyebrow, title, accent, meta, actions }) {
  return (
    <header className="hero">
      <div className="hero__top">
        <Eyebrow accent={accent}>{eyebrow}</Eyebrow>
      </div>
      <div className="hero__row">
        <h1 className="hero__title">{title}</h1>
        {actions && <div className="hero__actions">{actions}</div>}
      </div>
      {meta && <div className="hero__meta">{meta}</div>}
    </header>
  );
}
function Section({ number, title, right, children, dense }) {
  return (
    <section className={`section ${dense ? "section--dense" : ""}`}>
      <header className="section__head">
        <div className="section__num mono">{number}</div>
        <h2 className="section__title">{title}</h2>
        {right && <div className="section__right">{right}</div>}
      </header>
      <div className="section__body">{children}</div>
    </section>
  );
}
function ModuleIcon({ glyph, hue = "primary" }) {
  return (
    <div className={`module-icon module-icon--${hue}`}>
      <span className="material-symbols-outlined">{glyph}</span>
    </div>
  );
}
function StatusChip({ kind = "live", label }) {
  return <span className={`chip ${kind}`}><span className="chip-dot" />{label}</span>;
}

// ═════════════════════════════════════════════════════════════════════
//  1. MODULE BLUEPRINT (read-only)
// ═════════════════════════════════════════════════════════════════════
function ScreenBlueprint() {
  const [activeRecipe, setActiveRecipe] = rUseState("captioning-rag");
  const [mode, setMode] = rUseState("recipe");
  const recipes = [
    { id: "captioning-rag", name: "Captioning · RAG", primary: true, steps: 7 },
    { id: "captioning-fast", name: "Fast Caption", primary: false, steps: 4 },
    { id: "captioning-batch", name: "Batch / Offline", primary: false, steps: 9 },
  ];
  const steps = [
    { i: 1, title: "Ingest Manifest",      op: "manifest.read",       stage: "Prepare", inputs: [["path", "input:image_dir"]] },
    { i: 2, title: "Extract Frames",        op: "vision.frames",       stage: "Prepare", inputs: [["src", "ingest_manifest.files"]] },
    { i: 3, title: "Vision Encode",         op: "clip.encode",         stage: "Generate", inputs: [["images", "extract_frames.tensor"]] },
    { i: 4, title: "Retrieve Context",      op: "rag.lookup",          stage: "Generate", inputs: [["query", "vision_encode.embedding"], ["k", "value:8"]] },
    { i: 5, title: "Caption · LLM",         op: "llm.generate",        stage: "Generate", inputs: [["context", "retrieve_context.docs"]], ai: true },
    { i: 6, title: "Score · Coherence",     op: "metric.coherence",    stage: "Score" },
    { i: 7, title: "Persist Artifact",      op: "artifact.write",      stage: "Persist" },
  ];

  return (
    <div className="screen blueprint">
      <button className="back-link" type="button">
        <span className="material-symbols-outlined">arrow_back</span> Back to module
      </button>

      <PageHero
        eyebrow="MODULE · BLUEPRINT"
        accent="primary"
        title={<>Caption Studio <span className="hero__accent">— Captioning · RAG</span></>}
        meta={<>
          <span>Recipe projection</span>
          <span className="meta-sep">·</span>
          <span><span className="mono">{steps.length}</span> steps</span>
          <span className="meta-sep">·</span>
          <span><span className="mono">14</span> nodes</span>
          <span className="meta-sep">·</span>
          <span><span className="mono">21</span> edges</span>
          <span className="meta-sep">·</span>
          <span className="chip live"><span className="chip-dot" />extension active</span>
        </>}
        actions={<>
          <button className="btn btn-secondary"><span className="material-symbols-outlined">play_arrow</span>Dry Run</button>
          <button className="btn btn-secondary"><span className="material-symbols-outlined">file_download</span>Export .nx</button>
          <button className="btn btn-primary"><span className="material-symbols-outlined">rocket_launch</span>Clone to Deployment</button>
        </>}
      />

      {/* Recipe pills */}
      <div className="pill-row">
        {recipes.map(r => (
          <button
            key={r.id}
            className={`pill ${activeRecipe === r.id ? "is-active" : ""}`}
            onClick={() => setActiveRecipe(r.id)}
          >
            {r.primary && <span className="pill__star">★</span>}
            {r.name}
            <span className="pill__count mono">{r.steps}</span>
          </button>
        ))}
      </div>

      {/* Mode toggle */}
      <div className="seg" role="tablist">
        <button className={`seg__btn ${mode === "recipe" ? "is-active" : ""}`} onClick={() => setMode("recipe")}>
          <span className="material-symbols-outlined">list_alt</span>Recipe
        </button>
        <button className={`seg__btn ${mode === "workflow" ? "is-active" : ""}`} onClick={() => setMode("workflow")}>
          <span className="material-symbols-outlined">account_tree</span>Workflow graph
        </button>
      </div>

      {/* 01 — Overview */}
      <Section number="01" title="Overview" right={<span className="eyebrow-mini">Recipe author · ext.vision-lab</span>}>
        <p className="overview">
          Captioning pipeline that grounds a vision-language model in a vector store of prior captions. Designed for
          batch image archives with up to <span className="mono accent-text">10⁶</span> entries; falls back to single-shot
          generation when the retrieval index is cold.
        </p>
        <div className="kv-row">
          <div className="kv"><span className="kv__k">Input</span><span className="kv__v mono">image_dir, vector_store</span></div>
          <div className="kv"><span className="kv__k">Output</span><span className="kv__v mono">artifact[caption.json]</span></div>
          <div className="kv"><span className="kv__k">Runtime</span><span className="kv__v">GPU · A100 · 40GB</span></div>
          <div className="kv"><span className="kv__k">P95 latency</span><span className="kv__v mono">2.4s / image</span></div>
        </div>
      </Section>

      {/* 02 — Steps */}
      <Section number="02" title={`Steps (${steps.length})`} right={
        <div className="stage-legend">
          {["Prepare", "Generate", "Score", "Persist"].map(s => (
            <span key={s} className="stage-tag">{s}</span>
          ))}
        </div>
      }>
        <ol className="step-list">
          {steps.map(step => (
            <li key={step.i} className="step">
              <div className="step__rail">
                <div className="step__num mono">{String(step.i).padStart(2, "0")}</div>
                <div className="step__line" />
              </div>
              <div className="step__body">
                <div className="step__head">
                  <span className="step__title">{step.title}</span>
                  <span className="op-chip mono">{step.op}</span>
                  {step.ai && <span className="chip ai"><span className="material-symbols-outlined" style={{fontSize: 13}}>auto_awesome</span>AI</span>}
                  <span className="stage-tag stage-tag--ghost">{step.stage}</span>
                </div>
                {step.inputs && (
                  <div className="step__inputs">
                    <span className="step__inputs-label">Inputs</span>
                    {step.inputs.map(([n, v]) => (
                      <div key={n} className="step__input mono">
                        <span className="step__input-name">{n}</span>
                        <span className="step__input-arrow">←</span>
                        <span className={v.startsWith("input:") ? "src-ext" : v.startsWith("value:") ? "src-val" : "src-ref"}>{v}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Floating inspector — overlaps the right edge */}
      <aside className="float-inspector">
        <div className="float-inspector__head">
          <span className="eyebrow-mini">SELECTED · STEP 05</span>
          <button className="icon-btn"><span className="material-symbols-outlined">close</span></button>
        </div>
        <div className="float-inspector__title">Caption · LLM</div>
        <div className="float-inspector__meta mono">llm.generate · v3.1.2</div>
        <div className="float-inspector__divider" />
        <div className="float-inspector__row"><span>Model</span><span className="mono accent-text">llama-3.3-70b-q4</span></div>
        <div className="float-inspector__row"><span>Temperature</span><span className="mono">0.42</span></div>
        <div className="float-inspector__row"><span>Max tokens</span><span className="mono">256</span></div>
        <div className="float-inspector__row"><span>Stop</span><span className="mono">["\\n\\n"]</span></div>
        <div className="float-inspector__divider" />
        <div className="float-inspector__row float-inspector__ai">
          <span className="chip ai"><span className="material-symbols-outlined" style={{fontSize: 13}}>auto_awesome</span>Suggestion</span>
          <span className="mono" style={{fontSize: 11}}>Drop k → 5 to halve latency at 0.7%-pt coherence cost.</span>
        </div>
      </aside>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════
//  2. MODULE DRAFT / EDITOR
// ═════════════════════════════════════════════════════════════════════
function ScreenDraft() {
  const [tab, setTab] = rUseState("compose");
  return (
    <div className="screen draft">
      <div className="draft-banner">
        <span className="material-symbols-outlined">edit_note</span>
        <span>Draft · <span className="mono">9f3c…b21</span> · auto-saving every 500ms · 47s ago</span>
        <span className="draft-banner__sep" />
        <button className="btn btn-ghost" style={{height: 28}}>Discard</button>
        <button className="btn btn-primary" style={{height: 28}}>
          <span className="material-symbols-outlined">save</span>Save as Deployment
        </button>
      </div>

      <PageHero
        eyebrow="DRAFT · UNTITLED MODULE"
        accent="tertiary"
        title={<>Personal Code Reviewer <span className="hero__cursor" /></>}
        meta={<>
          <span>Forked from <span className="mono accent-text">code.review.v2</span></span>
          <span className="meta-sep">·</span>
          <span>Manual override · tertiary</span>
        </>}
      />

      <div className="seg" role="tablist">
        <button className={`seg__btn ${tab === "compose" ? "is-active" : ""}`} onClick={() => setTab("compose")}>
          <span className="material-symbols-outlined">tune</span>Compose
        </button>
        <button className={`seg__btn ${tab === "schema" ? "is-active" : ""}`} onClick={() => setTab("schema")}>
          <span className="material-symbols-outlined">schema</span>Schema
        </button>
        <button className={`seg__btn ${tab === "preview" ? "is-active" : ""}`} onClick={() => setTab("preview")}>
          <span className="material-symbols-outlined">preview</span>Preview
        </button>
      </div>

      <div className="draft-grid">
        {/* Form column */}
        <div className="draft-col">
          <Section number="01" title="Identity">
            <div className="form-row">
              <label className="form-label">Display name</label>
              <input className="input-recess" defaultValue="Personal Code Reviewer" />
            </div>
            <div className="form-row">
              <label className="form-label">Slug</label>
              <input className="input-recess mono" defaultValue="user/code-reviewer-v3" />
            </div>
            <div className="form-row">
              <label className="form-label">Summary</label>
              <textarea className="input-recess input-recess--multi" defaultValue="Reviews diffs against a curated taste profile. Cites prior reviews via RAG; defers to a human when confidence < 0.6."/>
            </div>
            <div className="form-row form-row--split">
              <div>
                <label className="form-label">Category</label>
                <select className="input-recess">
                  <option>LLM</option><option>RAG</option><option>Vision</option>
                </select>
              </div>
              <div>
                <label className="form-label">Visibility</label>
                <div className="seg seg--mini">
                  <button className="seg__btn is-active">Private</button>
                  <button className="seg__btn">Workspace</button>
                  <button className="seg__btn">Public</button>
                </div>
              </div>
            </div>
          </Section>

          <Section number="02" title="Inputs" right={<button className="btn btn-ghost" style={{height: 28}}>+ Add input</button>}>
            <div className="param-list">
              {[
                { n: "diff", t: "string", req: true,  d: "Unified diff text from any source" },
                { n: "context.repo", t: "ref",  req: true,  d: "Repository handle for symbol resolution" },
                { n: "taste", t: "embedding", req: false, d: "Optional taste vector — defaults to operator's profile" },
                { n: "max_comments", t: "number", req: false, d: "Cap output to N comments. 0 = no cap." },
              ].map(p => (
                <div key={p.n} className="param">
                  <div className="param__head">
                    <span className="param__name mono">{p.n}</span>
                    <span className={`param__type mono param__type--${p.t}`}>{p.t}</span>
                    {p.req && <span className="param__req">required</span>}
                  </div>
                  <div className="param__desc">{p.d}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section number="03" title="Generation">
            <div className="form-row form-row--split3">
              <div>
                <label className="form-label">Model</label>
                <div className="model-pick">
                  <span className="material-symbols-outlined accent-text">psychology</span>
                  <div>
                    <div className="mono" style={{fontSize: 13}}>claude-haiku-4-5</div>
                    <div className="muted-mono">200k context · 1024 out</div>
                  </div>
                  <span className="material-symbols-outlined" style={{marginLeft: "auto"}}>expand_more</span>
                </div>
              </div>
              <div>
                <label className="form-label">Temperature <span className="mono accent-text">0.32</span></label>
                <div className="slider"><div className="slider__track"><div className="slider__fill" style={{width: "32%"}} /></div><div className="slider__thumb" style={{left: "32%"}} /></div>
              </div>
              <div>
                <label className="form-label">Top-p <span className="mono accent-text">0.95</span></label>
                <div className="slider"><div className="slider__track"><div className="slider__fill" style={{width: "95%"}} /></div><div className="slider__thumb" style={{left: "95%"}} /></div>
              </div>
            </div>
          </Section>
        </div>

        {/* Preview column — floating inspector style */}
        <aside className="draft-preview">
          <div className="draft-preview__bar">
            <span className="eyebrow-mini">LIVE PREVIEW</span>
            <span className="chip ai"><span className="chip-dot" />synced</span>
            <span style={{flex: 1}} />
            <button className="icon-btn"><span className="material-symbols-outlined">refresh</span></button>
            <button className="icon-btn"><span className="material-symbols-outlined">open_in_full</span></button>
          </div>
          <div className="draft-preview__body">
            <div className="preview-card">
              <div className="preview-card__head">
                <ModuleIcon glyph="rate_review" hue="tertiary" />
                <div>
                  <div className="preview-card__title">Personal Code Reviewer</div>
                  <div className="preview-card__sub mono">user/code-reviewer-v3</div>
                </div>
                <span className="chip"><span className="chip-dot" />draft</span>
              </div>
              <div className="preview-card__body muted">
                Reviews diffs against a curated taste profile. Cites prior reviews via RAG; defers to a human when confidence &lt; 0.6.
              </div>
              <div className="preview-card__cta">
                <button className="btn btn-secondary" disabled>View Blueprint</button>
                <button className="btn btn-primary" disabled>Deploy Instance</button>
              </div>
            </div>
            <div className="diag-block">
              <div className="diag-block__head">
                <span className="material-symbols-outlined">checklist</span>
                <span>Pre-flight</span>
                <span style={{flex: 1}} />
                <span className="mono accent-text">3 / 4 OK</span>
              </div>
              <div className="diag-row diag-row--ok"><span className="material-symbols-outlined">check_circle</span>Identity is unique within workspace</div>
              <div className="diag-row diag-row--ok"><span className="material-symbols-outlined">check_circle</span>All required inputs declared</div>
              <div className="diag-row diag-row--ok"><span className="material-symbols-outlined">check_circle</span>Model is reachable on selected runtime</div>
              <div className="diag-row diag-row--warn"><span className="material-symbols-outlined">warning</span>No cost cap set — runs are uncapped</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════
//  3. DEPLOYMENTS — INDEX
// ═════════════════════════════════════════════════════════════════════
function ScreenDeployments() {
  const items = [
    { name: "EmotionTTS · Dialogue Batch",  slug: "user/emo-dialogue-batch",module: "EmotionTTS",       moduleIcon: "graphic_eq",  moduleHue: "secondary", state: "live",   restore: "warm",  runs:  148, ago: "just now" },
    { name: "Local LLM · Local Chat",       slug: "user/local-chat",        module: "Local LLM",        moduleIcon: "chat",        moduleHue: "primary",   state: "live",   restore: "warm",  runs:  362, ago: "5m ago" },
    { name: "Local LLM · Local RAG Chat",   slug: "user/local-rag-chat",    module: "Local LLM",        moduleIcon: "menu_book",   moduleHue: "tertiary",  state: "idle",   restore: "warm",  runs:   47, ago: "1h ago" },
    { name: "ProductCopy · Q3 push",        slug: "user/copy-prod-q3",      module: "Copy Generator",   moduleIcon: "edit_note",   moduleHue: "primary",   state: "live",   restore: "warm",  runs: 1284, ago: "2m ago" },
    { name: "Vision · Aurora bench",        slug: "user/aurora-bench-3",    module: "Caption Studio",   moduleIcon: "image",       moduleHue: "secondary", state: "live",   restore: "warm",  runs:   86, ago: "11m ago" },
    { name: "Triage · pager-duty",          slug: "ops/triage-pager",       module: "Incident Triage",  moduleIcon: "emergency",   moduleHue: "tertiary",  state: "idle",   restore: "cold",  runs:   12, ago: "yesterday" },
    { name: "Search · staging",             slug: "user/staging-search",    module: "Hybrid Search",    moduleIcon: "search",      moduleHue: "primary",   state: "error",  restore: "warm",  runs:    4, ago: "3d ago" },
    { name: "Embed · nightly recompute",    slug: "ops/embed-nightly",      module: "Embedder",         moduleIcon: "memory",      moduleHue: "secondary", state: "live",   restore: "warm",  runs:  214, ago: "12h ago" },
    { name: "Reviewer · personal",          slug: "user/code-reviewer-v3",  module: "Code Reviewer",    moduleIcon: "rate_review", moduleHue: "tertiary",  state: "idle",   restore: "warm",  runs:   31, ago: "4h ago" },
  ];
  const stateChip = (s) => ({ live: "live", idle: "idle", error: "error" })[s];

  return (
    <div className="screen deployments">
      <PageHero
        eyebrow="WORKSPACE"
        accent="primary"
        title={<>Deployments <span className="hero__count mono">{items.length}</span></>}
        meta={<>
          <span>Saved working states of modules — name, restore, and re-run them without touching the source.</span>
        </>}
        actions={<>
          <input className="input-recess" placeholder="Search…" style={{width: 220, height: 36}} />
          <button className="btn btn-secondary"><span className="material-symbols-outlined">filter_list</span>Filters · 2</button>
        </>}
      />

      <div className="deploy-summary">
        {[
          { k: "LIVE", v: "5", hint: "of 9", tone: "ok" },
          { k: "RUNS · 24H", v: "2,288", hint: "+18.4%", tone: "neu" },
          { k: "P95 LATENCY", v: "342ms", hint: "+18ms", tone: "warn" },
          { k: "SPEND · MTD", v: "$84.21", hint: "of $250 cap", tone: "neu" },
        ].map(s => (
          <div key={s.k} className={`stat stat--${s.tone}`}>
            <div className="stat__k">{s.k}</div>
            <div className="stat__v mono">{s.v}</div>
            <div className="stat__hint mono">{s.hint}</div>
          </div>
        ))}
      </div>

      <div className="deploy-list">
        <div className="deploy-list__head">
          <div>NAME</div>
          <div>MODULE</div>
          <div>STATE</div>
          <div>RUNS</div>
          <div>UPDATED</div>
          <div></div>
        </div>
        {items.map(d => (
          <div key={d.slug} className="deploy-row">
            <div className="deploy-row__name">
              <div className="deploy-row__title">{d.name}</div>
              <div className="deploy-row__slug mono">{d.slug}</div>
            </div>
            <div className="deploy-row__module">
              <ModuleIcon glyph={d.moduleIcon} hue={d.moduleHue} />
              <span>{d.module}</span>
            </div>
            <div><StatusChip kind={stateChip(d.state)} label={d.state} /></div>
            <div className="deploy-row__runs">
              <div className="mono">{d.runs.toLocaleString()}</div>
              <div className="bar"><div className="bar__fill" style={{width: `${Math.min(100, d.runs / 15)}%`}} /></div>
            </div>
            <div className="deploy-row__time mono">{d.ago}</div>
            <div className="deploy-row__actions">
              <button className="icon-btn"><span className="material-symbols-outlined">play_arrow</span></button>
              <button className="icon-btn"><span className="material-symbols-outlined">more_horiz</span></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════
//  4. DEPLOYMENT — DETAIL
// ═════════════════════════════════════════════════════════════════════
function ScreenDeploymentDetail() {
  const auroraRecipe = (
    <div className="ext-frame">
      <div className="ext-frame__chrome">
        <span className="material-symbols-outlined">extension</span>
        <span>extension</span>
        <span className="meta-sep">·</span>
        <span className="mono accent-text">nexus.vision-lab</span>
        <span style={{flex: 1}} />
        <span className="chip live"><span className="chip-dot pulse" />sandbox</span>
      </div>

      <div className="chat-pane">
        <div className="chat-pane__rail">
          <div className="thread-row is-active">
            <span className="material-symbols-outlined">chat</span>
            <div>
              <div className="thread-row__t">Aurora · run #86</div>
              <div className="thread-row__sub mono">2m ago · 12 turns</div>
            </div>
          </div>
          <div className="thread-row">
            <span className="material-symbols-outlined">chat</span>
            <div>
              <div className="thread-row__t">Drone footage A/B</div>
              <div className="thread-row__sub mono">11m ago · 4 turns</div>
            </div>
          </div>
          <div className="thread-row">
            <span className="material-symbols-outlined">chat</span>
            <div>
              <div className="thread-row__t">Studio · poster set</div>
              <div className="thread-row__sub mono">yesterday · 31 turns</div>
            </div>
          </div>
          <button className="btn btn-ghost" style={{justifyContent: "flex-start", marginTop: "auto"}}>
            <span className="material-symbols-outlined">add</span>New thread
          </button>
        </div>

        <div className="chat-pane__main">
          <div className="bubble bubble--you">
            <div className="bubble__head">
              <span className="bubble__avatar">JK</span>
              <span className="bubble__name">You</span>
              <span className="bubble__time mono">14:02</span>
            </div>
            <div className="bubble__body">Caption these 4 frames. Keep it under 12 words and reference the lighting.</div>
            <div className="bubble__attach">
              {[1,2,3,4].map(i => <div key={i} className="thumb thumb--placeholder">Frame {i}</div>)}
            </div>
          </div>

          <div className="bubble bubble--ai">
            <div className="bubble__head">
              <span className="bubble__avatar bubble__avatar--ai"><span className="material-symbols-outlined" style={{fontSize: 14}}>auto_awesome</span></span>
              <span className="bubble__name">vision-lab</span>
              <span className="chip ai" style={{marginLeft: 0}}><span className="chip-dot" />generating</span>
              <span className="bubble__time mono">14:02</span>
            </div>
            <ol className="caption-list mono">
              <li><span className="cl__num">01</span> Auroral sweep over basalt cliffs, low-key indigo cast.</li>
              <li><span className="cl__num">02</span> Single hiker silhouette beneath shifting violet curtain.</li>
              <li><span className="cl__num">03</span> Long-exposure ribbon, mid-frame, against deep graphite sky.</li>
              <li className="cl__streaming"><span className="cl__num">04</span> Lake mirror catches faint magenta band along<span className="cl__cursor">▍</span></li>
            </ol>
            <div className="bubble__foot">
              <button className="btn btn-ghost" style={{height: 28}}><span className="material-symbols-outlined">content_copy</span>Copy</button>
              <button className="btn btn-ghost" style={{height: 28}}><span className="material-symbols-outlined">replay</span>Regenerate</button>
              <span style={{flex: 1}} />
              <span className="muted-mono">tokens 412 · 1.8s</span>
            </div>
          </div>

          <div className="composer">
            <input className="input-recess" placeholder="Caption next batch — drag images here, or paste a URL…" style={{height: 44}} />
            <button className="btn btn-secondary" style={{height: 44}}><span className="material-symbols-outlined">attach_file</span></button>
            <button className="btn btn-primary" style={{height: 44}}><span className="material-symbols-outlined">send</span>Send</button>
          </div>
        </div>

        <aside className="run-strip">
          <div className="run-strip__head">
            <span className="eyebrow-mini">RUN · 086</span>
            <span style={{flex: 1}} />
            <span className="chip live"><span className="chip-dot pulse" />running</span>
          </div>
          <div className="run-bar">
            {[
              { n: "ingest",   d: 18, ok: true },
              { n: "frames",   d: 36, ok: true },
              { n: "encode",   d: 22, ok: true },
              { n: "retrieve", d: 14, ok: true },
              { n: "caption",  d: 28, ok: false, active: true },
              { n: "score",    d: 12, ok: false },
              { n: "persist",  d:  6, ok: false },
            ].map(s => (
              <div key={s.n} className={`run-bar__cell ${s.ok ? "ok" : ""} ${s.active ? "active" : ""}`} style={{flex: s.d}}>
                <span className="mono">{s.n}</span>
              </div>
            ))}
          </div>
          <div className="run-strip__foot mono">
            <span>elapsed <span className="accent-text">1.8s</span></span>
            <span>· est <span>2.4s</span></span>
            <span>· tokens <span>412</span></span>
          </div>
        </aside>
      </div>
    </div>
  );

  return (
    <DeploymentShellRef
      moduleName="Caption Studio"
      name="Aurora bench"
      recipeId="captioning-rag"
      status="live"
      recipe={auroraRecipe}
    />
  );
}

// Helper component — looks up DeploymentShell on window at render time
function DeploymentShellRef(props) {
  const Shell = window.DeploymentShell;
  if (!Shell) return null;
  return <Shell {...props} />;
}

// ═════════════════════════════════════════════════════════════════════
//  4b. DEPLOYMENT — EmotionTTS (Dialogue Batch recipe)
// ═════════════════════════════════════════════════════════════════════
function ScreenDeploymentEmotionTTS() {
  const Recipe = window.ScreenEmotionTTS;
  return (
    <DeploymentShellRef
      moduleName="EmotionTTS"
      name="Dialogue Batch"
      recipeId="dialogue-batch"
      status="live"
      recipe={Recipe ? <Recipe bare /> : null}
    />
  );
}

// ═════════════════════════════════════════════════════════════════════
//  4c. DEPLOYMENT — Local LLM (Local Chat recipe)
// ═════════════════════════════════════════════════════════════════════
function ScreenDeploymentLocalChat() {
  return (
    <DeploymentShellRef
      moduleName="Local LLM"
      name="Local Chat"
      recipeId="local-chat"
      status="live"
      recipe={<ScreenExtensionLayout bare variant="chat" />}
    />
  );
}

// ═════════════════════════════════════════════════════════════════════
//  4d. DEPLOYMENT — Local LLM (Local RAG Chat recipe)
// ═════════════════════════════════════════════════════════════════════
function ScreenDeploymentLocalRAG() {
  return (
    <DeploymentShellRef
      moduleName="Local LLM"
      name="Local RAG Chat"
      recipeId="local-rag-chat"
      status="warm"
      recipe={<ScreenExtensionLayout bare variant="rag" />}
    />
  );
}

// ═════════════════════════════════════════════════════════════════════
//  5. EXTENSION CUSTOM LAYOUT (built-in extension UI)
// ═════════════════════════════════════════════════════════════════════
function ScreenExtensionLayout({ bare = false, variant = "chat" } = {}) {
  const isRag = variant === "rag";
  return (
    <div className="screen ext-layout">
      {!bare && <PageHero
        eyebrow={<span>EXTENSION · <span className="mono">nexus.local-llm</span></span>}
        accent="secondary"
        title={isRag ? "Local LLM · RAG Chat" : "Local LLM · Chat"}
        meta={<>
          <span className="chip live"><span className="chip-dot pulse" />active</span>
          <span className="meta-sep">·</span>
          <span>Provided by extension · <span className="mono accent-text">v0.7.2</span></span>
          <span className="meta-sep">·</span>
          <span><span className="mono">3</span> threads · <span className="mono">llama-3.3-70b-q4</span></span>
        </>}
        actions={<>
          <button className="btn btn-secondary"><span className="material-symbols-outlined">settings</span>Settings</button>
          <button className="btn btn-secondary"><span className="material-symbols-outlined">memory</span>Switch model</button>
          <button className="btn btn-primary"><span className="material-symbols-outlined">add</span>New thread</button>
        </>}
      />}

      {bare && isRag && <div className="dep-recipe-banner">
        <span className="material-symbols-outlined">menu_book</span>
        <span><span className="mono">llama-3.3-70b-q4</span> · cuda:0 · ctx 8K</span>
        <span className="meta-sep">·</span>
        <span>Index <span className="mono accent-text">corpus/eng-docs</span></span>
        <span className="meta-sep">·</span>
        <span><span className="mono accent-text">14,283</span> chunks indexed</span>
        <span style={{ flex: 1 }} />
        <span className="muted-mono">retriever <span className="mono">bge-m3</span> · k=<span className="mono">8</span></span>
      </div>}

      {bare && !isRag && <div className="dep-recipe-banner">
        <span className="material-symbols-outlined">chat</span>
        <span><span className="mono">llama-3.3-70b-q4</span> · cuda:0 · ctx 8K</span>
        <span className="meta-sep">·</span>
        <span><span className="mono accent-text">3</span> threads</span>
        <span style={{ flex: 1 }} />
        <span className="muted-mono">vRAM <span className="mono accent-text">14.8 GB</span> · idle</span>
      </div>}

      <div className="ext-grid">
        {/* Left: thread list */}
        <aside className="ext-threads">
          <div className="eyebrow-mini" style={{padding: "0 16px"}}>RECENT</div>
          {[
            { t: "Refactor — search hooks", s: "claude-haiku-4-5", a: "2m ago", active: true },
            { t: "RAG pipeline review",     s: "llama-3.3-70b-q4", a: "44m ago" },
            { t: "Title generator",         s: "claude-haiku-4-5", a: "yesterday" },
            { t: "Long-form draft",         s: "llama-3.3-70b-q4", a: "2d ago" },
            { t: "SQL · denormalize plan",  s: "claude-haiku-4-5", a: "1w ago" },
          ].map((th, i) => (
            <div key={i} className={`thread-row ${th.active ? "is-active" : ""}`}>
              <span className="material-symbols-outlined">chat</span>
              <div>
                <div className="thread-row__t">{th.t}</div>
                <div className="thread-row__sub mono">{th.s} · {th.a}</div>
              </div>
            </div>
          ))}
        </aside>

        {/* Center: conversation */}
        <div className="ext-chat">
          <div className="bubble bubble--you">
            <div className="bubble__head">
              <span className="bubble__avatar">JK</span>
              <span className="bubble__name">You</span>
              <span className="bubble__time mono">14:08</span>
            </div>
            <div className="bubble__body">
              The <span className="mono accent-text">use_search</span> hook re-fetches when controls is unchanged — what's the cleanest way to memoize the dependency?
            </div>
          </div>

          <div className="bubble bubble--ai">
            <div className="bubble__head">
              <span className="bubble__avatar bubble__avatar--ai"><span className="material-symbols-outlined" style={{fontSize: 14}}>auto_awesome</span></span>
              <span className="bubble__name">claude-haiku-4-5</span>
              <span className="bubble__time mono">14:08</span>
            </div>
            <div className="bubble__body">
              Two options. The lazy fix is to wrap <span className="mono">controls</span> in <span className="mono">use_memo</span> with the four primitive fields you actually read. The principled fix is to lift the <span className="mono">SWR</span> key out of the component:
            </div>
            <pre className="codeblock mono">
              <span className="cb-line"><span className="cb-num">1</span><span className="cb-kw">const</span> <span className="cb-fn">key</span> = <span className="cb-fn">useMemo</span>(() <span className="cb-kw">{"=>"}</span> [</span>
              <span className="cb-line"><span className="cb-num">2</span>  <span className="cb-str">"search"</span>, q.<span className="cb-prop">query</span>, q.<span className="cb-prop">filters</span>, q.<span className="cb-prop">page</span></span>
              <span className="cb-line"><span className="cb-num">3</span>], [q.<span className="cb-prop">query</span>, q.<span className="cb-prop">filters</span>, q.<span className="cb-prop">page</span>]);</span>
              <span className="cb-line"><span className="cb-num">4</span><span className="cb-kw">const</span> {"{ data }"} = <span className="cb-fn">useSWR</span>(key, <span className="cb-fn">fetcher</span>);</span>
            </pre>
            <div className="bubble__foot">
              <button className="btn btn-ghost" style={{height: 28}}><span className="material-symbols-outlined">content_copy</span>Copy</button>
              <button className="btn btn-ghost" style={{height: 28}}><span className="material-symbols-outlined">thumb_up</span></button>
              <button className="btn btn-ghost" style={{height: 28}}><span className="material-symbols-outlined">thumb_down</span></button>
              <span style={{flex: 1}} />
              <span className="muted-mono">218 tok · 0.9s · cached</span>
            </div>
          </div>

          <div className="bubble bubble--you">
            <div className="bubble__head">
              <span className="bubble__avatar">JK</span>
              <span className="bubble__name">You</span>
              <span className="bubble__time mono">14:09</span>
            </div>
            <div className="bubble__body">Show me how the test would change.</div>
          </div>

          <div className="bubble bubble--ai is-streaming">
            <div className="bubble__head">
              <span className="bubble__avatar bubble__avatar--ai"><span className="material-symbols-outlined" style={{fontSize: 14}}>auto_awesome</span></span>
              <span className="bubble__name">claude-haiku-4-5</span>
              <span className="chip ai"><span className="chip-dot" />generating</span>
            </div>
            <div className="bubble__body">
              You'd swap the manual <span className="mono">act()</span> dance for an assertion on the<span className="cl__cursor">▍</span>
            </div>
          </div>

          <div className="composer">
            <input className="input-recess" placeholder="Reply to claude-haiku-4-5…" style={{height: 48}} />
            <button className="btn btn-secondary" style={{height: 48}}><span className="material-symbols-outlined">attach_file</span></button>
            <button className="btn btn-secondary" style={{height: 48}}><span className="material-symbols-outlined">mic</span></button>
            <button className="btn btn-primary" style={{height: 48}}><span className="material-symbols-outlined">send</span>Send</button>
          </div>
        </div>

        {/* Right: model inspector */}
        <aside className="ext-inspector">
          <div className="eyebrow-mini">MODEL</div>
          <div className="model-card">
            <div className="model-card__head">
              <span className="material-symbols-outlined accent-text" style={{fontSize: 22}}>psychology</span>
              <div>
                <div className="model-card__name mono">claude-haiku-4-5</div>
                <div className="model-card__sub">Anthropic · cloud · sandboxed</div>
              </div>
            </div>
            <div className="model-card__bars">
              <div className="bar-row"><span>Context used</span><div className="bar"><div className="bar__fill" style={{width: "23%"}} /></div><span className="mono">23%</span></div>
              <div className="bar-row"><span>Output budget</span><div className="bar"><div className="bar__fill bar__fill--alt" style={{width: "41%"}} /></div><span className="mono">41%</span></div>
            </div>
          </div>

          <div className="eyebrow-mini">PARAMETERS</div>
          <div className="param-stack">
            <div className="param-stack__row"><span>Temperature</span><span className="mono accent-text">0.42</span></div>
            <div className="param-stack__row"><span>Top-p</span><span className="mono">0.95</span></div>
            <div className="param-stack__row"><span>Max tokens</span><span className="mono">1024</span></div>
            <div className="param-stack__row"><span>System prompt</span><span className="mono">override</span></div>
          </div>

          <div className="eyebrow-mini">TOOLS · 4 ENABLED</div>
          <div className="tool-grid">
            {[
              ["search",        "search",      true],
              ["read_file",     "draft",       true],
              ["write_file",    "edit_note",   true],
              ["run_script",    "terminal",    true],
              ["browse",        "public",      false],
              ["image_gen",     "image",       false],
            ].map(([n, g, on]) => (
              <div key={n} className={`tool-pill ${on ? "is-on" : ""}`}>
                <span className="material-symbols-outlined">{g}</span>
                <span className="mono">{n}</span>
                {on && <span className="tool-pill__dot" />}
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════
//  6. RECIPES
// ═════════════════════════════════════════════════════════════════════
function ScreenRecipes() {
  const groups = [
    {
      ext: { name: "vision-lab", id: "nexus.vision-lab", recipes: 6, hue: "secondary", icon: "visibility" },
      items: [
        { t: "Caption · RAG",        c: "Vision",  v: "3.1.2", g: "image",   sum: "Ground a VLM in a vector store of prior captions." },
        { t: "OCR · Triage",         c: "Vision",  v: "1.4.0", g: "scanner", sum: "Extract text → classify → route to one of four queues." },
        { t: "Diff · Two frames",    c: "Vision",  v: "0.9.1", g: "compare", sum: "Pixel + perceptual diff with a written explanation." },
      ],
    },
    {
      ext: { name: "local-llm", id: "nexus.local-llm", recipes: 4, hue: "primary", icon: "chat" },
      items: [
        { t: "Code Reviewer",        c: "LLM",     v: "2.0.0", g: "rate_review",  sum: "Reviews a diff against a curated taste profile." },
        { t: "Title Generator",      c: "LLM",     v: "0.6.4", g: "title",        sum: "Six titles in three voices, ranked by predicted CTR." },
        { t: "Long-form Drafter",    c: "LLM",     v: "1.2.0", g: "article",      sum: "Outline → section drafts → polish — humanly reviewable each stage." },
      ],
    },
    {
      ext: { name: "voice-stack", id: "nexus.voice-stack", recipes: 2, hue: "tertiary", icon: "graphic_eq" },
      items: [
        { t: "Transcribe + Diarize", c: "Audio",   v: "0.4.0", g: "voice_chat",   sum: "Whisper-large with speaker turns and chapter splits." },
      ],
    },
  ];
  const [activeFilter, setActiveFilter] = rUseState("all");
  return (
    <div className="screen recipes">
      <PageHero
        eyebrow="WORKSPACE"
        accent="primary"
        title={<>Recipes <span className="hero__count mono">9</span></>}
        meta={<>One-shot pipelines shipped by extensions. Click to inspect the projection — fork to a deployment from the blueprint.</>}
        actions={<>
          <input className="input-recess" placeholder="Search recipes by name, category, or extension…" style={{width: 320, height: 36}} />
          <button className="btn btn-secondary"><span className="material-symbols-outlined">filter_list</span>Filters</button>
        </>}
      />

      <div className="filter-bar">
        {["all", "LLM", "Vision", "Audio", "RAG"].map(f => (
          <button key={f} className={`pill ${activeFilter === f ? "is-active" : ""}`} onClick={() => setActiveFilter(f)}>
            {f === "all" ? "All categories" : f}
          </button>
        ))}
        <span style={{flex: 1}} />
        <span className="eyebrow-mini">SORT</span>
        <button className="pill"><span>Most used</span><span className="material-symbols-outlined" style={{fontSize: 16}}>expand_more</span></button>
      </div>

      {groups.map((g, gi) => (
        <section key={gi} className="recipe-group">
          <header className="recipe-group__head">
            <ModuleIcon glyph={g.ext.icon} hue={g.ext.hue} />
            <div>
              <div className="recipe-group__title">{g.ext.name}</div>
              <div className="recipe-group__sub mono">{g.ext.id} · {g.ext.recipes} recipes</div>
            </div>
            <span style={{flex: 1}} />
            <button className="btn btn-ghost" style={{height: 32}}>
              <span className="material-symbols-outlined">folder_open</span>Folder
            </button>
          </header>
          <div className="recipe-grid">
            {g.items.map((r, ri) => (
              <button key={ri} className="recipe-card surface-card">
                <div className="recipe-card__top">
                  <ModuleIcon glyph={r.g} hue={g.ext.hue} />
                  <span className="cat-badge">{r.c}</span>
                </div>
                <div className="recipe-card__title">{r.t}</div>
                <div className="recipe-card__sum">{r.sum}</div>
                <div className="recipe-card__foot">
                  <span className="muted-mono">{r.c} · v{r.v}</span>
                  <span className="recipe-card__open">Open <span className="material-symbols-outlined">arrow_forward</span></span>
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

window.ScreenBlueprint = ScreenBlueprint;
window.ScreenDraft = ScreenDraft;
window.ScreenDeployments = ScreenDeployments;
window.ScreenDeploymentDetail = ScreenDeploymentDetail;
window.ScreenDeploymentEmotionTTS = ScreenDeploymentEmotionTTS;
window.ScreenDeploymentLocalChat = ScreenDeploymentLocalChat;
window.ScreenDeploymentLocalRAG = ScreenDeploymentLocalRAG;
window.ScreenExtensionLayout = ScreenExtensionLayout;
window.ScreenRecipes = ScreenRecipes;
