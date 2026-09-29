import type { CreateRenderRequest } from "../../api";
import { FRAME_ASPECTS, FRAME_PRESETS, nearestAspect } from "./frame";
import { LEGACY_CONTEXT_TILING, LEGACY_JOIN_MODE } from "./join";
import { BASE_FPS, clampDuration } from "./length";
import { sanitizeState } from "./sanitize";
import type { FrameAspect, FrameDims, FrameTier, SegmentOverride, StudioState } from "./types";

export type StoredRenderRequest = CreateRenderRequest & Partial<FrameDims>;

type Rec = Record<string, unknown>;

/** Exact preset for the dims, else the nearest aspect at the tier whose area is closest. */
export function frameChoiceFor(dims: FrameDims): { aspect: FrameAspect; tier: FrameTier } {
  for (const aspect of FRAME_ASPECTS) {
    for (const tier of ["standard", "draft"] as const) {
      const p = FRAME_PRESETS[aspect][tier];
      if (p.width === dims.width && p.height === dims.height) return { aspect, tier };
    }
  }
  const aspect = nearestAspect(dims);
  const area = dims.width * dims.height;
  const gap = (tier: FrameTier): number => {
    const p = FRAME_PRESETS[aspect][tier];
    return Math.abs(p.width * p.height - area);
  };
  return { aspect, tier: gap("draft") < gap("standard") ? "draft" : "standard" };
}

function overridesFrom(req: StoredRenderRequest): SegmentOverride[] {
  return (req.scenes ?? []).flatMap((scene, index) => {
    const action = typeof scene?.prompt === "string" ? scene.prompt.trim() : "";
    return action ? [{ index, action }] : [];
  });
}

function frameFrom(req: StoredRenderRequest, fallback: StudioState): Pick<StudioState, "aspect" | "tier"> {
  const { width, height } = req;
  if (typeof width !== "number" || typeof height !== "number" || !(width > 0) || !(height > 0)) {
    return { aspect: fallback.aspect, tier: fallback.tier };
  }
  return frameChoiceFor({ width, height });
}

/** Inverse of `buildLtx25Request`: a stored request back into form state, sanitised against `fallback`. */
export function requestToStudioState(req: StoredRenderRequest, fallback: StudioState): StudioState {
  const adv = (req.advanced ?? {}) as Rec;
  const fps = typeof adv.output_fps === "number" ? adv.output_fps : BASE_FPS;
  const rife = fps > BASE_FPS;
  return sanitizeState({
    ...fallback,
    imageArtifactId: req.input_image_artifact_id ?? null,
    prompt: req.prompt,
    durationSeconds: clampDuration(req.duration_seconds),
    ...frameFrom(req, fallback),
    seed: req.seed ?? fallback.seed,
    seedMode: "keep",
    overrides: overridesFrom(req),
    rife,
    outputFps: rife ? fps : fallback.outputFps,
    upscale: adv.upscale_engine === "realesrgan",
    upscaleTarget: adv.upscale_target ?? fallback.upscaleTarget,
    seamMode: adv.seam_mode ?? fallback.seamMode,
    joinMode: adv.join_mode ?? LEGACY_JOIN_MODE,
    extendContextFrames: adv.extend_context_frames ?? fallback.extendContextFrames,
    extendContextTiling:
      adv.extend_context_tiling ?? (adv.join_mode === "extend" ? LEGACY_CONTEXT_TILING : fallback.extendContextTiling),
    colorLock: adv.color_lock ?? fallback.colorLock,
    knobs: {
      keyframeStrength: adv.keyframe_strength,
      referenceStrength: adv.reference_strength,
      stillSpanFrames: adv.still_span_frames,
      sampler: adv.sampler,
      stage2Sampler: adv.stage2_sampler,
      eta: adv.eta,
      sNoise: adv.s_noise,
      keepResidentBlocks: adv.keep_resident_blocks,
      keepResidentBlocksStage2: adv.keep_resident_blocks_stage2,
    },
  } as unknown as Rec);
}
