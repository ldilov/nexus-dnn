import { type ReactElement, useRef } from "react";
import type { RenderRun } from "../../api";
import { rangesOfSegments, resumeClock } from "../domain/length";
import * as s from "../studio.css";
import { ConfirmCancel } from "./ConfirmCancel";
import * as css from "./monitor.css";
import { Icon } from "./primitives";
import { isTerminal, resumeLabel } from "./run_model";
import { useCancelFlow } from "./useCancelFlow";
import type { NotifyState } from "./useRunSignals";
import type { StudioRun } from "./useStudioRun";

interface RunActionsProps {
  run: RenderRun;
  studioRun: StudioRun;
  resumeIndex: number | null;
  notify: NotifyState;
  onToggleNotify: () => void;
  onFocusMonitor: () => void;
}

const NOTIFY_LABEL: Readonly<Record<NotifyState, string>> = {
  unsupported: "",
  off: "Notify me when done",
  on: "Notifications on",
  blocked: "Notifications blocked by the browser",
};

function resumeButtonLabel(run: RenderRun, index: number): string {
  const durations = rangesOfSegments(run.segments).map((range) => range.seconds);
  return resumeLabel(index, run.segment_count, resumeClock(durations, index));
}

/** Primary run actions: resume a stopped run, two-step cancel, opt-in completion notification. */
export function RunActions(props: RunActionsProps): ReactElement | null {
  const { run, studioRun, resumeIndex, notify, onToggleNotify, onFocusMonitor } = props;
  const terminal = isTerminal(run.status);
  const cancelRef = useRef<HTMLButtonElement | null>(null);
  const flow = useCancelFlow(studioRun.cancel, !terminal, run.id);

  if (flow.state.phase !== "idle" && !terminal) {
    return (
      <ConfirmCancel
        keptClock={run.completed_segments > 0 ? resumeClock(rangesOfSegments(run.segments).map((r) => r.seconds), run.completed_segments) : null}
        state={flow.state}
        onStop={async () => {
          if (await flow.stop()) onFocusMonitor();
        }}
        onKeep={() => {
          flow.keep();
          requestAnimationFrame(() => cancelRef.current?.focus());
        }}
      />
    );
  }

  const pending = studioRun.resumingIndex !== null;
  const showNotify = !terminal && notify !== "unsupported";
  if (resumeIndex === null && terminal) return null;
  return (
    <div className={css.actionRow}>
      {resumeIndex !== null ? (
        <button
          type="button"
          className={s.button.write}
          aria-disabled={pending}
          aria-busy={pending}
          onClick={pending ? undefined : () => void studioRun.resume(resumeIndex).then(onFocusMonitor)}
        >
          <Icon name="play_arrow" />
          {pending ? "Resuming…" : resumeButtonLabel(run, resumeIndex)}
        </button>
      ) : null}
      {terminal ? null : (
        <button ref={cancelRef} type="button" className={s.button.danger} onClick={flow.open}>
          <Icon name="stop_circle" />
          Cancel render…
        </button>
      )}
      {showNotify ? (
        <button
          type="button"
          className={s.button.quiet}
          aria-pressed={notify === "on"}
          aria-disabled={notify === "blocked"}
          onClick={notify === "blocked" ? undefined : onToggleNotify}
        >
          <Icon name={notify === "on" ? "notifications_active" : "notifications"} />
          {NOTIFY_LABEL[notify]}
        </button>
      ) : null}
    </div>
  );
}
