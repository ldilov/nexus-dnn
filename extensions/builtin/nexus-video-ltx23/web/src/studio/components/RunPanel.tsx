import { type ReactElement, useEffect, useState } from "react";
import type { RenderRun } from "../../api";
import * as s from "../studio.css";
import { formatElapsed } from "./format";
import { Banner, Icon } from "./primitives";
import * as css from "./run.css";
import {
  currentSegment,
  fallbackNotice,
  isTerminal,
  readFallbacks,
  readStep,
  remainingMs,
  segmentElapsedMs,
  segmentTone,
} from "./run_model";
import { RunReel } from "./RunReel";
import { RunResult } from "./RunResult";
import type { StudioRun } from "./useStudioRun";

interface RunPanelProps {
  studioRun: StudioRun;
  plannedSegments: number;
  estimatedSegmentMs: number;
}

function useNow(active: boolean): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [active]);
  return now;
}

export function RunPanel({ studioRun, plannedSegments, estimatedSegmentMs }: RunPanelProps): ReactElement {
  const { run, runId, error } = studioRun;
  return (
    <aside className={css.panel} aria-label="Render monitor">
      <div className={css.panelHead}>
        <span className={s.eyebrow}>render monitor</span>
        {runId ? <span className={`${s.mono} ${css.runId}`}>{runId}</span> : null}
      </div>
      {run ? (
        <ActiveRun run={run} studioRun={studioRun} estimatedSegmentMs={estimatedSegmentMs} />
      ) : (
        <IdleRun plannedSegments={plannedSegments} loading={runId !== null && error === null} />
      )}
      {error ? <Banner tone="error">{error}</Banner> : null}
      {runId && !run && error ? (
        <button type="button" className={s.button.ghost} onClick={studioRun.dismiss}>
          Clear
        </button>
      ) : null}
    </aside>
  );
}

function IdleRun({ plannedSegments, loading }: { plannedSegments: number; loading: boolean }): ReactElement {
  return (
    <div className={css.idle}>
      <div className={css.idleReel} aria-hidden="true">
        {Array.from({ length: plannedSegments }, (_, i) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: static decorative cells
          <span key={i} className={css.idleCell} />
        ))}
      </div>
      <p className={css.idleTitle}>{loading ? "Reconnecting to the last render…" : "Nothing rendering"}</p>
      <p className={s.hint}>
        {loading
          ? "Fetching its status from the host."
          : `The next run renders ${plannedSegments} segment${plannedSegments === 1 ? "" : "s"}, each seeded from the previous segment's last frame.`}
      </p>
    </div>
  );
}

interface ActiveRunProps {
  run: RenderRun;
  studioRun: StudioRun;
  estimatedSegmentMs: number;
}

function ActiveRun({ run, studioRun, estimatedSegmentMs }: ActiveRunProps): ReactElement {
  const terminal = isTerminal(run.status);
  const now = useNow(!terminal);
  const current = currentSegment(run);
  const elapsed = segmentElapsedMs(current, now);
  const left = remainingMs(run, now, estimatedSegmentMs);
  const step = readStep(run);
  const notices = readFallbacks(run).map((code) => fallbackNotice(code, run));
  const delivered = run.status === "completed" && run.final_artifact_id ? run.final_artifact_id : null;
  const position = terminal ? run.completed_segments : Math.min(run.segment_count, (current?.index ?? 0) + 1);
  const percent = Math.max(0, Math.min(100, run.progress_percent));

  return (
    <>
      <div className={css.statusRow} aria-live="polite">
        <span className={s.chip}>
          <span className={s.dot[toneFor(run.status)]} aria-hidden="true" />
          {run.status.replace(/_/g, " ")}
        </span>
        {run.restart_count > 0 ? (
          <span className={s.chip} title={run.last_breach_reason ?? "VRAM supervisor restarted the chain"}>
            restart {run.restart_count}/{run.max_restart_count || run.restart_count}
          </span>
        ) : null}
      </div>
      <div className={css.counter}>
        <span className={css.counterLabel}>segment</span>
        <span className={css.counterValue}>
          {position}
          <span className={css.counterTotal}>/{run.segment_count}</span>
        </span>
      </div>
      <p className={`${s.mono} ${css.detail}`}>
        {[
          step ? `step ${step.step}/${step.total}` : null,
          elapsed !== null ? `${formatElapsed(elapsed)} in segment` : null,
          left !== null ? `~${formatElapsed(left)} left` : null,
          `${run.width}×${run.height} · ${run.output_fps} fps`,
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
      <progress className={s.srOnly} aria-label="Render progress" max={100} value={Math.round(percent)} />
      <div className={css.progress} aria-hidden="true">
        <span className={css.progressFill} style={{ width: `${Math.max(2, percent)}%` }} />
      </div>
      {run.error_code ? (
        <Banner tone="error">
          <strong className={s.mono}>{run.error_code}</strong> {run.error_message ?? ""}
        </Banner>
      ) : null}
      {delivered ? (
        <RunResult artifactId={delivered} notices={notices} />
      ) : (
        notices.map((notice) => (
          <Banner key={notice} tone="warn">
            {notice}
          </Banner>
        ))
      )}
      <RunReel
        segments={run.segments}
        canRetry={run.status !== "completed" && run.status !== "cancelled"}
        retryingIndex={studioRun.retryingIndex}
        onRetry={(i) => void studioRun.retry(i)}
      />
      <div className={css.actions}>
        {terminal ? (
          <button type="button" className={s.button.ghost} onClick={studioRun.dismiss}>
            <Icon name="close" />
            Clear monitor
          </button>
        ) : (
          <button
            type="button"
            className={s.button.danger}
            disabled={studioRun.cancelling}
            aria-busy={studioRun.cancelling}
            onClick={() => void studioRun.cancel()}
          >
            <Icon name="stop_circle" />
            {studioRun.cancelling ? "Cancelling…" : "Cancel render"}
          </button>
        )}
      </div>
    </>
  );
}

function toneFor(status: string): keyof typeof s.dot {
  if (status === "cancelled") return "idle";
  const tone = segmentTone(status);
  return tone === "idle" && !isTerminal(status) ? "running" : tone;
}
