import type { ReactElement } from "react";
import type { RenderRun } from "../../api";
import type { RunEstimate } from "../compose_model";
import { rangesOfSegments } from "../domain/length";
import * as s from "../studio.css";
import { formatRemaining } from "./eta";
import { Icon } from "./primitives";
import { currentSegment, isFinalizeResume, isTerminal, readStep, remainingMs, resumeSegmentIndex } from "./run_model";
import * as css from "./strip.css";
import { useNow } from "./useNow";

interface RunStatusStripProps {
  run: RenderRun | undefined;
  estimate: RunEstimate;
  onView: () => void;
}

function stripText(run: RenderRun, now: number, estimate: RunEstimate): string {
  const ranges = rangesOfSegments(run.segments);
  const resumeAt = resumeSegmentIndex(run);
  if (resumeAt !== null && isFinalizeResume(resumeAt, run.segment_count)) return `${run.status} · every range done · finish available`;
  if (resumeAt !== null) return `${run.status} at ${ranges[resumeAt]?.label ?? ""} · resumable`;
  const step = readStep(run);
  const left = remainingMs(run, now, estimate.segmentMs, estimate.finishingMs);
  const allRendered = run.segment_count > 0 && run.completed_segments >= run.segment_count;
  return [
    allRendered ? "finishing" : ranges[currentSegment(run)?.index ?? run.completed_segments]?.label,
    step ? `step ${step.step}/${step.total}` : null,
    left !== null ? formatRemaining(left, now) : run.status.replace(/_/g, " "),
  ]
    .filter(Boolean)
    .join(" · ");
}

/** Narrow-layout sticky summary of a live or resumable run, jumping to the monitor below the form. */
export function RunStatusStrip({ run, estimate, onView }: RunStatusStripProps): ReactElement | null {
  const live = run !== undefined && !isTerminal(run.status);
  const now = useNow(live);
  if (!run || !(live || resumeSegmentIndex(run) !== null)) return null;
  return (
    <div className={css.strip}>
      <span className={s.dot[live ? "running" : "failed"]} aria-hidden="true" />
      <span className={css.text}>{stripText(run, now, estimate)}</span>
      <button type="button" className={s.button.ghost} onClick={onView}>
        <Icon name="south" />
        View
      </button>
    </div>
  );
}
