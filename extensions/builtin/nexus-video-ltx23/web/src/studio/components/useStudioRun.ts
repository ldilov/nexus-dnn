import { useCallback, useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { type CreateRenderRequest, type RenderRun, ltxApi } from "../../api";
import { errorText } from "./format";
import { type RecentRun, adoptRecentRun, excerpt } from "./recent_runs";
import { FINALIZE_EXPIRED, isFinalizeResume, isTerminal, loadActiveRunId, pollIntervalMs, saveActiveRunId, studioRunKey } from "./run_model";
import { shrinkDataUrl } from "./source_image_cache";
import { useRecentRuns } from "./useRecentRuns";

const RESUME_SETTLE_MS = 15_000;
const RECENT_THUMB_EDGE = 96;

export type SubmitMeta = Omit<RecentRun, "id" | "createdAt" | "thumb"> & { thumbSource: string | null };

export interface StudioRun {
  runId: string | null;
  run: RenderRun | undefined;
  current: RecentRun | null;
  recent: RecentRun[];
  submitting: boolean;
  resumingIndex: number | null;
  error: string | null;
  busy: boolean;
  refreshing: boolean;
  refresh: () => void;
  submit: (req: CreateRenderRequest, meta: SubmitMeta) => Promise<boolean>;
  cancel: () => Promise<string | null>;
  resume: (index: number) => Promise<void>;
  attach: (id: string) => void;
  forget: (id: string) => void;
  dismiss: () => void;
}

/** Owns the monitored render: create, poll, cancel, resume, re-attach, plus the recent-renders memory. */
export function useStudioRun(deploymentId: string | null = null): StudioRun {
  const [runId, setRunId] = useState<string | null>(loadActiveRunId);
  const [submitting, setSubmitting] = useState(false);
  const [resumingIndex, setResumingIndex] = useState<number | null>(null);
  const submitLock = useRef(false);
  const resumeLock = useRef(false);
  const refreshLock = useRef(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pollEpoch, setPollEpoch] = useState(0);
  const recentRuns = useRecentRuns();

  const { data, error: pollError, mutate } = useSWR<RenderRun>(
    studioRunKey(runId, pollEpoch),
    () => ltxApi.getRender(runId ?? ""),
    { refreshInterval: pollIntervalMs, revalidateOnFocus: false, keepPreviousData: true },
  );

  const run = data && data.id === runId ? data : undefined;
  const segmentCount = run?.segment_count;
  useEffect(() => saveActiveRunId(runId), [runId]);

  useEffect(() => {
    if (resumingIndex === null) return;
    if (run && !isTerminal(run.status)) {
      resumeLock.current = false;
      setResumingIndex(null);
      return;
    }
    const timer = window.setTimeout(() => {
      resumeLock.current = false;
      setResumingIndex(null);
    }, RESUME_SETTLE_MS);
    return () => window.clearTimeout(timer);
  }, [run, resumingIndex]);

  const { record, patch, list } = recentRuns;
  useEffect(() => {
    if (run && run.id === runId && !list.some((r) => r.id === run.id)) record(adoptRecentRun(run));
  }, [run, runId, list, record]);

  const submit = useCallback(
    async (req: CreateRenderRequest, meta: SubmitMeta): Promise<boolean> => {
      if (submitLock.current) return false;
      submitLock.current = true;
      setSubmitting(true);
      setError(null);
      try {
        const created = await ltxApi.createRender(req, deploymentId);
        const { thumbSource, ...rest } = meta;
        record({ ...rest, prompt: excerpt(rest.prompt), id: created.id, createdAt: new Date().toISOString(), thumb: null });
        setRunId(created.id);
        if (thumbSource) {
          void shrinkDataUrl(thumbSource, RECENT_THUMB_EDGE).then((thumb) => thumb && patch(created.id, { thumb }));
        }
        return true;
      } catch (e) {
        setError(`Could not start the render: ${errorText(e)}`);
        return false;
      } finally {
        submitLock.current = false;
        setSubmitting(false);
      }
    },
    [record, patch, deploymentId],
  );

  const cancel = useCallback(async (): Promise<string | null> => {
    if (!runId) return "No render is being watched.";
    setError(null);
    try {
      await ltxApi.cancel(runId);
      void mutate();
      return null;
    } catch (e) {
      return errorText(e);
    }
  }, [runId, mutate]);

  const resume = useCallback(
    async (index: number) => {
      if (!runId || resumeLock.current) return;
      resumeLock.current = true;
      setResumingIndex(index);
      setError(null);
      try {
        await ltxApi.retrySegment(runId, index);
        setPollEpoch((epoch) => epoch + 1);
      } catch (e) {
        const finalize = segmentCount !== undefined && isFinalizeResume(index, segmentCount);
        if (finalize && errorText(e).startsWith("409")) setError(FINALIZE_EXPIRED);
        else setError(`${finalize ? "Finish" : "Resume"} failed: ${errorText(e)}`);
        resumeLock.current = false;
        setResumingIndex(null);
      }
    },
    [runId, segmentCount],
  );

  const attach = useCallback((id: string) => {
    resumeLock.current = false;
    setResumingIndex(null);
    setError(null);
    setRunId(id);
    setPollEpoch((epoch) => epoch + 1);
  }, []);

  const dismiss = useCallback(() => {
    setRunId(null);
    setError(null);
  }, []);

  const refresh = useCallback(() => {
    if (!runId || refreshLock.current) return;
    refreshLock.current = true;
    setRefreshing(true);
    setError(null);
    // SWR exposes a failed refresh through pollError without discarding the selected run.
    void mutate().catch(() => undefined).finally(() => {
      refreshLock.current = false;
      setRefreshing(false);
    });
  }, [runId, mutate]);

  const pollText = pollError && !run ? `Could not load render ${runId}: ${errorText(pollError)}` : null;
  return {
    runId,
    run,
    current: list.find((r) => r.id === runId) ?? null,
    recent: list,
    submitting,
    resumingIndex,
    error: error ?? pollText,
    busy: submitting || (runId !== null && (run === undefined ? !pollError : !isTerminal(run.status))),
    refreshing,
    refresh,
    submit,
    cancel,
    resume,
    attach,
    forget: recentRuns.forget,
    dismiss,
  };
}
