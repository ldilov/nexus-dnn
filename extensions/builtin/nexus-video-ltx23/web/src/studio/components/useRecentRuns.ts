import { useCallback, useRef, useState } from "react";
import type { StorageScope } from "../domain/scoped_storage";
import {
  type RecentRun,
  loadRecentRuns,
  mergeRecentRuns,
  patchRecentRun,
  pushRecentRun,
  removeRecentRun,
  saveRecentRuns,
} from "./recent_runs";

export interface RecentRuns {
  list: RecentRun[];
  record: (entry: RecentRun) => void;
  patch: (id: string, patch: Partial<Omit<RecentRun, "id">>) => void;
  forget: (id: string) => void;
}

/** Recent renders of one deployment, persisted to localStorage and merged with what other tabs added. */
export function useRecentRuns(scope: StorageScope): RecentRuns {
  const [list, setList] = useState<RecentRun[]>(() => loadRecentRuns(undefined, scope));
  const latest = useRef(list);
  const update = useCallback(
    (change: (runs: RecentRun[]) => RecentRun[]) => {
      const next = change(mergeRecentRuns(latest.current, loadRecentRuns(undefined, scope)));
      latest.current = next;
      saveRecentRuns(next, undefined, scope);
      setList(next);
    },
    [scope],
  );
  const record = useCallback((entry: RecentRun) => update((runs) => pushRecentRun(runs, entry)), [update]);
  const patch = useCallback(
    (id: string, next: Partial<Omit<RecentRun, "id">>) => update((runs) => patchRecentRun(runs, id, next)),
    [update],
  );
  const forget = useCallback((id: string) => update((runs) => removeRecentRun(runs, id)), [update]);
  return { list, record, patch, forget };
}
