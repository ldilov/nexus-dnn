import { type CancelState, idleCancel } from "./cancel_model";

const STOPPING_KEY = "nexus.ltx23.studio.stopping";

function tabStorage(): Storage | undefined {
  try {
    return globalThis.sessionStorage ?? undefined;
  } catch {
    return undefined;
  }
}

/** A cancel the host accepted before this page reloaded, else idle. */
export function recallCancel(runId: string, store: Storage | undefined = tabStorage()): CancelState {
  try {
    const since = Number(store?.getItem(`${STOPPING_KEY}@${runId}`) ?? Number.NaN);
    if (!Number.isFinite(since)) {
      return idleCancel;
    }
    return { phase: "stopping", since };
  } catch {
    return idleCancel;
  }
}

export function rememberCancel(runId: string, state: CancelState, store: Storage | undefined = tabStorage()): void {
  const key = `${STOPPING_KEY}@${runId}`;
  try {
    if (state.phase === "stopping") {
      store?.setItem(key, String(state.since));
    } else {
      store?.removeItem(key);
    }
  } catch {
    return;
  }
}
