import { DEFAULT_STUDIO_STATE } from "./profile_d";
import { sanitizeState } from "./sanitize";
import type { StudioState } from "./types";

export const STORAGE_KEY = "ltx25.studio.v1";

type Rec = Record<string, unknown>;

function isRecord(v: unknown): v is Rec {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function mergeState(raw: Rec): StudioState {
  return sanitizeState(raw);
}

function defaultStorage(): Storage | undefined {
  return typeof localStorage === "undefined" ? undefined : localStorage;
}

export function loadStudioState(storage: Storage | undefined = defaultStorage()): StudioState {
  try {
    const text = storage?.getItem(STORAGE_KEY);
    if (!text) return DEFAULT_STUDIO_STATE;
    const parsed: unknown = JSON.parse(text);
    return isRecord(parsed) ? mergeState(parsed) : DEFAULT_STUDIO_STATE;
  } catch {
    return DEFAULT_STUDIO_STATE;
  }
}

export function saveStudioState(
  s: StudioState,
  storage: Storage | undefined = defaultStorage(),
): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    return;
  }
}
