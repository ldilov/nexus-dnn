import { type RenderRun, type RenderRunSummary, inputImageUrl } from "../../api";
import { isLtx25Profile } from "../domain";
import type { RecentRun } from "./recent_runs";
import { finishedClock } from "../domain/length";
import { isTerminal, resumeSegmentIndex } from "./run_model";

export const HISTORY_LIMIT = 8;

export type Lookup = { kind: "ok"; run: RenderRun } | { kind: "missing" } | { kind: "error" };

/** One row of the Recent renders sidebar, from the C8 list endpoint or the local fallback list. */
export interface HistoryRow {
  id: string;
  prompt: string;
  status: string | null;
  completed: number;
  segments: number;
  seconds: number;
  createdAt: string;
  thumb: string | null;
  legacy: boolean;
  missing: boolean;
  unreachable: boolean;
  live: boolean;
  resumable: boolean;
}

const STOPPED = new Set(["failed", "cancelled"]);

export function summaryToRow(s: RenderRunSummary, local: RecentRun | undefined): HistoryRow {
  const live = !isTerminal(s.status);
  return {
    id: s.id,
    prompt: s.prompt_excerpt || local?.prompt || "",
    status: s.status,
    completed: s.completed_segments,
    segments: s.segment_count,
    seconds: s.requested_duration_seconds,
    createdAt: s.created_at,
    thumb: local?.thumb ?? (s.input_image_artifact_id ? inputImageUrl(s.input_image_artifact_id) : null),
    legacy: !isLtx25Profile(s.runtime_profile),
    missing: false,
    unreachable: false,
    live,
    resumable: STOPPED.has(s.status) && s.segment_count > 0,
  };
}

export function localToRow(e: RecentRun, lookup: Lookup | undefined): HistoryRow {
  const run = lookup?.kind === "ok" ? lookup.run : null;
  return {
    id: e.id,
    prompt: e.prompt,
    status: run?.status ?? null,
    completed: run?.completed_segments ?? 0,
    segments: run?.segment_count ?? 0,
    seconds: e.seconds,
    createdAt: e.createdAt,
    thumb: e.thumb,
    legacy: Boolean(run?.runtime_profile && !isLtx25Profile(run.runtime_profile)),
    missing: lookup?.kind === "missing",
    unreachable: lookup?.kind === "error",
    live: run ? !isTerminal(run.status) : false,
    resumable: run ? resumeSegmentIndex(run) !== null : false,
  };
}

/** The monitored run's live poll beats the sidebar's slower snapshot. */
export function withLiveRun(row: HistoryRow, run: RenderRun | undefined): HistoryRow {
  if (!run || run.id !== row.id) return row;
  return {
    ...row,
    status: run.status,
    completed: run.completed_segments,
    segments: run.segment_count,
    live: !isTerminal(run.status),
    resumable: resumeSegmentIndex(run) !== null,
  };
}

export function historyStatusText(row: HistoryRow): string {
  if (row.missing) return "expired · no longer on the host";
  if (row.status === null) return row.unreachable ? "status unavailable" : "checking…";
  const where = finishedClock(row.completed, row.segments, row.seconds);
  const state = `${row.status.replace(/_/g, " ")}${row.resumable ? ` at ${where} · resumable` : ` · ${where}`}`;
  return row.legacy ? `${state} · view only` : state;
}
