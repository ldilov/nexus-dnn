import { Fragment, useId, useState } from "react";
import useSWR from "swr";
import { toast } from "sonner";
import { Button } from "../../../../components/base/button";
import { StatusChip, type StatusKind } from "../../../../components/base/status_chip";
import { RunLogs } from "./run_logs";
import { type RunsResponse, buildRunsPath, isRunActive, normalizeRuns } from "./runs.data";
import * as s from "./runs.css";

const STATUS_KIND: Record<string, StatusKind> = {
  succeeded: "live",
  completed: "live",
  running: "live",
  queued: "draft",
  failed: "failed",
  cancelled: "idle",
};

async function fetchRuns(path: string): Promise<RunsResponse> {
  const resp = await fetch(path, { headers: { accept: "application/json" } });
  if (!resp.ok) {
    throw new Error(`Failed to load runs (HTTP ${resp.status})`);
  }
  return normalizeRuns(await resp.json());
}

function formatTimestamp(ms: number | null): string {
  if (ms === null) return "—";
  return new Date(ms).toLocaleString();
}

function formatDuration(ms: number | null): string {
  if (ms === null) return "—";
  const total = Math.round(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const sec = total % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${sec}s`;
  return `${sec}s`;
}

export interface RunsViewProps {
  readonly deploymentId: string;
  readonly extensionId: string | null;
}

export function RunsView({ deploymentId, extensionId }: RunsViewProps) {
  const [expandedRunId, setExpandedRunId] = useState<string | null>(null);
  const panelPrefix = useId();
  const swrKey = extensionId ? buildRunsPath(extensionId, deploymentId) : null;
  const { data, error, isLoading, isValidating, mutate } = useSWR<RunsResponse>(swrKey, fetchRuns, {
    refreshInterval: 5000,
  });

  async function handleRefresh() {
    try {
      await mutate();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to refresh runs.");
    }
  }

  if (!extensionId) {
    return (
      <div className={s.note}>
        This deployment isn't bound to an extension — runs are only recorded by extension-driven
        runs.
      </div>
    );
  }
  const runs = data?.runs ?? [];
  const hasLogs = runs.some((run) => run.logsAvailable);

  return (
    <div className={s.runsRoot}>
      <div className={s.logControls}>
        <span className={s.logsNote}>
          {isLoading && !data
            ? "Loading runs…"
            : error && !data
              ? "Runs unavailable"
              : `${runs.length} runs available`}
        </span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          loading={isValidating}
          onClick={handleRefresh}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            refresh
          </span>
          Refresh runs
        </Button>
      </div>
      {error && (
        <div role="alert" className={s.logsNote}>
          <div>{error instanceof Error ? error.message : "Failed to load runs."}</div>
          {data && <div>Showing the last loaded run list. Refresh to retry.</div>}
        </div>
      )}
      {!isLoading && !error && runs.length === 0 && (
        <div className={s.note}>No runs yet — start a run from the Recipe tab.</div>
      )}
      {runs.length > 0 && (
        <div className={s.tableWrap}>
          <table className={s.table}>
            <thead>
              <tr>
                <th className={s.th}>Run</th>
                <th className={s.th}>Status</th>
                <th className={s.th}>Started</th>
                <th className={s.th}>Duration</th>
                <th className={s.th}>Detail</th>
                {hasLogs && <th className={s.th}>Logs</th>}
              </tr>
            </thead>
            <tbody>
              {runs.map((run) => {
                const expanded = run.logsAvailable && expandedRunId === run.id;
                const panelId = `${panelPrefix}-${run.id}`;
                return (
                  <Fragment key={run.id}>
                    <tr className={s.row}>
                      <td className={s.td}>
                        <div className={s.runLabel}>{run.label}</div>
                        <div className={s.runId}>{run.id}</div>
                      </td>
                      <td className={s.td}>
                        <StatusChip
                          kind={
                            STATUS_KIND[run.status] ?? (isRunActive(run.status) ? "live" : "idle")
                          }
                          label={run.status}
                          pulse={isRunActive(run.status) && run.status !== "queued"}
                        />
                      </td>
                      <td className={s.td}>{formatTimestamp(run.startedAt)}</td>
                      <td className={s.td}>{formatDuration(run.durationMs)}</td>
                      <td className={s.tdDetail} title={run.detail ?? undefined}>
                        {run.detail ?? "—"}
                      </td>
                      {hasLogs && (
                        <td className={s.td}>
                          {run.logsAvailable && (
                            <Button
                              type="button"
                              variant="ghost"
                              size="sm"
                              aria-expanded={expanded}
                              aria-controls={expanded ? panelId : undefined}
                              aria-label={`${expanded ? "Hide" : "Show"} logs for ${run.label}`}
                              onClick={() =>
                                setExpandedRunId((current) => (current === run.id ? null : run.id))
                              }
                            >
                              <span className="material-symbols-outlined" aria-hidden="true">
                                {expanded ? "expand_less" : "terminal"}
                              </span>
                              Logs
                            </Button>
                          )}
                        </td>
                      )}
                    </tr>
                    {expanded && swrKey && (
                      <tr>
                        <td colSpan={6} className={s.logsCell}>
                          <RunLogs
                            key={`${swrKey}-${run.id}`}
                            runsPath={swrKey}
                            runId={run.id}
                            status={run.status}
                            panelId={panelId}
                          />
                        </td>
                      </tr>
                    )}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
