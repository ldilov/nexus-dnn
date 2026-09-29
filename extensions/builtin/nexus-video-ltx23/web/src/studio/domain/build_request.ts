import type { AdvancedSettings, CreateRenderRequest } from "../../api";
import { resolveFrame } from "./frame";
import { effectiveSeamMode, snapContextFrames } from "./join";
import { clampDuration, deriveSegments } from "./length";
import { computeOutputSpec } from "./output";
import { clampKnobs, sanitizeOverrides } from "./sanitize";
import { overridesToScenes } from "./timeline";
import type { FrameDims, StudioState } from "./types";

export const LTX25_RUNTIME_PROFILE = "rtx50-ltx25-nvfp4";

/** True for the short profile id and the host-stored full id (`nexus.video.ltx23.<id>`). */
export function isLtx25Profile(id: string | null | undefined): boolean {
  return typeof id === "string" && id.includes("ltx25");
}

export type Ltx25RenderRequest = CreateRenderRequest & FrameDims;

function buildAdvanced(s: StudioState): AdvancedSettings {
  const k = clampKnobs(s.knobs as unknown as Record<string, unknown>);
  return {
    keyframe_strength: k.keyframeStrength,
    reference_strength: k.referenceStrength,
    still_span_frames: k.stillSpanFrames,
    sampler: k.sampler,
    stage2_sampler: k.stage2Sampler,
    eta: k.eta,
    s_noise: k.sNoise,
    keep_resident_blocks: k.keepResidentBlocks,
    keep_resident_blocks_stage2: k.keepResidentBlocksStage2,
    output_fps: computeOutputSpec(s).fps,
    upscale_engine: s.upscale ? "realesrgan" : "off",
    upscale_target: s.upscaleTarget,
    seam_mode: effectiveSeamMode(s),
    join_mode: s.joinMode,
    extend_context_frames: snapContextFrames(s.extendContextFrames),
    ...(s.joinMode === "extend" ? { extend_context_tiling: s.extendContextTiling } : {}),
    color_lock: s.colorLock,
  };
}

/** `source` resolves the "auto" aspect; without it auto falls back to 16:9. */
export function buildLtx25Request(s: StudioState, source?: FrameDims | null): Ltx25RenderRequest {
  const { width, height } = resolveFrame(s.aspect, s.tier, source);
  const { segmentCount } = deriveSegments(s.durationSeconds);
  const scenes = overridesToScenes(sanitizeOverrides(s.overrides), segmentCount);
  const req: Ltx25RenderRequest = {
    prompt: s.prompt,
    duration_seconds: clampDuration(s.durationSeconds),
    runtime_profile: LTX25_RUNTIME_PROFILE,
    quality_preset: "high",
    width,
    height,
    seed: Number.isInteger(s.seed) && s.seed >= 0 ? s.seed : 0,
    advanced: buildAdvanced(s),
  };
  if (scenes.length > 0) req.scenes = scenes;
  if (s.imageArtifactId) req.input_image_artifact_id = s.imageArtifactId;
  return req;
}
