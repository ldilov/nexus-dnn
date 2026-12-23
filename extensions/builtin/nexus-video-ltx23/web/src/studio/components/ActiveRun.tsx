import type { ReactElement } from "react";
import type { RenderRun } from "../../api";
import type { RunEstimate } from "../compose_model";
import { type SegmentRange, rangesOfSegments } from "../domain/length";
import * as s from "../studio.css";
import { finishClock, formatDuration, formatRemaining } from "./eta";
import { formatElapsed } from "./format";
import * as mcss from "./monitor.css";
import { Banner, Icon, type RangeState, TimelineBar } from "./primitives";
import { downloadName } from "./recent_runs";
import * as css from "./run.css";
import {
  currentSegment,
  deliveredSpec,
  fallbackNotice,
  isTerminal,
  memoryNotice,
  readFallbacks,
  readStep,
  remainingMs,
  resumeSegmentIndex,
  runDurationMs,
  segmentElapsedMs,
  segmentTone,
} from "./run_model";
import { RunActions } from "./RunActions";
import { RunHeader } from "./RunHeader";
import { RunReel } from "./RunReel";
import { RunResult } from "./RunResult";
import { useNow } from "./useNow";
import type { RunSignals } from "./useRunSignals";
import type { StudioRun } from "./useStudioRun";
import type { SavedRerunControl } from "./useSavedRerun";

export interface ActiveRunProps {
  run: RenderRun;
  studioRun: StudioRun;
  estimate: RunEstimate;
  signals: RunSignals;
  onFocusMonitor: () => void;
  onReuseSeed: (seed: number) => void;
  onLoadSettings: (() => void) | undefined;
  savedRerun: SavedRerunControl;
  rerunBlocker: string | null;
  onEditRun?: ((runId: string) => void) | undefined;
}

function finishedLine(run: RenderRun): string | null {
  const done = run.completed_at ? Date.parse(run.completed_at) : Number.NaN;
  if (!Number.isFinite(done)) return null;
  const took = runDurationMs(run);
  const at = `finished ${finishClock(done, 0)}`;
  return took === null ? at : `${at} · took ${formatDuration(took / 60_000)}`;
}

interface RunPosition {
  label: string;
  value: string;
}

function positionOf(run: RenderRun, ranges: readonly SegmentRange[], resumeIndex: number | null): RunPosition {
  const total = ranges[ranges.length - 1]?.endS ?? 0;
  if (run.status === "completed") return { label: "length", value: `${Math.round(total)} s` };
  const at = resumeIndex ?? currentSegment(run)?.index ?? run.completed_segments;
  const value = ranges[at]?.label ?? "finishing";
  return { label: isTerminal(run.status) ? "stopped at" : "now", value };
}

function rangeStates(run: RenderRun, ranges: readonly SegmentRange[]): RangeState[] {
  const byIndex = new Map(run.segments.map((seg) => [seg.index, segmentTone(seg.status)]));
  return ranges.map((range) => {
    const tone = byIndex.get(range.index);
    return tone === "ok" ? "done" : tone === "running" ? "running" : "pending";
  });
}

export function ActiveRun(props: ActiveRunProps): ReactElement {
  const { run, studioRun, estimate, signals, onFocusMonitor, onReuseSeed } = props;
  const terminal = isTerminal(run.status);
  const now = useNow(!terminal);
  const current = currentSegment(run);
  const elapsed = segmentElapsedMs(current, now);
  const left = remainingMs(run, now, estimate.segmentMs, estimate.finishingMs);
  const step = readStep(run);
  const notices = readFallbacks(run).map((code) => fallbackNotice(code, run));
  const memory = memoryNotice(run);
  const spec = deliveredSpec(run, studioRun.current?.output);
  const artifact = run.status === "completed" && run.final_artifact_id ? run.final_artifact_id : null;
  const resumeIndex = resumeSegmentIndex(run);
  const percent = Math.max(0, Math.min(100, run.progress_percent));
  const ranges = rangesOfSegments(run.segments);
  const position = positionOf(run, ranges, resumeIndex);

  return (
    <>
      <RunHeader
        run={run}
        recent={studioRun.current}
        onReuseSeed={terminal ? onReuseSeed : undefined}
        onLoadSettings={props.onLoadSettings}
        savedRerun={props.savedRerun}
        rerunBlocker={props.rerunBlocker}
      />
      <div className={css.statusRow} aria-live="polite">
        <span className={s.chip}>
          <span className={s.dot[toneFor(run.status)]} aria-hidden="true" />
          {run.status.replace(/_/g, " ")}
        </span>
        {run.restart_count > 0 ? <span className={s.chip}>{`recovered ×${run.restart_count} (VRAM)`}</span> : null}
      </div>
      {run.restart_count > 0 ? (
        <p className={mcss.recovered}>
          {`The VRAM supervisor restarted the chain ${run.restart_count} of ${run.max_restart_count || run.restart_count} allowed times`}
          {run.last_breach_reason ? `: ${run.last_breach_reason}` : "."}
        </p>
      ) : null}
      <div className={css.counter}>
        <span className={css.counterLabel}>{position.label}</span>
        <span className={`${css.counterValue} ${css.counterRange}`}>{position.value}</span>
      </div>
      <p className={`${s.mono} ${css.detail}`}>
        {[
          step ? `step ${step.step}/${step.total}` : null,
          elapsed !== null ? `${formatElapsed(elapsed)} in this range` : null,
          left !== null ? formatRemaining(left, now) : null,
          `${artifact ? "delivered " : ""}${spec.width}×${spec.height} · ${spec.fps} fps`,
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
      <progress className={s.srOnly} aria-label="Render progress" max={100} value={Math.round(percent)} />
      <div className={css.progress} aria-hidden="true">
        <span className={css.progressFill} style={{ width: `${Math.max(2, percent)}%` }} />
      </div>
      {memory ? <Banner tone="warn">{memory}</Banner> : null}
      <TimelineBar ranges={ranges} states={rangeStates(run, ranges)} />
      {run.error_code ? (
        <Banner tone="error">
          <strong className={s.mono}>{run.error_code}</strong> {run.error_message ?? ""}
        </Banner>
      ) : null}
      <RunActions
        run={run}
        studioRun={studioRun}
        resumeIndex={resumeIndex}
        notify={signals.notify}
        onToggleNotify={signals.toggleNotify}
        onFocusMonitor={onFocusMonitor}
      />
      {artifact ? (
        <RunResult
          artifactId={artifact}
          fileName={downloadName(studioRun.current, artifact)}
          spec={spec}
          finished={finishedLine(run)}
          notices={notices}
          onEdit={props.onEditRun ? () => props.onEditRun?.(run.id) : undefined}
        />
      ) : (
        notices.map((notice) => (
          <Banner key={notice} tone="warn">
            {notice}
          </Banner>
        ))
      )}
      <RunReel
        segments={run.segments}
        resumeIndex={resumeIndex}
        resumingIndex={studioRun.resumingIndex}
        focusIndex={resumeIndex ?? current?.index ?? null}
        onResume={(i) => void studioRun.resume(i).then(onFocusMonitor)}
      />
      {terminal ? (
        <div className={css.actions}>
          <button type="button" className={s.button.quiet} onClick={studioRun.dismiss}>
            <Icon name="close" />
            Clear monitor
          </button>
        </div>
      ) : null}
    </>
  );
}

function toneFor(status: string): keyof typeof s.dot {
  if (status === "cancelled") return "idle";
  const tone = segmentTone(status);
  return tone === "idle" && !isTerminal(status) ? "running" : tone;
}
