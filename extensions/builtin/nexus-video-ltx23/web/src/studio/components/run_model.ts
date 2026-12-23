import type { RenderRun, RenderRunSegment } from "../../api";
import { rangesOfSegments } from "../domain/length";
import { type StorageScope, browserStorage, readScoped, writeScoped } from "../domain/scoped_storage";

export type SegmentTone = "idle" | "running" | "ok" | "failed";

const TERMINAL = new Set(["completed", "failed", "cancelled"]);
const RESUMABLE = new Set(["failed", "cancelled"]);
const FIRST_POLL_MS = 1000;
const POLL_MS = 2000;
const RUNNING = new Set(["rendering", "running", "in_progress", "post_processing"]);
export const ACTIVE_RUN_KEY = "nexus.ltx23.studio.activeRun";
export const LEGACY_ACTIVE_RUN_KEY = "nexus.ltx23.legacy.activeRun";
const NO_ACTIVE_RUN = "";

export function isTerminal(status: string): boolean {
  return TERMINAL.has(status);
}

/** SWR refresh interval: fast until the first answer, steady while live, off once terminal. */
export function pollIntervalMs(latest: RenderRun | undefined): number {
  if (!latest) return FIRST_POLL_MS;
  return isTerminal(latest.status) ? 0 : POLL_MS;
}

/** SWR key for the active run; bumping `epoch` restarts polling that stopped on a terminal status. */
export function studioRunKey(runId: string | null, epoch: number): string | null {
  return runId ? `ltx:studio:renders:${runId}#${epoch}` : null;
}

/** Segment a failed/cancelled run resumes from; `segment_count` (finalize only) once all are done. */
export function resumeSegmentIndex(run: RenderRun): number | null {
  if (!RESUMABLE.has(run.status)) return null;
  const next = [...run.segments].sort((a, b) => a.index - b.index).find((seg) => seg.status !== "completed");
  if (next) return next.index;
  return run.segments.length > 0 ? run.segment_count : null;
}

/** True when the resume index is past the last segment: only the stitch/finish step remains. */
export function isFinalizeResume(index: number, segmentCount: number): boolean {
  return index >= segmentCount;
}

export const FINALIZE_LABEL = "Finish video (re-stitch)";

/** Button label for a resume at `index`, given the clock time that index starts at. */
export function resumeLabel(index: number, segmentCount: number, startClock: string): string {
  return isFinalizeResume(index, segmentCount) ? FINALIZE_LABEL : `Resume from ${startClock}`;
}

export const FINALIZE_EXPIRED = "Saved ranges expired; start a new render.";


export function segmentTone(status: string): SegmentTone {
  if (status === "completed") return "ok";
  if (status === "failed") return "failed";
  return RUNNING.has(status) ? "running" : "idle";
}

export function currentSegment(run: RenderRun): RenderRunSegment | undefined {
  return (
    run.segments.find((seg) => RUNNING.has(seg.status)) ??
    run.segments.find((seg) => seg.status !== "completed")
  );
}

function spanMs(seg: RenderRunSegment): number | null {
  const start = seg.started_at ? Date.parse(seg.started_at) : Number.NaN;
  const end = seg.completed_at ? Date.parse(seg.completed_at) : Number.NaN;
  return Number.isFinite(start) && Number.isFinite(end) && end > start ? end - start : null;
}

function lastCompletionMs(run: RenderRun): number {
  const ends = run.segments.map((seg) => (seg.completed_at ? Date.parse(seg.completed_at) : Number.NaN));
  return Math.max(Number.NEGATIVE_INFINITY, ...ends.filter(Number.isFinite));
}

/** Remaining wall time: measured mean segment time (else the plan), plus the finishing pass after the chain. */
export function remainingMs(run: RenderRun, now: number, fallbackSegmentMs: number, finishingMs = 0): number | null {
  if (isTerminal(run.status)) return null;
  const left = run.segment_count - run.completed_segments;
  if (left <= 0) {
    const since = lastCompletionMs(run);
    const spentFinishing = Number.isFinite(since) ? Math.max(0, now - since) : 0;
    return finishingMs > 0 ? Math.max(0, finishingMs - spentFinishing) : null;
  }
  const spans = run.segments.map(spanMs).filter((v): v is number => v !== null);
  const perSegment = spans.length > 0 ? spans.reduce((a, b) => a + b, 0) / spans.length : fallbackSegmentMs;
  const inFlight = currentSegment(run);
  const started = inFlight?.started_at ? Date.parse(inFlight.started_at) : Number.NaN;
  const spent = Number.isFinite(started) ? Math.min(perSegment, Math.max(0, now - started)) : 0;
  return left * perSegment - spent + finishingMs;
}

export function segmentElapsedMs(seg: RenderRunSegment | undefined, now: number): number | null {
  if (!seg?.started_at || !RUNNING.has(seg.status)) return null;
  const start = Date.parse(seg.started_at);
  return Number.isFinite(start) ? Math.max(0, now - start) : null;
}

