import type { CreateRenderRequest } from "../../api";
import { DELIVERED_CLASSES, classDims, validateDelivered } from "./delivered";
import { FALLBACK_ASPECT, FRAME_ASPECTS, FRAME_PRESETS, customRenderDims, nearestAspect, nominalRatio, reduceRatio } from "./frame";
import { DEFAULT_ATTENTION_BACKEND, DEFAULT_REFINE_MODE, LEGACY_CLASSIC_LOOK, LEGACY_CONTEXT_TILING, LEGACY_JOIN_MODE } from "./join";
import { BASE_FPS, clampDuration } from "./length";
import { sanitizeState } from "./sanitize";
import type { AspectChoice, AspectRatio, FrameAspect, FrameDims, FrameTier, SegmentOverride, StudioState } from "./types";

export type StoredRenderRequest = CreateRenderRequest & Partial<FrameDims>;

type Rec = Record<string, unknown>;

export interface FrameChoice {
  aspect: AspectChoice;
  tier: FrameTier;
  customRatio?: AspectRatio;
}

const TIERS: readonly FrameTier[] = ["standard", "draft"];

function customChoiceFor(dims: FrameDims): FrameChoice | null {
  const customRatio = reduceRatio({ w: dims.width, h: dims.height });
  for (const tier of TIERS) {
    const rendered = customRenderDims(customRatio, tier);
    if (rendered.width === dims.width && rendered.height === dims.height) return { aspect: "custom", tier, customRatio };
  }
  return null;
}

/** Exact preset, else an exact custom-ratio render, else the nearest aspect at the tier of closest area. */
export function frameChoiceFor(dims: FrameDims): FrameChoice {
  for (const aspect of FRAME_ASPECTS) {
    for (const tier of ["standard", "draft"] as const) {
      const p = FRAME_PRESETS[aspect][tier];
      if (p.width === dims.width && p.height === dims.height) return { aspect, tier };
    }
  }
  const custom = customChoiceFor(dims);
  if (custom) return custom;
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

function frameFrom(req: StoredRenderRequest, fallback: StudioState): FrameChoice {
  const { width, height } = req;
  if (typeof width !== "number" || typeof height !== "number" || !(width > 0) || !(height > 0)) {
    return { aspect: fallback.aspect, tier: fallback.tier };
  }
  return frameChoiceFor({ width, height });
}

function ratioOf(frame: FrameChoice, fallback: StudioState): number {
  if (frame.aspect === "custom") {
    const { w, h } = frame.customRatio ?? fallback.customRatio;
    return w / h;
  }
  return nominalRatio(frame.aspect === "auto" ? FALLBACK_ASPECT : frame.aspect);
}

/** Stored delivered size back to a class when it matches one at this shape, else Exact; legacy runs map by engine. */
function sizeFrom(adv: Rec, frame: FrameChoice, fallback: StudioState): Partial<StudioState> {
  const fitMode = adv.fit_mode === "pad" || adv.fit_mode === "trim" ? adv.fit_mode : fallback.fitMode;
  const w = adv.output_width;
  const h = adv.output_height;
  if (typeof w !== "number" || typeof h !== "number" || validateDelivered(w, h) !== null) {
    return { upscale: adv.upscale_engine === "realesrgan", deliveredExact: false, fitMode };
  }
  const ratio = ratioOf(frame, fallback);
  const cls = DELIVERED_CLASSES.find((c) => {
    const dims = classDims(ratio, c === "1440p" ? 1440 : 1080);
    return dims.width === w && dims.height === h;
  });
  if (cls) return { upscale: true, upscaleTarget: cls, deliveredExact: false, fitMode };
  return { upscale: true, deliveredExact: true, exactWidth: w, exactHeight: h, fitMode };
}

/** Inverse of `buildLtx25Request`: a stored request back into form state, sanitised against `fallback`. */
export function requestToStudioState(req: StoredRenderRequest, fallback: StudioState): StudioState {
  const adv = (req.advanced ?? {}) as Rec;
  const fps = typeof adv.output_fps === "number" ? adv.output_fps : BASE_FPS;
  const rife = fps > BASE_FPS;
  const frameChoice = frameFrom(req, fallback);
  return sanitizeState({
    ...fallback,
    imageArtifactId: req.input_image_artifact_id ?? null,
    prompt: req.prompt,
    durationSeconds: clampDuration(req.duration_seconds),
    ...frameChoice,
    seed: req.seed ?? fallback.seed,
    seedMode: "keep",
    overrides: overridesFrom(req),
    rife,
    outputFps: rife ? fps : fallback.outputFps,
    upscaleTarget: adv.upscale_target ?? fallback.upscaleTarget,
    ...sizeFrom(adv, frameChoice, fallback),
    seamMode: adv.seam_mode ?? fallback.seamMode,
    joinMode: adv.join_mode ?? LEGACY_JOIN_MODE,
    extendContextFrames: adv.extend_context_frames ?? fallback.extendContextFrames,
    extendContextTiling:
      adv.extend_context_tiling ?? (adv.join_mode === "extend" ? LEGACY_CONTEXT_TILING : fallback.extendContextTiling),
    attentionBackend: adv.attention_backend ?? DEFAULT_ATTENTION_BACKEND,
    generateAudio: adv.generate_audio ?? false,
    classicLook: adv.classic_look ?? LEGACY_CLASSIC_LOOK,
    refineMode: adv.refine_mode ?? DEFAULT_REFINE_MODE,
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
