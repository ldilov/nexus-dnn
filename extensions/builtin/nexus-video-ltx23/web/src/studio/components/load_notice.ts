import { sanitizeState } from "../domain/sanitize";
import { type StorageScope, browserStorage, readOwn, writeScoped } from "../domain/scoped_storage";
import type { FrameDims, StudioState } from "../domain/types";

const NOTICE_KEY = "nexus.ltx23.studio.undoLoad";

/** Outcome of loading a run's settings; `previous` makes the load undoable. */
export interface LoadNotice {
  runId: string;
  prompt: string;
  previous: { state: StudioState; dims: FrameDims | null } | null;
  failure: string | null;
}

type Rec = Record<string, unknown>;

function isRecord(value: unknown): value is Rec {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function dimsFrom(value: unknown): FrameDims | null {
  if (!isRecord(value) || !(Number(value.width) > 0) || !(Number(value.height) > 0)) {
    return null;
  }
  return { width: Number(value.width), height: Number(value.height) };
}

/** The undo offer that was open before a refresh, or null. */
export function recallLoadNotice(scope: StorageScope, store: Storage | undefined = browserStorage()): LoadNotice | null {
  try {
    const raw: unknown = JSON.parse(readOwn(NOTICE_KEY, scope, store) ?? "null");
    if (!isRecord(raw) || typeof raw.runId !== "string" || !isRecord(raw.previous) || !isRecord(raw.previous.state)) {
      return null;
    }
    return {
      runId: raw.runId,
      prompt: typeof raw.prompt === "string" ? raw.prompt : "",
      previous: { state: sanitizeState(raw.previous.state), dims: dimsFrom(raw.previous.dims) },
      failure: null,
    };
  } catch {
    return null;
  }
}

export function rememberLoadNotice(
  notice: LoadNotice | null,
  scope: StorageScope,
  store: Storage | undefined = browserStorage(),
): void {
  const text = notice?.previous ? JSON.stringify(notice) : null;
  writeScoped(NOTICE_KEY, scope, text, store);
}
