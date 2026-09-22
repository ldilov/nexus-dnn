/* NexuDNN PageHero — eyebrow + oversized title + meta + actions. */
export function PageHero({ eyebrow, title, accent, count, description, actions, meta }) {
  return (
    <div className="hero">
      {eyebrow && <span className="eyebrow" style={{ fontFamily: "var(--font-mono)" }}>{eyebrow}</span>}
      <div className="hero__row">
        <h1 className="hero__title">
          {title}
          {accent && <span className="hero__accent"> {accent}</span>}
          {count !== undefined && <span className="hero__count mono">· {count}</span>}
        </h1>
        {actions && <div className="hero__actions">{actions}</div>}
      </div>
      {description && <div className="hero__meta">{description}</div>}
      {meta && <div className="hero__meta">{meta}</div>}
    </div>
  );
}
