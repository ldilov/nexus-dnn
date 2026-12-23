import { useCallback, useEffect, useState } from "react";
import { type RenderRun, type RenderRunSummary, ltxApi } from "../../api";
import type { StorageScope } from "../domain/scoped_storage";
import { POLL_RETRY_MS } from "./poll_retry";
import { isTerminal } from "./run_model";
import { findLiveRun, isRunGone, restoreVerdict } from "./run_recovery";
import { endSubmit, submitMayBeLanding } from "./submit_guard";

const SEARCH_MS = 15_000;
const LANDING_SEARCH_MS = 1000;

function nextSearchMs(landing: boolean, failed: boolean): number {
  if (landing) {
    return LANDING_SEARCH_MS;
  }
  if (failed) {
    return POLL_RETRY_MS;
  }
  return SEARCH_MS;
}

interface RunRecoveryOptions {
  scope: StorageScope;
  runId: string | null;
  run: RenderRun | undefined;
  pollError: unknown;
  paused: boolean;
  /** Must be a stable function. */
  accepts: (row: RenderRunSummary) => boolean;
  /** Must be a stable function. */
  watch: (id: string | null) => void;
}

export interface RunRecovery {
  /** True until the host has answered whether a render is already running. */
  checking: boolean;
  lookAgain: () => void;
  settle: () => void;
}

/** Trusts the host over the remembered run id: drops a wrong or missing one, finds a live one. */
export function useRunRecovery(options: RunRecoveryOptions): RunRecovery {
  const { scope, runId, run, pollError, paused, accepts, watch } = options;
  const [restored, setRestored] = useState(runId !== null);
  const [look, setLook] = useState(true);
  const [answered, setAnswered] = useState(false);

  useEffect(() => {
    if (!restored) {
      return;
    }
    const verdict = restoreVerdict(run, pollError, scope);
    if (verdict === "wait") {
      return;
    }
    setRestored(false);
    if (verdict === "drop") {
      watch(null);
    }
    if (run && !isTerminal(run.status)) {
      setLook(false);
    }
  }, [restored, run, pollError, scope, watch]);

  const finished = run !== undefined && isTerminal(run.status);
  const searching = !paused && (runId === null || (look && finished));

  useEffect(() => {
    if (!searching) {
      return;
    }
    let stopped = false;
    let timer: number | undefined;
    const search = async (): Promise<void> => {
      let found: RenderRun | null = null;
      let failed = false;
      try {
        found = await findLiveRun(ltxApi, scope, accepts, Date.now());
      } catch (e) {
        failed = !isRunGone(e);
      }
      if (stopped) {
        return;
      }
      if (found) {
        endSubmit(scope);
        setLook(false);
        setAnswered(true);
        watch(found.id);
        return;
      }
      const landing = submitMayBeLanding(scope, Date.now());
      if (!landing && !failed) {
        setAnswered(true);
        setLook(false);
      }
      timer = window.setTimeout(() => void search(), nextSearchMs(landing, failed));
    };
    void search();
    return () => {
      stopped = true;
      window.clearTimeout(timer);
    };
  }, [searching, scope, accepts, watch]);

  const lookAgain = useCallback(() => {
    setAnswered(false);
    setLook(true);
  }, []);
  const settle = useCallback(() => {
    setRestored(false);
    setLook(false);
  }, []);

  return { checking: searching && !answered, lookAgain, settle };
}
