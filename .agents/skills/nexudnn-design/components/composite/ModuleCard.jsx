/* NexuDNN ModuleCard — catalog card: identity tile, mono id, blueprint
   count, View Blueprint / Deploy Instance actions. */
export function ModuleCard({
  name,
  id,
  version,
  icon = "graph_3",
  monogram,
  deployments = 0,
  blueprints,
  onView,
  onDeploy,
}) {
  return (
    <article className="module-card">
      <div className="module-card__head">
        <span className={`module-icon${monogram ? " module-icon--mono" : ""}`}>
          {monogram || <span className="material-symbols-outlined">{icon}</span>}
        </span>
        <div className="module-card__text">
          <span className="module-card__name">{name}</span>
          <span className="module-card__id">{version} · {id}</span>
        </div>
      </div>
      <div className="module-card__meta">
        <span className="material-symbols-outlined">rocket_launch</span>
        <span>{deployments}</span>
        {blueprints !== undefined && (
          <React.Fragment>
            <span className="material-symbols-outlined">menu_book</span>
            <span>{blueprints} blueprints</span>
          </React.Fragment>
        )}
      </div>
      <div className="module-card__actions">
        <button type="button" className="btn btn-secondary btn--md" onClick={onView}>View Blueprint</button>
        <button type="button" className="btn btn-primary btn--md" onClick={onDeploy}>Deploy Instance</button>
      </div>
    </article>
  );
}
