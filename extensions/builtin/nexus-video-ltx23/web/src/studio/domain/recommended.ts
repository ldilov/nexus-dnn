import { PROFILE_D_ID, PROFILE_D_KNOBS, DEFAULT_STUDIO_STATE } from "./profile_d";
import type { Ltx25Knobs, StudioState } from "./types";

export type AdvancedFields = Pick<
  StudioState,
  "presetId" | "negativePrompt" | "seamMode" | "colorLock" | "extendContextFrames" | "knobs" | "joinMode" | "extendContextTiling" | "attentionBackend" | "refineMode" | "classicLook"
>;

export const RECIPE_RESET: AdvancedFields = {
  presetId: PROFILE_D_ID,
  negativePrompt: DEFAULT_STUDIO_STATE.negativePrompt,
  seamMode: DEFAULT_STUDIO_STATE.seamMode,
  colorLock: DEFAULT_STUDIO_STATE.colorLock,
  extendContextFrames: DEFAULT_STUDIO_STATE.extendContextFrames,
  joinMode: DEFAULT_STUDIO_STATE.joinMode,
  extendContextTiling: DEFAULT_STUDIO_STATE.extendContextTiling,
  attentionBackend: DEFAULT_STUDIO_STATE.attentionBackend,
  refineMode: DEFAULT_STUDIO_STATE.refineMode,
  classicLook: DEFAULT_STUDIO_STATE.classicLook,
  knobs: PROFILE_D_KNOBS,
};

/** Every field Advanced owns still matches the recommended recipe (the inert negative prompt excluded). */
export function isRecommendedRecipe(v: AdvancedFields): boolean {
  const knobKeys = Object.keys(PROFILE_D_KNOBS) as (keyof Ltx25Knobs)[];
  return (
    v.presetId === PROFILE_D_ID &&
    v.seamMode === DEFAULT_STUDIO_STATE.seamMode &&
    v.colorLock === DEFAULT_STUDIO_STATE.colorLock &&
    v.extendContextFrames === DEFAULT_STUDIO_STATE.extendContextFrames &&
    v.extendContextTiling === DEFAULT_STUDIO_STATE.extendContextTiling &&
    v.joinMode === DEFAULT_STUDIO_STATE.joinMode &&
    v.attentionBackend === DEFAULT_STUDIO_STATE.attentionBackend &&
    v.refineMode === DEFAULT_STUDIO_STATE.refineMode &&
    v.classicLook === DEFAULT_STUDIO_STATE.classicLook &&
    knobKeys.every((k) => v.knobs[k] === PROFILE_D_KNOBS[k])
  );
}
