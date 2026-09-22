/* NexuDNN DepStatus — mono uppercase install-state label with dot. */
export function DepStatus({ kind = "pending" }) {
  const META = {
    pending: { cls: "", label: "Pending" },
    running: { cls: " dep-status--running", label: "Installing" },
    ok: { cls: " dep-status--ok", label: "Installed" },
    failed: { cls: " dep-status--failed", label: "Failed" },
    paused: { cls: " dep-status--paused", label: "Paused" },
  };
  const m = META[kind] || META.pending;
  return (
    <span className={`dep-status${m.cls}`}>
      <span className="dep-status__dot"></span>
      {m.label}
    </span>
  );
}
