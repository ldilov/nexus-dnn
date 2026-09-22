/* NexuDNN DeploymentCard — saved working state of a module. */
export function DeploymentCard({ title, slug, from = "modules", runs = 0, updated, module, moduleMonogram }) {
  return (
    <article className="deploy-card">
      <div className="deploy-card__head">
        <span className="deploy-card__title">{title}</span>
        <span className="chip idle"><span className="chip-dot"></span>saved</span>
      </div>
      <span className="deploy-card__slug">{slug}</span>
      <div className="deploy-card__meta">
        <span>FROM <b>{from}</b></span>
        <span>RUNS <b>{runs}</b></span>
        {updated && <span>UPDATED <b>{updated}</b></span>}
      </div>
      {module && (
        <div className="deploy-card__from">
          <span className="module-chip">
            <span className="module-icon module-icon--mono">{moduleMonogram || module.slice(0, 1)}</span>
            {module}
          </span>
        </div>
      )}
    </article>
  );
}
