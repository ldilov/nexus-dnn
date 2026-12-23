import { StatusPill } from "../../../components/status_pill";
import * as css from "../recipe.css";
import * as panel from "./run_panel.css";
import type { ItemState, StatusCounts } from "./run_panel_items";

function formatEta(ms: number): string {
  const s = Math.max(1, Math.round(ms / 1000));
  return `~${s}s`;
}

function itemTone(status: ItemState["status"]): "success" | "accent" | "danger" | "neutral" {
  switch (status) {
    case "done":
      return "success";
    case "generating":
      return "accent";
    case "failed":
      return "danger";
    default:
      return "neutral";
  }
}

function itemLabel(status: ItemState["status"]): string {
  switch (status) {
    case "done":
      return "Ready";
    case "generating":
      return "Generating";
    case "failed":
      return "Failed";
    case "cancelled":
      return "Cancelled";
    default:
      return "Queued";
  }
}

interface ItemProgressGridProps {
  items: readonly ItemState[];
  counts: StatusCounts;
}

function headSummary(counts: StatusCounts): string {
  if (counts.generating > 0) return `${counts.generating} generating`;
  const parts: string[] = [`${counts.done} done`];
  if (counts.failed > 0) parts.push(`${counts.failed} failed`);
  if (counts.cancelled > 0) parts.push(`${counts.cancelled} cancelled`);
  return parts.join(" · ");
}

export function ItemProgressGrid({ items, counts }: ItemProgressGridProps): JSX.Element {
  return (
    <div className={panel.progressGrid} role="list" aria-label="Per-segment generation progress">
      <div className={panel.progressGridHead}>
        <span className={panel.progressGridTitle}>Segments</span>
        <span className={panel.inFlightBadge} data-tone={counts.generating > 0 ? "live" : "idle"}>
          <span className={panel.inFlightDot} aria-hidden="true" />
          {headSummary(counts)}
        </span>
      </div>
      {items.map((it) => (
        <div
          key={it.jobId}
          className={panel.progressGridRow}
          role="listitem"
          data-status={it.status}
          aria-label={`${it.label} — ${itemLabel(it.status)}`}
        >
          <span className={panel.gridLabel}>{it.label}</span>
          <span className={panel.gridStatus}>
            <StatusPill tone={itemTone(it.status)} pulse={it.status === "generating"}>
              {itemLabel(it.status)}
            </StatusPill>
          </span>
          <span className={panel.gridMeta}>
            {it.status === "generating" && (
              <span className={panel.spinner} aria-hidden="true" />
            )}
            {it.status === "done" && typeof it.durationMs === "number" ? (
              <span className={panel.gridDuration}>{(it.durationMs / 1000).toFixed(1)}s</span>
            ) : it.status === "queued" && typeof it.etaMs === "number" ? (
              <span className={panel.etaChip}>
                {it.queuePosition && it.queueTotal ? `#${it.queuePosition} · ` : ""}
                {formatEta(it.etaMs)}
              </span>
            ) : it.status === "generating" ? (
              <span className={panel.etaChip}>working…</span>
            ) : null}
          </span>
          <span className={panel.gridFailure}>
            {it.status === "failed" ? it.failureCategory ?? "error" : ""}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Per-line table for a single run; rows follow the server's segment order. */
export function SegmentTable({ items }: { items: readonly ItemState[] }): JSX.Element {
  return (
    <table className={css.progressTable}>
      <thead>
        <tr>
          <th className={css.progressCell}>#</th>
          <th className={css.progressCell}>Status</th>
          <th className={css.progressCell}>Duration</th>
          <th className={css.progressCell}>Failure</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <tr key={item.jobId} className={css.progressRow}>
            <td className={css.progressCell}>{(index + 1).toString().padStart(3, "0")}</td>
            <td className={css.progressCell}>
              <StatusPill tone={itemTone(item.status)}>{SEGMENT_STATUS_LABEL[item.status]}</StatusPill>
            </td>
            <td className={css.progressCell}>
              {item.durationMs ? `${item.durationMs} ms` : "—"}
            </td>
            <td className={css.progressCell}>{item.failureCategory ?? ""}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const SEGMENT_STATUS_LABEL: Record<ItemState["status"], string> = {
  queued: "queued",
  generating: "running",
  done: "completed",
  failed: "failed",
  cancelled: "cancelled",
};
