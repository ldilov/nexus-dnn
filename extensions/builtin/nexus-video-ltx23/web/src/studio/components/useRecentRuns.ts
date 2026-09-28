import { useCallback, useEffect, useState } from "react";
import {
  type RecentRun,
  loadRecentRuns,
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

/** Recent renders started from this browser, persisted to localStorage. */
export function useRecentRuns(): RecentRuns {
  const [list, setList] = useState<RecentRun[]>(() => loadRecentRuns());
  useEffect(() => saveRecentRuns(list), [list]);
  const record = useCallback((entry: RecentRun) => setList((prev) => pushRecentRun(prev, entry)), []);
  const patch = useCallback(
    (id: string, next: Partial<Omit<RecentRun, "id">>) => setList((prev) => patchRecentRun(prev, id, next)),
    [],
  );
  const forget = useCallback((id: string) => setList((prev) => removeRecentRun(prev, id)), []);
  return { list, record, patch, forget };
}
