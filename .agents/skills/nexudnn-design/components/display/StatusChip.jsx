/* NexuDNN StatusChip — pill chip with status dot. Status colors live
   HERE (and on dots) only — never on card edges or backgrounds. */
export function StatusChip({ kind = "idle", pulse = false, children }) {
  if (kind === "ai") return <span className="chip ai">{children}</span>;
  return (
    <span className={`chip ${kind}`}>
      <span className={`chip-dot${pulse ? " pulse" : ""}`}></span>
      {children}
    </span>
  );
}
