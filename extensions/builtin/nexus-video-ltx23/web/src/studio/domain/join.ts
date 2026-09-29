import type { JoinMode, SeamMode, StudioState } from "./types";

export const JOIN_MODES: readonly JoinMode[] = ["extend", "handoff"];
export const DEFAULT_JOIN_MODE: JoinMode = "extend";
/** Runs stored before join modes existed were all rendered as last-frame handoffs. */
export const LEGACY_JOIN_MODE: JoinMode = "handoff";

export const MIN_CONTEXT_FRAMES = 9;
export const MAX_CONTEXT_FRAMES = 97;
export const CONTEXT_FRAMES_STEP = 8;
export const DEFAULT_CONTEXT_FRAMES = 73;

/** Nearest valid context length (8n+1 within 9..97); non-numbers take `fallback`. */
export function snapContextFrames(v: unknown, fallback = DEFAULT_CONTEXT_FRAMES): number {
  if (typeof v !== "number" || !Number.isFinite(v)) return fallback;
  const clamped = Math.min(MAX_CONTEXT_FRAMES, Math.max(MIN_CONTEXT_FRAMES, v));
  return Math.round((clamped - 1) / CONTEXT_FRAMES_STEP) * CONTEXT_FRAMES_STEP + 1;
}

/** Extend joins inside the latent, so it always cuts; the stored seam choice applies to handoff only. */
export function effectiveSeamMode(s: Pick<StudioState, "joinMode" | "seamMode">): SeamMode {
  return s.joinMode === "extend" ? "cut" : s.seamMode;
}
