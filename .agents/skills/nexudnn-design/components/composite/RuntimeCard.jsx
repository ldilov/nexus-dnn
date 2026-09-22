/* NexuDNN RuntimeCard — inference backend card (Backends screen). */
export function RuntimeCard({ name, ready = false, unavailable = false, build, desc, note, actions }) {
  return (
    <article className="runtime-card">
      <div className="runtime-card__head">
        <span className="runtime-card__name">{name}</span>
        {ready && <span className="ready-tag">Ready</span>}
        {unavailable && <span className="cap-chip cap-chip--ghost">Unavailable in this build</span>}
      </div>
      {build && (
        <div className="runtime-card__build">
          {build.map((b, i) => (
            <React.Fragment key={b}>
              {i > 0 && <span className="meta-sep">·</span>}
              <span>{b}</span>
            </React.Fragment>
          ))}
        </div>
      )}
      {desc && <p className="runtime-card__desc" style={{ margin: 0 }}>{desc}</p>}
      {actions && <div className="runtime-card__actions">{actions}</div>}
      {note && <div className="runtime-card__note">{note}</div>}
    </article>
  );
}
