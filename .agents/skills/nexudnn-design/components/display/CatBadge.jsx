/* NexuDNN CatBadge — rounded category/recipe badge. */
export function CatBadge({ variant, children }) {
  const cls = variant ? ` cat-badge--${variant}` : "";
  return <span className={`cat-badge${cls}`}>{children}</span>;
}
