import { type ReactElement, type RefObject, useId } from "react";
import type { RunEstimate } from "../compose_model";
import { formatSeconds, type JoinMode, joinCarryPhrase } from "../domain";
import * as s from "../studio.css";
import { ActiveRun } from "./ActiveRun";
import * as mcss from "./monitor.css";
import { Banner } from "./primitives";
import * as css from "./run.css";
import type { RunSignals } from "./useRunSignals";
import type { StudioRun } from "./useStudioRun";
import type { SavedRerunControl } from "./useSavedRerun";

interface RunPanelProps {
  studioRun: StudioRun;
  plannedSegments: number;
  plannedSeconds: number;
  joinMode: JoinMode;
  contextFrames: number;
  estimate: RunEstimate;
  signals: RunSignals;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onFocusMonitor: () => void;
  onReuseSeed: (seed: number) => void;
  onLoadSettings: (() => void) | undefined;
  savedRerun: SavedRerunControl;
  rerunBlocker: string | null;
  onEditRun?: ((runId: string) => void) | undefined;
}

export function RunPanel(props: RunPanelProps): ReactElement {
  const { studioRun, plannedSegments, headingRef } = props;
  const { run, runId, error } = studioRun;
  const headingId = useId();
  return (
    <aside className={css.panel} aria-labelledby={headingId}>
      <div className={css.panelHead}>
        <h2 id={headingId} ref={headingRef} tabIndex={-1} className={`${s.eyebrow} ${mcss.heading}`}>
          Render monitor
        </h2>
        {runId ? <span className={`${s.mono} ${css.runId}`}>{runId}</span> : null}
      </div>
      {run ? (
        <ActiveRun
          key={run.id}
          run={run}
          studioRun={studioRun}
          estimate={props.estimate}
          signals={props.signals}
          onFocusMonitor={props.onFocusMonitor}
          onReuseSeed={props.onReuseSeed}
          onLoadSettings={props.onLoadSettings}
          savedRerun={props.savedRerun}
          rerunBlocker={props.rerunBlocker}
          onEditRun={props.onEditRun}
        />
      ) : (
        <IdleRun
          plannedSegments={plannedSegments}
          plannedSeconds={props.plannedSeconds}
          carry={joinCarryPhrase(props.joinMode, props.contextFrames)}
          loading={runId !== null && error === null}
        />
      )}
      {error ? <Banner tone="error">{error}</Banner> : null}
      {runId && !run && error ? (
        <div className={css.actions}>
          <button type="button" className={s.button.ghost} onClick={studioRun.refresh} disabled={studioRun.refreshing} aria-busy={studioRun.refreshing}>
            {studioRun.refreshing ? "Retrying…" : "Retry"}
          </button>
          <button type="button" className={s.button.quiet} onClick={studioRun.dismiss}>
            Clear
          </button>
        </div>
      ) : null}
    </aside>
  );
}

interface IdleRunProps {
  plannedSegments: number;
  plannedSeconds: number;
  carry: string;
  loading: boolean;
}

function idleHint(plannedSegments: number, plannedSeconds: number, carry: string): string {
  if (plannedSegments <= 1) return `The next run renders one ${formatSeconds(plannedSeconds)} range.`;
  return `The next run renders in 5 s ranges, each ${carry}.`;
}

function IdleRun({ plannedSegments, plannedSeconds, carry, loading }: IdleRunProps): ReactElement {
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
        {loading ? "Fetching its status from the host." : idleHint(plannedSegments, plannedSeconds, carry)}
      </p>
    </div>
  );
}
