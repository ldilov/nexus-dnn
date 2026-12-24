import { useCallback, useEffect, useRef, useState } from "react";
import { listTakes, type Take } from "../../../services/takes_client";

const LOAD_RETRY_MS = 3000;

export interface TakesHandle {
  takes: readonly Take[];
  /** Until takes are known, finished lines would look new and render again. */
  isLoaded: boolean;
  /** False while takes may exist that are not in the list yet. */
  isUpToDate: boolean;
  refresh: () => void;
}

/** Loads the deployment's takes. A failed load is retried and keeps what is shown. */
export function useTakes(deploymentId: string): TakesHandle {
  const [takes, setTakes] = useState<readonly Take[]>([]);
  const [isLoaded, setLoaded] = useState(false);
  const [isUpToDate, setUpToDate] = useState(false);
  const loadRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    let isCurrent = true;
    let isLoading = false;
    let isOutdated = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const load = async (): Promise<void> => {
      clearTimeout(timer);
      setUpToDate(false);
      if (isLoading) {
        isOutdated = true;
        return;
      }
      isLoading = true;
      isOutdated = false;
      try {
        const latest = await listTakes(deploymentId);
        if (isCurrent) {
          setTakes(latest);
          setLoaded(true);
          setUpToDate(!isOutdated);
        }
      } catch {
        if (isCurrent) {
          timer = setTimeout(() => void load(), LOAD_RETRY_MS);
        }
      } finally {
        isLoading = false;
      }
      if (isCurrent && isOutdated) {
        void load();
      }
    };

    // Audio can be edited, deleted or rendered on another page meanwhile.
    const onVisibilityChange = (): void => {
      if (document.visibilityState === "visible") {
        void load();
      }
    };
    // Another tab writes its run record when a run starts and removes it at the end.
    const onStorage = ({ key }: StorageEvent): void => {
      if (key?.endsWith(`runs.${deploymentId}`)) {
        void load();
      }
    };
    loadRef.current = () => void load();
    void load();
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("storage", onStorage);
    return () => {
      isCurrent = false;
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("storage", onStorage);
    };
  }, [deploymentId]);

  const refresh = useCallback(() => loadRef.current(), []);
  return { takes, isLoaded, isUpToDate, refresh };
}