export function readFallbacks(run: RenderRun): string[] {
  const raw = run.post_fallbacks;
  return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === "string") : [];
}

/** Sampler position within the in-flight segment, when the host reports one. */
export function readStep(run: RenderRun): { step: number; total: number } | null {
  const step = run.current_step;
  const total = run.total_steps;
  return typeof step === "number" && typeof total === "number" && total > 0 ? { step, total } : null;
}

/** Plain-language notice for one worker fallback code (e.g. `rife:unavailable`). */
export function fallbackNotice(code: string, run: RenderRun): string {
  if (code === "rife:unavailable") return `RIFE unavailable — delivered at ${run.base_fps} fps`;
  if (code === "esrgan:unavailable") return "Real-ESRGAN unavailable — upscaled with Lanczos instead";
  if (code === "lanczos:failed") return "Upscale unavailable — delivered at the native render resolution";
  if (code === "compile:eager") return "Refinement compilation unavailable — using eager execution";
  if (code === "attention:native") return "Requested attention unavailable — using Native attention";
  return code.replace(/[:_]/g, " ");
}

/** Tail-frame thumbnail URL, cache-busted by completion time so a retried segment refreshes. */
export function tailThumbUrl(seg: RenderRunSegment): string | null {
  const url = seg.tail_frame_url;
  if (typeof url !== "string" || url === "") return null;
  if (!seg.completed_at) return url;
  return `${url}${url.includes("?") ? "&" : "?"}v=${encodeURIComponent(seg.completed_at)}`;
}

export type ComposeAction = { kind: "generate" } | { kind: "resume"; index: number };

/** Primary compose action: resume a stopped run that still has finished work, else start a new one. */
export function composeAction(run: RenderRun | undefined): ComposeAction {
  const index = run ? resumeSegmentIndex(run) : null;
  return index === null ? { kind: "generate" } : { kind: "resume", index };
}

/** 1-based segment shown in the counter: finished count once terminal, else the in-flight one. */
export function runPosition(run: RenderRun): number {
  if (isTerminal(run.status)) return run.completed_segments;
  return Math.min(run.segment_count, (currentSegment(run)?.index ?? 0) + 1);
}

export interface DeliveredSpec {
  width: number;
  height: number;
  fps: number;
}

const GPU_MEMORY_SHORT =
  "GPU memory was short when this render started, so it may run many times slower. Close games and other apps that use the GPU.";

export function memoryNotice(run: RenderRun): string | null {
  if (!run.gpu_memory_low || isTerminal(run.status)) return null;
  return GPU_MEMORY_SHORT;
}

/** What the file really is: the requested spec with the worker's post-processing fallbacks applied. */
export function deliveredSpec(run: RenderRun, requested?: DeliveredSpec | null): DeliveredSpec {
  const fallbacks = readFallbacks(run);
  const fps = fallbacks.includes("rife:unavailable") ? run.base_fps : (requested?.fps ?? run.output_fps);
  if (!requested || fallbacks.includes("lanczos:failed")) return { width: run.width, height: run.height, fps };
  return { width: requested.width, height: requested.height, fps };
}

const TITLE_PREFIX: Readonly<Record<string, string>> = {
  completed: "Done",
  failed: "Failed",
  cancelled: "Cancelled",
};

/** Browser tab title for a run: "[0:10–0:15] base" while live, "Done · base" once terminal. */
export function runTitle(run: RenderRun, base: string): string {
  const prefix = TITLE_PREFIX[run.status];
  if (prefix) return `${prefix} · ${base}`;
  const at = rangesOfSegments(run.segments ?? [])[currentSegment(run)?.index ?? run.completed_segments]?.label;
  return at ? `[${at}] ${base}` : `Rendering · ${base}`;
}

/** True exactly when this page watched a live run reach a terminal status. */
export function becameTerminal(previous: string | undefined, next: string | undefined): boolean {
  return previous !== undefined && next !== undefined && !isTerminal(previous) && isTerminal(next);
}

/** Wall time from start to completion, or null when the host did not report both ends. */
export function runDurationMs(run: RenderRun): number | null {
  const start = Date.parse(run.started_at ?? run.created_at);
  const end = run.completed_at ? Date.parse(run.completed_at) : Number.NaN;
  return Number.isFinite(start) && Number.isFinite(end) && end > start ? end - start : null;
}

export function loadActiveRunId(
  scope: StorageScope = null,
  key = ACTIVE_RUN_KEY,
  store: Storage | undefined = browserStorage(),
): string | null {
  return readScoped(key, scope, store) || null;
}

/** A cleared run is stored as empty, so a deployment never falls back to the id saved before scoping. */
export function saveActiveRunId(
  id: string | null,
  scope: StorageScope = null,
  key = ACTIVE_RUN_KEY,
  store: Storage | undefined = browserStorage(),
): void {
  writeScoped(key, scope, id ?? NO_ACTIVE_RUN, store);
}
