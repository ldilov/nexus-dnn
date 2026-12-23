import type { RenderRun, RenderRunList, RenderRunSummary } from "../../api";
import type { StorageScope } from "../domain/scoped_storage";
import { isTerminal } from "./run_model";

const SEARCH_LIMIT = 50;
const DAY_MS = 24 * 60 * 60_000;

export interface RunSource {
  listRenders: (limit: number, before: string | null, deploymentId: StorageScope) => Promise<RenderRunList>;
  getRender: (id: string) => Promise<RenderRun>;
}

export type RestoreVerdict = "wait" | "keep" | "drop";

export function runOwner(run: RenderRun): string | null {
  return run.request?.deployment_id ?? null;
}

/** False only when the host says the run belongs to a different deployment. */
export function mayShowRun(run: RenderRun, scope: StorageScope): boolean {
  const owner = runOwner(run);
  return scope === null || owner === null || owner === scope;
}

/** The host answered that this id is unknown or malformed; retrying cannot help. */
export function isRunGone(e: unknown): boolean {
  return e instanceof Error && /^40[04]\b/.test(e.message);
}

/** What to do with a run id remembered from an earlier visit once the host has answered. */
export function restoreVerdict(run: RenderRun | undefined, error: unknown, scope: StorageScope): RestoreVerdict {
  if (run && mayShowRun(run, scope)) {
    return "keep";
  }
  if (run || isRunGone(error)) {
    return "drop";
  }
  return "wait";
}

function isRecentAndLive(row: RenderRunSummary, now: number): boolean {
  return !isTerminal(row.status) && now - Date.parse(row.created_at) < DAY_MS;
}

async function runIfPresent(source: RunSource, id: string): Promise<RenderRun | null> {
  try {
    return await source.getRender(id);
  } catch (e) {
    if (isRunGone(e)) {
      return null;
    }
    throw e;
  }
}

/** Newest unfinished run this deployment started, whichever tab or browser started it. */
export async function findLiveRun(
  source: RunSource,
  scope: StorageScope,
  accepts: (row: RenderRunSummary) => boolean,
  now: number,
): Promise<RenderRun | null> {
  const page = await source.listRenders(SEARCH_LIMIT, null, scope);
  const candidates = page.runs.filter((row) => isRecentAndLive(row, now) && accepts(row));
  for (const row of candidates) {
    const run = await runIfPresent(source, row.id);
    if (run && runOwner(run) === scope && !isTerminal(run.status)) {
      return run;
    }
  }
  return null;
}
