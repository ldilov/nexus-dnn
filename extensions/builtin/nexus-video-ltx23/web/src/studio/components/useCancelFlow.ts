import { useCallback, useEffect, useReducer, useRef } from "react";
import { type CancelState, cancelReduce, idleCancel, runCancel } from "./cancel_model";

export interface CancelFlow {
  state: CancelState;
  open: () => void;
  keep: () => void;
  stop: () => Promise<boolean>;
}

/** Drives cancel_model; `send` resolves to an error message or null. Resets when `live` ends. */
export function useCancelFlow(send: () => Promise<string | null>, live: boolean): CancelFlow {
  const [state, dispatch] = useReducer(cancelReduce, idleCancel);
  const inFlight = useRef(false);
  useEffect(() => {
    if (!live) dispatch({ type: "terminal" });
  }, [live]);
  const stop = useCallback(() => runCancel(send, dispatch, inFlight, Date.now), [send]);
  const open = useCallback(() => dispatch({ type: "open" }), []);
  const keep = useCallback(() => dispatch({ type: "keep", at: Date.now() }), []);
  return { state, open, keep, stop };
}
