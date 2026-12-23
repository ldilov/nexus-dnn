import { useEffect, useState } from "react";
import { listRuns } from "../../../services/runs_client";
import type { RunSummary } from "../../../services/types";
import { subscribeRunState } from "../lib/run_events";

const RECENT_RUNS_LIMIT = 10;

/** Route data is read once per visit, so refresh it when a run starts or ends. */
export function useRecentRuns(
  deploymentId: string,
  initialRuns: readonly RunSummary[],
): readonly RunSummary[] {
  const [runs, setRuns] = useState(initialRuns);

  useEffect(() => {
    let isCurrent = true;
    let wasBusy = false;
    const refresh = async (): Promise<void> => {
      try {
        const latest = await listRuns(deploymentId, { limit: RECENT_RUNS_LIMIT });
        if (isCurrent && Array.isArray(latest.runs)) {
          setRuns(latest.runs);
        }
      } catch {
        return;
      }
    };
    const unsubscribe = subscribeRunState(({ busy }) => {
      if (busy !== wasBusy) {
        wasBusy = busy;
        void refresh();
      }
    });
    return () => {
      isCurrent = false;
      unsubscribe();
    };
  }, [deploymentId]);

  return runs;
}
