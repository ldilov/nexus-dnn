/* NexuDNN Section — numbered section scaffold. */
export function Section({ num, title, right, children, dense = false }) {
  return (
    <div className={`section${dense ? " section--dense" : ""}`}>
      <div className="section__head">
        {num && <span className="section__num mono">{num}</span>}
        <h2 className="section__title">{title}</h2>
        {right && <span className="section__right">{right}</span>}
      </div>
      <div className="section__body">{children}</div>
    </div>
  );
}
