import { useCallback, useEffect, useRef, useState } from "react";
import { INITIAL_TRACKER_STATE, RunTracker, type RunPlan, type TrackerCallbacks, type TrackerState } from "../lib/run_tracker";

export interface RunAttachment {
  state: TrackerState;
  start: (plan: RunPlan) => void;
  resume: (runId: string) => void;
  cancel: () => void;
}

/** Binds a RunTracker to the component's lifetime for one deployment. */
export function useRunAttachment(
  deploymentId: string,
  callbacks: Omit<TrackerCallbacks, "onChange">,
): RunAttachment {
  const [state, setState] = useState<TrackerState>(INITIAL_TRACKER_STATE);
  const trackerRef = useRef<RunTracker | null>(null);
  const callbacksRef = useRef(callbacks);
  callbacksRef.current = callbacks;

  useEffect(() => {
    const tracker = new RunTracker(deploymentId, {
      onChange: setState,
      onProduced: (jobIds) => callbacksRef.current.onProduced(jobIds),
      onRunFinished: (run) => callbacksRef.current.onRunFinished(run),
      onAlreadyRunning: () => callbacksRef.current.onAlreadyRunning(),
    });
    trackerRef.current = tracker;
    setState(INITIAL_TRACKER_STATE);
    void tracker.restore();
    const onVisibilityChange = (): void => {
      if (document.visibilityState === "visible") {
        void tracker.recheck();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      tracker.dispose();
    };
  }, [deploymentId]);

  const start = useCallback((plan: RunPlan) => {
    void trackerRef.current?.start(plan);
  }, []);
  const resume = useCallback((runId: string) => {
    void trackerRef.current?.resume(runId);
  }, []);
  const cancel = useCallback(() => {
    void trackerRef.current?.cancel();
  }, []);

  return { state, start, resume, cancel };
}
