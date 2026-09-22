/* NexuDNN EmptyState — oversized mono zero + one line + one CTA. No illustrations. */
export function EmptyState({ figure = "0", copy, cta }) {
  return (
    <div className="empty-state">
      <span className="empty-state__zero">{figure}</span>
      <span className="empty-state__copy">{copy}</span>
      {cta}
    </div>
  );
}
