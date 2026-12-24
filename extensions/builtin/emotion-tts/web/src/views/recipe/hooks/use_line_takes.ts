import { useCallback, useEffect, useMemo, type Dispatch, type SetStateAction } from "react";
import type { StoryboardJob } from "../components/run_panel_items";
import type { RunProgress } from "../components/storyboard/storyboard_data";
import {
  describeLines,
  pendingJobs,
  retakeJobs,
  type LineTakes,
  type LineTakesSource,
} from "../lib/line_takes";
import type { Line } from "../lib/lines";
import {
  dispatchTriggerGenerate,
  subscribeAudioDeleted,
  subscribeRunCompleted,
} from "../lib/run_events";
import { useTakes } from "./use_takes";

export interface LineTakesInput extends Omit<LineTakesSource, "takes"> {
  deploymentId: string;
  progress: ReadonlyMap<string, RunProgress>;
  onLinesChange: Dispatch<SetStateAction<Line[]>>;
}

export interface LineTakesHandle {
  described: LineTakes[];
  /** What Generate would render now. */
  pending: StoryboardJob[];
  areTakesLoaded: boolean;
  /** False while a finished render may not be in the list yet. */
  areTakesUpToDate: boolean;
  /** Renders fresh readings of one line, or of every line. */
  retake: (lineId: string | null, readings: number) => void;
  keepTake: (lineId: string, takeId: string | null) => void;
}

function countFinished(progress: ReadonlyMap<string, RunProgress>): number {
  return [...progress.values()].filter((entry) => entry.status === "done").length;
}

/** Joins the storyboard's lines with their stored audio and renders new takes. */
export function useLineTakes({
  deploymentId,
  lines,
  jobs,
  voiceAssets,
  settings,
  progress,
  onLinesChange,
}: LineTakesInput): LineTakesHandle {
  const { takes, isLoaded, isUpToDate, refresh } = useTakes(deploymentId);
  const finished = countFinished(progress);

  // Each finished line has a new take; the final event also covers other pages' runs.
  useEffect(() => {
    if (finished > 0) {
      refresh();
    }
  }, [finished, refresh]);
  useEffect(() => subscribeRunCompleted(refresh), [refresh]);
  useEffect(() => subscribeAudioDeleted(refresh), [refresh]);

  const described = useMemo(
    () => describeLines({ lines, jobs, takes, voiceAssets, settings }),
    [lines, jobs, takes, voiceAssets, settings],
  );
  const pending = useMemo(() => pendingJobs(described), [described]);

  const retake = useCallback(
    (lineId: string | null, readings: number) => {
      const wanted = described.filter((entry) => lineId === null || entry.lineId === lineId);
      dispatchTriggerGenerate(retakeJobs(wanted, readings));
    },
    [described],
  );

  const keepTake = useCallback(
    (lineId: string, takeId: string | null) => {
      onLinesChange((current) =>
        current.map((line) => {
          if (line.id !== lineId) {
            return line;
          }
          return { ...line, keptTakeId: takeId };
        }),
      );
    },
    [onLinesChange],
  );

  return {
    described,
    pending,
    areTakesLoaded: isLoaded,
    areTakesUpToDate: isUpToDate,
    retake,
    keepTake,
  };
}
