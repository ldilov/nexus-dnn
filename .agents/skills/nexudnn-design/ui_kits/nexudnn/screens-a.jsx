/* ═══ UI kit screens A — Home · Modules · Deployments ═════════════ */

/* ─── Home ────────────────────────────────────────────────────────── */
const HOME_GROUPS = [
  {
    name: "Local LLM Chat & RAG", version: "v0.2.0", items: [
      { icon: "forum", badge: "LLM", title: "Local Chat", desc: "Chat with a local LLM model", foot: "LLM · v0.1.0" },
      { icon: "forum", badge: "LLM", title: "Local RAG Chat", desc: "Chat with retrieval from local document corpora", foot: "LLM · v0.1.0" },
    ],
  },
  {
    name: "EmotionTTS", version: "v0.2.0", items: [
      { icon: "graphic_eq", badge: "AUDIO", title: "Dialogue Batch", desc: "Batch-render expressive dialogue takes from a script", foot: "TTS · v0.2.0" },
    ],
  },
];

function ScreenHome({ go }) {
  return (
    <div className="screen">
      <div className="hero">
        <span className="eyebrow mono">Nexus DNN · Local-first AI runtime</span>
        <div className="hero__row">
          <h1 className="hero__title">Welcome back</h1>
        </div>
        <div className="hero__meta">
          <span className="chip idle"><span className="chip-dot"></span>Local-only</span>
          Launch a recipe to start working, inspect a workflow graph, or manage the extensions that power your local AI stack.
        </div>
      </div>

      <div className="stat-row">
        <div className="stat"><span className="stat__k">Recipes</span><span className="stat__v mono">5</span><span className="stat__hint">available to run</span></div>
        <div className="stat"><span className="stat__k">Workflows</span><span className="stat__v mono">4</span><span className="stat__hint">compiled graphs</span></div>
        <div className="stat"><span className="stat__k">Extensions</span><span className="stat__v mono">5</span><span className="stat__hint">5 active</span></div>
        <div className="stat"><span className="stat__k">Runs</span><span className="stat__v mono">—</span><span className="stat__hint">last 24h</span></div>
      </div>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">01</span>
          <h2 className="section__title">Featured recipes</h2>
          <span className="section__right"><a className="accent-text" style={{ fontSize: "13px", cursor: "pointer" }}>View all →</a></span>
        </div>
        <div className="home-controls">
          <div className="search-field">
            <span className="material-symbols-outlined">search</span>
            <input className="input-recess" placeholder="Search recipes by name, category, or extension…" />
          </div>
          <select className="input-recess"><option>All extensions</option><option>Local LLM Chat &amp; RAG</option><option>EmotionTTS</option></select>
        </div>

        {HOME_GROUPS.map((g) => (
          <div className="section" key={g.name} style={{ gap: "var(--d-3)" }}>
            <div className="recipe-group-head">
              <span className="recipe-group-head__title">{g.name}</span>
              <span className="recipe-group-head__meta">{g.version} · {g.items.length} item{g.items.length > 1 ? "s" : ""}</span>
              <button type="button" className="btn btn-secondary btn--sm"><span className="material-symbols-outlined">folder_open</span>Folder</button>
            </div>
            <div className="recipe-open-grid">
              {g.items.map((r) => (
                <article className="recipe-open-card" key={r.title} onClick={() => go("deployments")}>
                  <div className="recipe-open-card__top">
                    <span className="module-icon module-icon--secondary"><span className="material-symbols-outlined">{r.icon}</span></span>
                    <span className="cap-chip">{r.badge}</span>
                  </div>
                  <span className="recipe-open-card__title">{r.title}</span>
                  <span className="recipe-open-card__desc">{r.desc}</span>
                  <div className="recipe-open-card__foot">
                    <span>{r.foot}</span>
                    <span className="recipe-open-card__open">Open<span className="material-symbols-outlined">arrow_forward</span></span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Modules ─────────────────────────────────────────────────────── */
const MODULES = [
  { monogram: "E", name: "EmotionTTS", version: "0.2.0", id: "nexus.audio.emotiontts", deployments: 0 },
  { monogram: "LV", name: "LTX 2.3 Video Generator", version: "0.1.0", id: "nexus.video.ltx23", deployments: 0 },
  { monogram: "LL", name: "Local LLM Chat & RAG", version: "0.2.0", id: "nexus.local-llm", deployments: 0, blueprints: 2 },
  { monogram: "SP", name: "SVI 2.0 Pro Video Generator", version: "0.1.0", id: "nexus.video.svi2-pro", deployments: 0 },
];

function ScreenModules({ go }) {
  const [tab, setTab] = React.useState("all");
  return (
    <div className="screen">
      <div className="hero">
        <span className="eyebrow mono">Authoring surface · Module catalog</span>
        <div className="hero__row">
          <h1 className="hero__title">Modules</h1>
          <div className="hero__actions">
            <button type="button" className="btn btn-secondary"><span className="material-symbols-outlined">add</span>Install Extension</button>
          </div>
        </div>
        <div className="hero__meta">One card per extension or user-authored flow. Open detail, inspect blueprints, or deploy a live instance.</div>
      </div>

      <div className="deploy-filters">
        <div className="search-field" style={{ width: "280px" }}>
          <span className="material-symbols-outlined">search</span>
          <input className="input-recess" placeholder="Search modules, tags, extensions…" />
        </div>
        <div className="seg">
          {[["all", "All"], ["ext", "Extensions"], ["user", "User"]].map(([id, label]) => (
            <button type="button" key={id} className={`seg__btn${tab === id ? " is-active" : ""}`} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">01</span>
          <h2 className="section__title">Extension modules (4)</h2>
        </div>
        <div className="card-grid card-grid--4">
          {MODULES.map((m) => (
            <article className="module-card" key={m.id}>
              <div className="module-card__head">
                <span className="module-icon module-icon--mono">{m.monogram}</span>
                <div className="module-card__text">
                  <span className="module-card__name">{m.name}</span>
                  <span className="module-card__id">{m.version} · {m.id}</span>
                </div>
              </div>
              <div className="module-card__meta">
                <span className="material-symbols-outlined">rocket_launch</span><span>{m.deployments}</span>
                {m.blueprints && (
                  <React.Fragment>
                    <span className="material-symbols-outlined">menu_book</span><span>{m.blueprints} blueprints</span>
                  </React.Fragment>
                )}
              </div>
              <div className="module-card__actions">
                <button type="button" className="btn btn-secondary btn--md" onClick={() => go("blueprint")}>View Blueprint</button>
                <button type="button" className="btn btn-primary btn--md" onClick={() => go("deployments")}>Deploy Instance</button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">02</span>
          <h2 className="section__title">User modules (0)</h2>
        </div>
        <div className="card-grid card-grid--4">
          <article className="module-card module-card--blank">
            <div className="module-card__head">
              <span className="module-icon module-icon--mono"><span className="material-symbols-outlined" style={{ fontSize: "18px" }}>add_box</span></span>
              <div className="module-card__text">
                <span className="module-card__name">Blank Module</span>
                <span className="module-card__id">Start from an empty workflow</span>
              </div>
            </div>
            <div className="module-card__actions">
              <button type="button" className="btn btn-primary btn--md" style={{ flex: 1 }}>Start Building</button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}

/* ─── Deployments ─────────────────────────────────────────────────── */
const DEPLOYMENTS = [
  { title: "LTX 2.3 — Image to Long Video", slug: "ltx-2-3---image-to-long-video-427b3d5433e74de08acc02efa368d209", updated: "5/15/2026, 5:53:41 PM", module: "LTX 2.3 Video Generator", mono: "LV" },
  { title: "Local Chat", slug: "local-chat-683179968513448c92ffb10096974235", updated: "5/6/2026, 10:39:24 PM", module: "Local LLM Chat & RAG", mono: "LL" },
  { title: "EmotionTTS — Dialogue Batch", slug: "emotiontts---dialogue-batch-00f29378442842bab242eb66d07aed2a", updated: "4/27/2026, 6:10:16 PM", module: "EmotionTTS", mono: "E" },
  { title: "Local Chat", slug: "local-chat-0a215f328c8749a982fb7f082f826573", updated: "4/16/2026, 11:17:11 PM", module: "Local LLM Chat & RAG", mono: "LL" },
  { title: "Local Chat", slug: "local-chat-f808b39b69184bc8904a5f1f1e888b8e", updated: "4/16/2026, 11:13:15 PM", module: "Local LLM Chat & RAG", mono: "LL" },
];

function ScreenDeployments() {
  const [userOnly, setUserOnly] = React.useState(false);
  return (
    <div className="screen">
      <div className="hero">
        <span className="eyebrow mono">Operator surface · Saved working states</span>
        <div className="hero__row">
          <h1 className="hero__title">Deployments</h1>
        </div>
        <div className="hero__meta">Saved working states of modules — name, restore, and re-run them without touching the source.</div>
      </div>

      <div className="stat-row stat-row--3">
        <div className="stat"><span className="stat__k">Total</span><span className="stat__v mono">5</span></div>
        <div className="stat"><span className="stat__k">User modules</span><span className="stat__v mono">0</span></div>
        <div className="stat"><span className="stat__k">Runs total</span><span className="stat__v mono">—</span></div>
      </div>

      <div className="deploy-filters">
        <label className="switch">
          <input type="checkbox" checked={userOnly} onChange={(e) => setUserOnly(e.target.checked)} />
          <span className="switch__track"></span>
          <span className="switch__label">User modules only</span>
        </label>
        <select className="input-recess" style={{ width: "220px" }}>
          <option>All modules</option><option>Local LLM Chat &amp; RAG</option><option>EmotionTTS</option><option>LTX 2.3 Video Generator</option>
        </select>
      </div>

      <div className="section">
        <div className="section__head">
          <span className="section__num mono">01</span>
          <h2 className="section__title">All deployments</h2>
        </div>
        {userOnly ? (
          <div className="surface-card">
            <div className="empty-state">
              <span className="empty-state__zero">0</span>
              <span className="empty-state__copy">No deployments from user modules yet. Build a module, then deploy it.</span>
              <button type="button" className="btn btn-primary btn--md">Start Building</button>
            </div>
          </div>
        ) : (
          <div className="deploy-grid">
            {DEPLOYMENTS.map((d) => (
              <article className="deploy-card" key={d.slug}>
                <div className="deploy-card__head">
                  <span className="deploy-card__title">{d.title}</span>
                  <span className="chip idle"><span className="chip-dot"></span>saved</span>
                </div>
                <span className="deploy-card__slug">{d.slug}</span>
                <div className="deploy-card__meta">
                  <span>FROM <b>modules</b></span><span>RUNS <b>0</b></span><span>UPDATED <b>{d.updated}</b></span>
                </div>
                <div className="deploy-card__from">
                  <span className="module-chip"><span className="module-icon module-icon--mono">{d.mono}</span>{d.module}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { ScreenHome, ScreenModules, ScreenDeployments });
