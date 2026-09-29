import { BASE_FPS } from "./length";
import type { ContextTiling, JoinMode, SeamMode, StudioState } from "./types";

export const JOIN_MODES: readonly JoinMode[] = ["extend", "handoff"];
export const DEFAULT_JOIN_MODE: JoinMode = "extend";
/** Runs stored before join modes existed were all rendered as last-frame handoffs. */
export const LEGACY_JOIN_MODE: JoinMode = "handoff";

export const CONTEXT_TILINGS: readonly ContextTiling[] = ["temporal", "width"];
export const DEFAULT_CONTEXT_TILING: ContextTiling = "temporal";
/** Stored extend runs from before the knob were encoded width-tiled (X1). */
export const LEGACY_CONTEXT_TILING: ContextTiling = "width";

export type RecipeId = "x1t" | "x1" | "handoff";
export interface Recipe {
  joinMode: JoinMode;
  extendContextTiling: ContextTiling;
}

export const RECIPES: Record<RecipeId, Recipe> = {
  x1t: { joinMode: DEFAULT_JOIN_MODE, extendContextTiling: DEFAULT_CONTEXT_TILING },
  x1: { joinMode: DEFAULT_JOIN_MODE, extendContextTiling: LEGACY_CONTEXT_TILING },
  handoff: { joinMode: LEGACY_JOIN_MODE, extendContextTiling: DEFAULT_CONTEXT_TILING },
};

/** Recipe a state maps to; handoff ignores tiling. */
export function recipeOf(s: Pick<StudioState, "joinMode" | "extendContextTiling">): RecipeId {
  if (s.joinMode === "handoff") return "handoff";
  return s.extendContextTiling === RECIPES.x1.extendContextTiling ? "x1" : "x1t";
}

/** State fields a recipe sets. */
export function recipePatch(id: RecipeId): Pick<StudioState, "joinMode" | "extendContextTiling"> {
  const { joinMode, extendContextTiling } = RECIPES[id];
  return { joinMode, extendContextTiling };
}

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

/** How each segment picks up from the previous one, phrased for user-facing copy. */
export function joinCarryPhrase(mode: JoinMode, contextFrames: number): string {
  if (mode === "handoff") return "starting from the previous segment's last frame";
  const seconds = contextFrames / BASE_FPS;
  const label = seconds >= 1 ? String(Math.round(seconds)) : seconds.toFixed(1);
  return `continuing from the last ~${label} s of the previous segment`;
}

/** Extend joins inside the latent, so it always cuts; the stored seam choice applies to handoff only. */
export function effectiveSeamMode(s: Pick<StudioState, "joinMode" | "seamMode">): SeamMode {
  return s.joinMode === "extend" ? "cut" : s.seamMode;
}
