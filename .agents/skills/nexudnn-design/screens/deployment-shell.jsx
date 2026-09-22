/* eslint-disable no-undef */
/* Deployment shell — back-link, title block, underlined tabs, body slot.
   Each Deployment is a top-level screen that wraps a recipe UI in the
   "Recipe" tab and exposes Workflow Graph / Stages / Runs / Artifacts /
   Settings / Logs as sibling views. */

const { useState: dUseState } = React;

// ─── Tabs definition ─────────────────────────────────────────────────
const DEPLOYMENT_TABS = [
  { id: "recipe",    label: "Recipe" },
  { id: "graph",     label: "Workflow Graph" },
  { id: "stages",    label: "Stages" },
  { id: "runs",      label: "Runs & Traces" },
  { id: "artifacts", label: "Artifacts" },
  { id: "settings",  label: "Settings" },
  { id: "logs",      label: "Logs" },
];

// ─── Header — back-link + title row ──────────────────────────────────
function DeploymentHeader({ moduleName, name, recipeId, status = "live" }) {
  const statusChip = status === "live"
    ? <span className="chip live"><span className="chip-dot pulse" />live</span>
    : status === "warm"
      ? <span className="chip"><span className="chip-dot" />warm</span>
      : <span className="chip"><span className="chip-dot" />idle</span>;

  return (
    <header className="dep-header">
      <button className="back-link" type="button">
        <span className="material-symbols-outlined">arrow_back</span>
        Back to deployments
      </button>

      <div className="dep-header__row">
        <div className="dep-header__title-block">
          <h1 className="dep-header__title">
            <span className="dep-header__module">{moduleName}</span>
            <span className="dep-header__sep">—</span>
            <span className="dep-header__name">{name}</span>
          </h1>
          <div className="dep-header__meta">
            {statusChip}
            <span className="meta-sep">·</span>
            <span>recipe <span className="mono accent-text">{recipeId}</span></span>
          </div>
        </div>

        <div className="dep-header__actions">
          <button className="btn btn-secondary" type="button">
            <span className="material-symbols-outlined">history</span>History
          </button>
          <button className="btn btn-secondary" type="button">
            <span className="material-symbols-outlined">verified</span>Validate
          </button>
          <button className="btn btn-primary" type="button">
            <span className="material-symbols-outlined">play_arrow</span>Run
          </button>
        </div>
      </div>
    </header>
  );
}

// ─── Underlined tab strip ────────────────────────────────────────────
function DeploymentTabBar({ value, onChange }) {
  return (
    <div className="dep-tabs" role="tablist">
      {DEPLOYMENT_TABS.map(t => (
        <button
          key={t.id}
          type="button"
          role="tab"
          aria-selected={value === t.id}
          className={`dep-tabs__btn ${value === t.id ? "is-active" : ""}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ─── Stub bodies for non-Recipe tabs ─────────────────────────────────
function StubBody({ icon, title, body, hint }) {
  return (
    <div className="dep-stub">
      <span className="material-symbols-outlined dep-stub__glyph">{icon}</span>
      <div className="dep-stub__title">{title}</div>
      <div className="dep-stub__body">{body}</div>
      {hint && <div className="dep-stub__hint mono">{hint}</div>}
    </div>
  );
}

// ─── Main shell ──────────────────────────────────────────────────────
function DeploymentShell({
  moduleName, name, recipeId, status,
  recipe,           // node — the recipe UI
  graph, stages, runs, artifacts, settings, logs, // optional override slots
  initialTab = "recipe",
}) {
  const [tab, setTab] = dUseState(initialTab);

  const stubs = {
    graph:     <StubBody icon="account_tree"   title="Workflow Graph" body="Interactive DAG view — draggable nodes, zoom, mini-map." hint="phase 3 · stub" />,
    stages:    <StubBody icon="timeline"        title="Stages"          body="Pipeline checkpoints with per-stage durations and cache hits." hint="phase 3 · stub" />,
    runs:      <StubBody icon="timer"           title="Runs & Traces"   body="Per-run trace tree, span breakdown, and span-level logs." hint="phase 3 · stub" />,
    artifacts: <StubBody icon="inventory_2"     title="Artifacts"       body="Output artifacts produced by this deployment, browsable and downloadable." hint="phase 3 · stub" />,
    settings:  <StubBody icon="tune"            title="Settings"        body="Deployment-level configuration — restore policy, env vars, secrets, recipe overrides." hint="stub" />,
    logs:      <StubBody icon="terminal"        title="Logs"            body="Streaming stdout / stderr from the deployment runtime." hint="stub" />,
  };

  const bodyByTab = {
    recipe:    recipe,
    graph:     graph     ?? stubs.graph,
    stages:    stages    ?? stubs.stages,
    runs:      runs      ?? stubs.runs,
    artifacts: artifacts ?? stubs.artifacts,
    settings:  settings  ?? stubs.settings,
    logs:      logs      ?? stubs.logs,
  };

  return (
    <div className="screen dep-screen">
      <DeploymentHeader moduleName={moduleName} name={name} recipeId={recipeId} status={status} />
      <DeploymentTabBar value={tab} onChange={setTab} />
      <div className="dep-body">
        {bodyByTab[tab]}
      </div>
    </div>
  );
}

window.DeploymentShell = DeploymentShell;
