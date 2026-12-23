import { useEffect, type Dispatch, type SetStateAction } from "react";
import { getRun } from "../../services/runs_client";
import type { Run, UtteranceState } from "../../services/types";

const LIVE_RUN_POLL_MS = 3000;

/** The run endpoint omits edit results, so keep the ones applied on this page. */
function mergeRun(shown: Run, latest: Run): Run {
  const shownById = new Map(shown.utterances.map((item) => [item.utteranceId, item]));
  const utterances = latest.utterances.map((item): UtteranceState => {
    const edited = shownById.get(item.utteranceId)?.derivedArtifactRef;
    if (!edited || item.derivedArtifactRef) {
      return item;
    }
    return { ...item, derivedArtifactRef: edited };
  });
  const exportZipStaleAt = latest.exportZipStaleAt ?? shown.exportZipStaleAt ?? null;
  return { ...latest, utterances, exportZipStaleAt };
}

/** Keeps the run detail current while the run is still queued or running. */
export function useLiveRun(run: Run, setRun: Dispatch<SetStateAction<Run>>): void {
  const { deploymentId, runId, status } = run;
  const isLive = status === "queued" || status === "running";

  useEffect(() => {
    if (!isLive || !deploymentId) {
      return;
    }
    let isCurrent = true;
    const refresh = async (): Promise<void> => {
      try {
        const latest = await getRun(deploymentId, runId);
        if (isCurrent) {
          setRun((shown) => mergeRun(shown, latest));
        }
      } catch {
        return;
      }
    };
    const timer = setInterval(() => void refresh(), LIVE_RUN_POLL_MS);
    return () => {
      isCurrent = false;
      clearInterval(timer);
    };
  }, [isLive, deploymentId, runId, setRun]);
}
