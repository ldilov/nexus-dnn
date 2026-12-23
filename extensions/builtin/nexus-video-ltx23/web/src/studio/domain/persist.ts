import { DEFAULT_STUDIO_STATE } from "./profile_d";
import { sanitizeState } from "./sanitize";
import { SOURCE_PREVIEW_KEY, type StorageScope, browserStorage, readScoped, writeScoped } from "./scoped_storage";
import type { StudioState } from "./types";

export const STORAGE_KEY = "ltx25.studio.v1";

type Rec = Record<string, unknown>;

function isRecord(v: unknown): v is Rec {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function loadStudioState(
  storage: Storage | undefined = browserStorage(),
  scope: StorageScope = null,
): StudioState {
  try {
    const text = readScoped(STORAGE_KEY, scope, storage);
    if (!text) return DEFAULT_STUDIO_STATE;
    const parsed: unknown = JSON.parse(text);
    return isRecord(parsed) ? sanitizeState(parsed) : DEFAULT_STUDIO_STATE;
  } catch {
    return DEFAULT_STUDIO_STATE;
  }
}

/** Saves the draft, dropping the rebuildable image preview when space runs out; false when not saved. */
export function saveStudioState(
  s: StudioState,
  storage: Storage | undefined = browserStorage(),
  scope: StorageScope = null,
): boolean {
  const text = JSON.stringify(s);
  if (writeScoped(STORAGE_KEY, scope, text, storage)) {
    return true;
  }
  writeScoped(SOURCE_PREVIEW_KEY, null, null, storage);
  return writeScoped(STORAGE_KEY, scope, text, storage);
}
