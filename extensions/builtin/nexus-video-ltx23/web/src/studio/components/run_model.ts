import type { RenderRun, RenderRunSegment } from "../../api";

export type SegmentTone = "idle" | "running" | "ok" | "failed";

const TERMINAL = new Set(["completed", "failed", "cancelled"]);
const RUNNING = new Set(["rendering", "running", "in_progress", "post_processing"]);
const ACTIVE_RUN_KEY = "nexus.ltx23.studio.activeRun";

export function isTerminal(status: string): boolean {
  return TERMINAL.has(status);
}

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

/** Remaining wall time: measured mean segment time when available, else the planning estimate. */
export function remainingMs(run: RenderRun, now: number, fallbackSegmentMs: number): number | null {
  if (isTerminal(run.status)) return null;
  const spans = run.segments.map(spanMs).filter((v): v is number => v !== null);
  const perSegment = spans.length > 0 ? spans.reduce((a, b) => a + b, 0) / spans.length : fallbackSegmentMs;
  const left = run.segment_count - run.completed_segments;
  if (left <= 0) return null;
  const inFlight = currentSegment(run);
  const started = inFlight?.started_at ? Date.parse(inFlight.started_at) : Number.NaN;
  const spent = Number.isFinite(started) ? Math.min(perSegment, Math.max(0, now - started)) : 0;
  return left * perSegment - spent;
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

/** Plain-language notice for one worker post-processing fallback code (e.g. `rife:unavailable`). */
export function fallbackNotice(code: string, run: RenderRun): string {
  if (code === "rife:unavailable") return `RIFE unavailable — delivered at ${run.base_fps} fps`;
  if (code === "esrgan:unavailable") return "Real-ESRGAN unavailable — upscaled with Lanczos instead";
  if (code === "lanczos:failed") return "Upscale unavailable — delivered at the native render resolution";
  return code.replace(/[:_]/g, " ");
}

/** Tail-frame thumbnail URL, cache-busted by completion time so a retried segment refreshes. */
export function tailThumbUrl(seg: RenderRunSegment): string | null {
  const url = seg.tail_frame_url;
  if (typeof url !== "string" || url === "") return null;
  if (!seg.completed_at) return url;
  return `${url}${url.includes("?") ? "&" : "?"}v=${encodeURIComponent(seg.completed_at)}`;
}

export function loadActiveRunId(): string | null {
  try {
    return globalThis.localStorage?.getItem(ACTIVE_RUN_KEY) ?? null;
  } catch {
    return null;
  }
}

export function saveActiveRunId(id: string | null): void {
  try {
    if (id === null) globalThis.localStorage?.removeItem(ACTIVE_RUN_KEY);
    else globalThis.localStorage?.setItem(ACTIVE_RUN_KEY, id);
  } catch {
    /* storage unavailable: the run is simply not re-attached after reload */
  }
}
