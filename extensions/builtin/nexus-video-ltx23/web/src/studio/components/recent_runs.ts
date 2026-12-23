import type { RenderRun } from "../../api";
import type { FrameDims } from "../domain";
import { type StorageScope, browserStorage, readScoped, writeScoped } from "../domain/scoped_storage";
import type { DeliveredSpec } from "./run_model";

export const RECENT_RUNS_KEY = "nexus.ltx23.studio.recentRuns";
export const MAX_RECENT_RUNS = 8;
const PROMPT_EXCERPT_CHARS = 140;
const SLUG_CHARS = 40;

/** What the studio remembers about a render it started, so a stopped run is never lost from the UI. */
export interface RecentRun {
  id: string;
  createdAt: string;
  prompt: string;
  seconds: number;
  frame: FrameDims;
  output: DeliveredSpec;
  seed: number | null;
  thumb: string | null;
}

type Rec = Record<string, unknown>;

export function excerpt(prompt: string, max = PROMPT_EXCERPT_CHARS): string {
  const line = prompt.trim().replace(/\s+/g, " ");
  return line.length <= max ? line : `${line.slice(0, max - 1).trimEnd()}…`;
}

function dims(v: unknown): FrameDims | null {
  const r = v as Rec | null;
  const ok = typeof r === "object" && r !== null && Number(r.width) > 0 && Number(r.height) > 0;
  return ok ? { width: Number(r.width), height: Number(r.height) } : null;
}

function entry(v: unknown): RecentRun | null {
  const r = v as Rec | null;
  if (typeof r !== "object" || r === null || typeof r.id !== "string" || r.id === "") return null;
  const frame = dims(r.frame);
  const output = dims(r.output);
  const fps = Number((r.output as Rec | null)?.fps);
  if (!frame || !output || !(fps > 0)) return null;
  return {
    id: r.id,
    createdAt: typeof r.createdAt === "string" ? r.createdAt : "",
    prompt: typeof r.prompt === "string" ? excerpt(r.prompt) : "",
    seconds: Number(r.seconds) > 0 ? Number(r.seconds) : 0,
    frame,
    output: { ...output, fps },
    seed: Number.isInteger(r.seed) && Number(r.seed) >= 0 ? Number(r.seed) : null,
    thumb: typeof r.thumb === "string" && r.thumb.startsWith("data:image/") ? r.thumb : null,
  };
}

export function sanitizeRecentRuns(raw: unknown): RecentRun[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  return raw.flatMap((v) => {
    const e = entry(v);
    if (!e || seen.has(e.id)) return [];
    seen.add(e.id);
    return [e];
  }).slice(0, MAX_RECENT_RUNS);
}

/** Newest `createdAt` first, one entry per id, capped; the oldest entry falls off. */
export function pushRecentRun(list: readonly RecentRun[], next: RecentRun, max = MAX_RECENT_RUNS): RecentRun[] {
  const merged = [next, ...list.filter((r) => r.id !== next.id)];
  return merged.sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, max);
}

function requestedOutput(run: RenderRun): DeliveredSpec {
  const width = run.request?.advanced?.output_width ?? run.width;
  const height = run.request?.advanced?.output_height ?? run.height;
  return { width, height, fps: run.output_fps };
}

/** Entry for a run this browser did not start, or no longer remembers, from what the host recorded. */
export function adoptRecentRun(run: RenderRun): RecentRun {
  return {
    id: run.id,
    createdAt: run.created_at,
    prompt: excerpt(run.request?.prompt ?? ""),
    seconds: run.planned_duration_seconds ?? run.requested_duration_seconds,
    frame: { width: run.width, height: run.height },
    output: requestedOutput(run),
    seed: run.request?.seed ?? null,
    thumb: null,
  };
}

export function patchRecentRun(list: readonly RecentRun[], id: string, patch: Partial<Omit<RecentRun, "id">>): RecentRun[] {
  return list.map((r) => (r.id === id ? { ...r, ...patch } : r));
}

export function removeRecentRun(list: readonly RecentRun[], id: string): RecentRun[] {
  return list.filter((r) => r.id !== id);
}

/** Entries other tabs stored since this tab last read them, added to this tab's own list. */
export function mergeRecentRuns(mine: readonly RecentRun[], stored: readonly RecentRun[]): RecentRun[] {
  return stored.filter((r) => !mine.some((m) => m.id === r.id)).reduce<RecentRun[]>((list, r) => pushRecentRun(list, r), [...mine]);
}

export function loadRecentRuns(store: Storage | undefined = browserStorage(), scope: StorageScope = null): RecentRun[] {
  try {
    const text = readScoped(RECENT_RUNS_KEY, scope, store);
    return text ? sanitizeRecentRuns(JSON.parse(text)) : [];
  } catch {
    return [];
  }
}

export function saveRecentRuns(
  list: readonly RecentRun[],
  store: Storage | undefined = browserStorage(),
  scope: StorageScope = null,
): void {
  writeScoped(RECENT_RUNS_KEY, scope, JSON.stringify(list), store);
}

/** The host answered 404: the run was pruned, so the entry can only be forgotten. */
export function isNotFoundError(e: unknown): boolean {
  return e instanceof Error && /^404\b/.test(e.message);
}

/** Human download name from prompt, date and length, e.g. `candle-flame-flickers-20260929-30s.mp4`. */
export function downloadName(recent: Pick<RecentRun, "prompt" | "createdAt" | "seconds"> | null, id: string): string {
  const slug = (recent?.prompt ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, SLUG_CHARS)
    .replace(/^-+|-+$/g, "");
  const date = recent?.createdAt.slice(0, 10).replace(/-/g, "") ?? "";
  const seconds = recent && recent.seconds > 0 ? `${Math.round(recent.seconds)}s` : "";
  const parts = [slug || "ltx25", /^\d{8}$/.test(date) ? date : "", seconds].filter(Boolean);
  return parts.length > 1 ? `${parts.join("-")}.mp4` : `ltx25-${id}.mp4`;
}
