/* NexuDNN CapabilityChip — mono micro-caps tag for capability strings
   (FILESYSTEM.READ), formats (PYTORCH_BIN), stage tags. */
export function CapabilityChip({ variant, children }) {
  const cls = variant === "accent" ? " cap-chip--accent" : variant === "ghost" ? " cap-chip--ghost" : "";
  return <span className={`cap-chip${cls}`}>{children}</span>;
}
