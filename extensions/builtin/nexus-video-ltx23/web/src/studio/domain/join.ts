import { BASE_FPS } from "./length";
import type { AttentionBackend, ContextTiling, JoinMode, RefineMode, SeamMode, StudioState } from "./types";

export const JOIN_MODES: readonly JoinMode[] = ["extend", "handoff"];
export const DEFAULT_JOIN_MODE: JoinMode = "extend";
/** Runs stored before join modes existed were all rendered as last-frame handoffs. */
export const LEGACY_JOIN_MODE: JoinMode = "handoff";

export const CONTEXT_TILINGS: readonly ContextTiling[] = ["temporal", "width"];
export const DEFAULT_CONTEXT_TILING: ContextTiling = "temporal";
/** Stored extend runs from before the knob were encoded width-tiled (X1). */
export const LEGACY_CONTEXT_TILING: ContextTiling = "width";

export const ATTENTION_BACKENDS: readonly AttentionBackend[] = ["native", "sol_refine", "sage_refine", "sage"];
export const DEFAULT_ATTENTION_BACKEND: AttentionBackend = "native";

/** Runs stored before the option existed were rendered with the classic look. */
export const LEGACY_CLASSIC_LOOK = true;

export const REFINE_MODES: readonly RefineMode[] = ["standard", "dfr"];
export const DEFAULT_REFINE_MODE: RefineMode = "standard";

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

export interface RecipeCopy {
  label: string;
  gloss: string;
  hint?: string;
}

/** User-facing recipe text; codenames never appear here. */
export const RECIPE_COPY: Record<RecipeId, RecipeCopy> = {
  x1t: {
    label: "Best (default)",
    gloss: "Invisible seams and steady colour. Carries camera momentum from range to range.",
    hint: "Needs the most VRAM while encoding; close other GPU apps first.",
  },
  x1: {
    label: "Balanced (less VRAM)",
    gloss: "The same seamless join with a lower VRAM peak.",
  },
  handoff: {
    label: "Fast (may drift)",
    gloss: "Each range restarts from the last frame of the one before. Brightness and colour may drift.",
  },
};

export const RECIPE_ORDER: readonly RecipeId[] = ["x1t", "x1", "handoff"];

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

/** How each range picks up from the previous one, phrased for user-facing copy. */
export function joinCarryPhrase(mode: JoinMode, contextFrames: number): string {
  if (mode === "handoff") return "starting from the last frame of the previous range";
  const seconds = contextFrames / BASE_FPS;
  const label = seconds >= 1 ? String(Math.round(seconds)) : seconds.toFixed(1);
  return `continuing from the last ~${label} s of the previous range`;
}

/** Extend joins inside the latent, so it always cuts; the stored seam choice applies to handoff only. */
export function effectiveSeamMode(s: Pick<StudioState, "joinMode" | "seamMode">): SeamMode {
  return s.joinMode === "extend" ? "cut" : s.seamMode;
}
