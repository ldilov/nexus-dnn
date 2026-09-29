export const STILL_STOPPING_MS = 180_000;

export type CancelState =
  | { phase: "idle" }
  | { phase: "confirming"; error?: string }
  | { phase: "sending"; at: number }
  | { phase: "stopping"; since: number };

export type CancelEvent =
  | { type: "open" }
  | { type: "keep"; at?: number }
  | { type: "submit"; at: number }
  | { type: "accepted"; at: number }
  | { type: "rejected"; message: string }
  | { type: "terminal" };

export const idleCancel: CancelState = { phase: "idle" };

/** Two-step cancel: idle, confirming, sending, stopping (until the run is terminal). */
export function cancelReduce(state: CancelState, event: CancelEvent): CancelState {
  switch (event.type) {
    case "open":
      return state.phase === "idle" ? { phase: "confirming" } : state;
    case "keep":
      if (state.phase === "confirming") return idleCancel;
      return event.at !== undefined && showStillStopping(state, event.at) ? idleCancel : state;
    case "submit":
      return state.phase === "confirming" ? { phase: "sending", at: event.at } : state;
    case "accepted":
      return state.phase === "sending" ? { phase: "stopping", since: event.at } : state;
    case "rejected":
      return state.phase === "sending" ? { phase: "confirming", error: event.message } : state;
    case "terminal":
      return idleCancel;
  }
}

export function canSubmitCancel(state: CancelState): boolean {
  return state.phase === "confirming";
}

export function showStillStopping(state: CancelState, now: number): boolean {
  return state.phase === "stopping" && now - state.since >= STILL_STOPPING_MS;
}

export function returnedToConfirm(prev: CancelState, next: CancelState): boolean {
  return prev.phase === "sending" && next.phase === "confirming";
}

/** Sends one cancel; the guard makes concurrent calls a no-op. Resolves true when accepted. */
export async function runCancel(
  send: () => Promise<string | null>,
  dispatch: (event: CancelEvent) => void,
  guard: { current: boolean },
  now: () => number,
): Promise<boolean> {
  if (guard.current) return false;
  guard.current = true;
  dispatch({ type: "submit", at: now() });
  try {
    const message = await send();
    if (message === null) dispatch({ type: "accepted", at: now() });
    else dispatch({ type: "rejected", message });
    return message === null;
  } finally {
    guard.current = false;
  }
}
