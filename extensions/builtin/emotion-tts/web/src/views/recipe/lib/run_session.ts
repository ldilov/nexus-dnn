import type { ProgressEvent, Run, RunStatus, UtteranceState } from "../../../services/types";
import {
  allTerminal,
  applyEvent,
  initialItems,
  isItemTerminal,
  withQueueMetrics,
  type ItemState,
  type JobRef,
  type RunChunk,
} from "../components/run_panel_items";

export type SessionKind = "single" | "storyboard";

/** The runs shown by the panel. A chunk without a card mapping is `discovered`. */
export interface RunSession {
  kind: SessionKind;
  chunks: SessionChunk[];
  items: Map<string, ItemState>;
}

export interface SessionChunk extends RunChunk {
  discovered: boolean;
}

export const EMPTY_SESSION: RunSession = { kind: "single", chunks: [], items: new Map() };

const LIVE_STATUSES: readonly string[] = ["queued", "running", "cancelling"];
const FINAL_STATUSES: readonly string[] = ["completed", "failed", "cancelled", "partial"];
const SEGMENT_DIGITS = 3;
const RUN_FAILED_CATEGORY = "run_failed";

export function isLiveStatus(status: string | undefined): boolean {
  return status !== undefined && LIVE_STATUSES.includes(status);
}

export function isFinalStatus(status: string | undefined): boolean {
  return status !== undefined && FINAL_STATUSES.includes(status);
}

export function createSession(kind: SessionKind, chunks: SessionChunk[]): RunSession {
  const jobs = chunks.flatMap((chunk) => chunk.jobs);
  return { kind, chunks, items: withQueueMetrics(initialItems(jobs), chunks) };
}

function placeholderJob(runId: string, globalIndex: number, character?: string): JobRef {
  const number = String(globalIndex).padStart(SEGMENT_DIGITS, "0");
  const name = character?.trim() || "SEG";
  return { jobId: `${runId}#${globalIndex}`, label: `${name}-${number}` };
}

function coverIndex(
  session: RunSession,
  runId: string,
  globalIndex: number,
  character?: string,
): RunSession {
  const chunk = session.chunks.find((candidate) => candidate.runId === runId);
  if (!chunk?.discovered || chunk.jobs.length >= globalIndex) {
    return session;
  }
  const jobs = [...chunk.jobs];
  while (jobs.length < globalIndex) {
    jobs.push(placeholderJob(runId, jobs.length + 1, character));
  }
  const added = initialItems(jobs.slice(chunk.jobs.length));
  const chunks = session.chunks.map((candidate) => {
    if (candidate.runId !== runId) {
      return candidate;
    }
    return { ...candidate, jobs };
  });
  return { ...session, chunks, items: new Map([...session.items, ...added]) };
}

export function applyProgress(session: RunSession, event: ProgressEvent): RunSession {
  if (event.type === "run_terminal") {
    return session;
  }
  const covered = coverIndex(session, event.runId, event.globalIndex);
  const items = applyEvent(covered.items, covered.chunks, event);
  return { ...covered, items: withQueueMetrics(items, covered.chunks) };
}

function utteranceEvent(runId: string, utterance: UtteranceState): ProgressEvent | null {
  const base = {
    runId,
    globalIndex: utterance.globalIndex,
    utteranceId: utterance.utteranceId,
  };
  switch (utterance.status) {
    case "running":
      return { type: "segment_started", ...base };
    case "completed":
      return {
        type: "segment_completed",
        ...base,
        durationMs: utterance.durationMs ?? 0,
        cacheHit: utterance.cacheHit,
      };
    case "failed":
      return {
        type: "segment_failed",
        ...base,
        failureCategory: utterance.failureCategory ?? "unknown",
        failureDetail: "",
      };
    default:
      return null;
  }
}

/** Merge the server's record of a run; finished segments never move backwards. */
export function applyRunDetail(session: RunSession, run: Run): RunSession {
  let next = session;
  const utterances = [...(run.utterances ?? [])].sort((a, b) => a.globalIndex - b.globalIndex);
  for (const utterance of utterances) {
    next = coverIndex(next, run.runId, utterance.globalIndex, utterance.characterDisplay);
    const event = utteranceEvent(run.runId, utterance);
    if (event) {
      next = applyProgress(next, event);
    }
  }
  next = { ...next, items: withQueueMetrics(next.items, next.chunks) };
  if (isFinalStatus(run.status)) {
    return settleRun(next, run.runId, run.status);
  }
  return next;
}

function settledItem(item: ItemState, status: RunStatus): ItemState {
  const base = { ...item, queuePosition: undefined, etaMs: undefined };
  if (status === "completed") {
    return { ...base, status: "done" };
  }
  if (status === "failed") {
    return { ...base, status: "failed", failureCategory: RUN_FAILED_CATEGORY };
  }
  return { ...base, status: "cancelled" };
}

/** Give every unfinished item of a finished run the state the run ended in. */
export function settleRun(session: RunSession, runId: string, status: RunStatus): RunSession {
  const chunk = session.chunks.find((candidate) => candidate.runId === runId);
  if (!chunk) {
    return session;
  }
  const items = new Map(session.items);
  for (const job of chunk.jobs) {
    const item = items.get(job.jobId);
    if (item && !isItemTerminal(item.status)) {
      items.set(job.jobId, settledItem(item, status));
    }
  }
  return { ...session, items };
}

export function dropRun(session: RunSession, runId: string): RunSession {
  const dropped = session.chunks.find((chunk) => chunk.runId === runId);
  if (!dropped) {
    return session;
  }
  const items = new Map(session.items);
  for (const job of dropped.jobs) {
    items.delete(job.jobId);
  }
  return { ...session, items, chunks: session.chunks.filter((chunk) => chunk !== dropped) };
}

/** True once every card of a fully mapped storyboard session has finished. */
export function areAllCardsFinished(session: RunSession): boolean {
  if (session.kind !== "storyboard" || session.chunks.some((chunk) => chunk.discovered)) {
    return false;
  }
  return allTerminal(session.items);
}

export function producedJobIds(session: RunSession): string[] {
  const done = [...session.items.values()].filter((item) => item.status === "done");
  return done.map((item) => item.jobId);
}
