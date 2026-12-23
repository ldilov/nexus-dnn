import { useEffect, useMemo, useState } from "react";
import { Button } from "../../../../components/base/button";
import { Input } from "../../../../components/base/input";
import { isRunActive } from "./runs.data";
import { type LogsResponse, formatLogText, normalizeLogs } from "./run_logs.data";
import * as s from "./runs.css";

interface RunLogsProps {
  readonly runsPath: string;
  readonly runId: string;
  readonly status: string;
  readonly panelId: string;
}

export function RunLogs({ runsPath, runId, status, panelId }: RunLogsProps) {
  const [data, setData] = useState<LogsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [warningsOnly, setWarningsOnly] = useState(false);
  const [copying, setCopying] = useState(false);
  const [actionResult, setActionResult] = useState<{
    readonly failed: boolean;
    readonly message: string;
  } | null>(null);
  const active = isRunActive(status);
  const query = search.trim().toLowerCase();
  const visibleEntries = useMemo(
    () =>
      (data?.entries ?? []).filter(
        (entry) =>
          (!warningsOnly ||
            ["warn", "warning", "error", "critical", "fatal"].includes(
              entry.level.toLowerCase(),
            )) &&
          `${entry.level} ${entry.message}`.toLowerCase().includes(query),
      ),
    [data, warningsOnly, query],
  );

  async function handleCopy() {
    setCopying(true);
    setActionResult(null);
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard is unavailable.");
      await navigator.clipboard.writeText(formatLogText(visibleEntries));
      setActionResult({
        failed: false,
        message: `Copied ${visibleEntries.length} visible log entries.`,
      });
    } catch {
      setActionResult({
        failed: true,
        message: "Could not copy logs. Try downloading the visible logs instead.",
      });
    } finally {
      setCopying(false);
    }
  }

  function handleDownload() {
    setActionResult(null);
    let url: string | undefined;
    const link = document.createElement("a");
    try {
      url = URL.createObjectURL(
        new Blob([formatLogText(visibleEntries)], { type: "text/plain;charset=utf-8" }),
      );
      link.href = url;
      link.download = `${runId.replace(/[^a-z0-9_.-]/gi, "_")}-visible-logs.txt`;
      document.body.append(link);
      link.click();
      setActionResult({
        failed: false,
        message: `Download started for ${visibleEntries.length} visible log entries.`,
      });
    } catch {
      setActionResult({
        failed: true,
        message: "Could not download logs. Try copying the visible logs instead.",
      });
    } finally {
      link.remove();
      if (url) {
        const downloadUrl = url;
        setTimeout(() => URL.revokeObjectURL(downloadUrl), 0);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const path = `${runsPath}/${encodeURIComponent(runId)}/logs?limit=300`;
    setError(null);

    async function refresh() {
      setRefreshing(true);
      try {
        const response = await fetch(path, {
          headers: { accept: "application/json" },
          signal: controller.signal,
          cache: attempt > 0 ? "reload" : "default",
        });
        if (!response.ok) throw new Error(`Failed to load logs (HTTP ${response.status})`);
        const body = normalizeLogs(await response.json());
        if (controller.signal.aborted) return;
        setData(body);
        setError(null);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err instanceof Error ? err.message : "Failed to load logs.");
      } finally {
        if (!controller.signal.aborted) setRefreshing(false);
        if (active && !controller.signal.aborted) timer = setTimeout(refresh, 2000);
      }
    }

    void refresh();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [runsPath, runId, active, attempt]);

  return (
    <section id={panelId} className={s.logsPanel} aria-label={`Logs for ${runId}`}>
      <div className={s.logsHeader}>
        <span className={s.logsTitle}>Run logs</span>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          loading={refreshing}
          onClick={() => setAttempt((value) => value + 1)}
        >
          Refresh logs
        </Button>
      </div>
      {error && (
        <div role="alert" className={s.logsNote}>
          {error}
          {data && <div>Showing the last loaded log snapshot. Refresh to retry.</div>}
        </div>
      )}
      {!data && !error && <output className={s.logsNote}>Loading logs…</output>}
      {data?.historical && (
        <div className={s.logsNote}>
          Historical diagnostics are unavailable. These entries show saved run state only.
        </div>
      )}
      {data?.truncated && (
        <div className={s.logsNote}>
          Showing the latest {data.entries.length} log entries. Earlier entries are omitted.
        </div>
      )}
      {data && (
        <>
          <div className={s.logControls}>
            <Input
              type="search"
              className={s.logSearch}
              aria-label="Search run logs"
              placeholder="Search log messages…"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setActionResult(null);
              }}
            />
            <fieldset className={s.logLevelFilter} aria-label="Log level filter">
              <Button
                type="button"
                size="sm"
                variant="ghost"
                aria-pressed={!warningsOnly}
                className={s.logFilterButton}
                onClick={() => {
                  setWarningsOnly(false);
                  setActionResult(null);
                }}
              >
                All levels
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                aria-pressed={warningsOnly}
                className={s.logFilterButton}
                onClick={() => {
                  setWarningsOnly(true);
                  setActionResult(null);
                }}
              >
                Warnings &amp; errors
              </Button>
            </fieldset>
            {(search || warningsOnly) && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSearch("");
                  setWarningsOnly(false);
                  setActionResult(null);
                }}
              >
                Clear log filters
              </Button>
            )}
          </div>
          <div className={s.logControls}>
            <span className={s.logsNote}>
              {visibleEntries.length} of {data.entries.length} log entries shown. Copy and download
              include only the visible entries.
            </span>
            <div className={s.logActions}>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                disabled={visibleEntries.length === 0}
                loading={copying}
                onClick={handleCopy}
              >
                Copy visible logs
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                disabled={visibleEntries.length === 0}
                onClick={handleDownload}
              >
                Download visible logs
              </Button>
            </div>
          </div>
          {actionResult &&
            (actionResult.failed ? (
              <div role="alert" className={s.logsNote}>
                {actionResult.message}
              </div>
            ) : (
              <output className={s.logsNote}>{actionResult.message}</output>
            ))}
        </>
      )}
      {data?.entries.length === 0 && <div className={s.logsNote}>No log entries yet.</div>}
      {data && data.entries.length > 0 && visibleEntries.length === 0 && (
        <div className={s.logsNote}>No log entries match these filters.</div>
      )}
      {visibleEntries.length > 0 && (
        <ol className={s.logEntries} aria-label="Log entries">
          {visibleEntries.map((entry, index) => (
            <li key={`${entry.timestamp}-${index}`} className={s.logEntry}>
              <time className={s.logTime} dateTime={new Date(entry.timestamp).toISOString()}>
                {new Date(entry.timestamp).toLocaleTimeString()}
              </time>
              <span className={s.logLevel}>{entry.level}</span>
              <span className={s.logMessage}>{entry.message}</span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
