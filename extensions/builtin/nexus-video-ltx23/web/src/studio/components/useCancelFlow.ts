import { useCallback, useEffect, useReducer, useRef } from "react";
import { recallCancel, rememberCancel } from "./cancel_memory";
import { type CancelState, cancelReduce, runCancel } from "./cancel_model";

export interface CancelFlow {
  state: CancelState;
  open: () => void;
  keep: () => void;
  stop: () => Promise<boolean>;
}

/** Drives cancel_model for one run; `send` resolves to an error or null. Resets when `live` ends. */
export function useCancelFlow(send: () => Promise<string | null>, live: boolean, runId: string): CancelFlow {
  const [state, dispatch] = useReducer(cancelReduce, runId, (id) => recallCancel(id));
  const inFlight = useRef(false);
  useEffect(() => {
    if (!live) dispatch({ type: "terminal" });
  }, [live]);
  useEffect(() => rememberCancel(runId, state), [runId, state]);
  const stop = useCallback(() => runCancel(send, dispatch, inFlight, Date.now), [send]);
  const open = useCallback(() => dispatch({ type: "open" }), []);
  const keep = useCallback(() => dispatch({ type: "keep", at: Date.now() }), []);
  return { state, open, keep, stop };
}
