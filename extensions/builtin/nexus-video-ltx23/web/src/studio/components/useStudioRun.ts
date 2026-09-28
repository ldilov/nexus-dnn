import { useCallback, useEffect, useState } from "react";
import useSWR from "swr";
import { type CreateRenderRequest, type RenderRun, ltxApi } from "../../api";
import { errorText } from "./format";
import { isTerminal, loadActiveRunId, saveActiveRunId } from "./run_model";

export interface StudioRun {
  runId: string | null;
  run: RenderRun | undefined;
  submitting: boolean;
  cancelling: boolean;
  retryingIndex: number | null;
  error: string | null;
  busy: boolean;
  submit: (req: CreateRenderRequest) => Promise<void>;
  cancel: () => Promise<void>;
  retry: (index: number) => Promise<void>;
  dismiss: () => void;
}

const POLL_MS = 2000;
const FIRST_POLL_MS = 1000;

/** Owns the active render: create, poll (stops on terminal), cancel, per-segment retry, re-attach after reload. */
export function useStudioRun(): StudioRun {
  const [runId, setRunId] = useState<string | null>(loadActiveRunId);
  const [submitting, setSubmitting] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const [retryingIndex, setRetryingIndex] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const { data: run, error: pollError, mutate } = useSWR<RenderRun>(
    runId ? `ltx:studio:renders:${runId}` : null,
    () => ltxApi.getRender(runId ?? ""),
    {
      refreshInterval: (latest) => (!latest ? FIRST_POLL_MS : isTerminal(latest.status) ? 0 : POLL_MS),
      revalidateOnFocus: false,
    },
  );

  useEffect(() => saveActiveRunId(runId), [runId]);

  const submit = useCallback(async (req: CreateRenderRequest) => {
    setSubmitting(true);
    setError(null);
    try {
      const created = await ltxApi.createRender(req);
      setRunId(created.id);
    } catch (e) {
      setError(`Could not start the render: ${errorText(e)}`);
    } finally {
      setSubmitting(false);
    }
  }, []);

  const cancel = useCallback(async () => {
    if (!runId) return;
    setCancelling(true);
    setError(null);
    try {
      await ltxApi.cancel(runId);
      await mutate();
    } catch (e) {
      setError(`Cancel failed: ${errorText(e)}`);
    } finally {
      setCancelling(false);
    }
  }, [runId, mutate]);

  const retry = useCallback(
    async (index: number) => {
      if (!runId) return;
      setRetryingIndex(index);
      setError(null);
      try {
        await ltxApi.retrySegment(runId, index);
        await mutate();
      } catch (e) {
        setError(`Retry of segment ${index + 1} failed: ${errorText(e)}`);
      } finally {
        setRetryingIndex(null);
      }
    },
    [runId, mutate],
  );

  const dismiss = useCallback(() => {
    setRunId(null);
    setError(null);
  }, []);

  const pollText = pollError && !run ? `Could not load render ${runId}: ${errorText(pollError)}` : null;
  return {
    runId,
    run,
    submitting,
    cancelling,
    retryingIndex,
    error: error ?? pollText,
    busy: submitting || (runId !== null && (run === undefined ? !pollError : !isTerminal(run.status))),
    submit,
    cancel,
    retry,
    dismiss,
  };
}
