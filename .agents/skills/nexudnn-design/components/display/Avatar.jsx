/* NexuDNN Avatar — gradient monogram square. */
export function Avatar({ initials = "·", size = "md", title }) {
  return <span className={`avatar${size === "sm" ? " avatar--sm" : ""}`} title={title}>{initials}</span>;
}
