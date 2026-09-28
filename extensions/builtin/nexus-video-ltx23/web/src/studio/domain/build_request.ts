import type { AdvancedSettings, CreateRenderRequest } from "../../api";
import { clampDuration, deriveSegments } from "./length";
import { computeOutputSpec } from "./output";
import { clampKnobs, sanitizeOverrides } from "./sanitize";
import { overridesToScenes } from "./timeline";
import type { StudioState } from "./types";

export const LTX25_RUNTIME_PROFILE = "rtx50-ltx25-nvfp4";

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
    output_fps: computeOutputSpec(s).fps,
    upscale_engine: s.upscale ? "realesrgan" : "off",
    upscale_target: s.upscaleTarget,
    seam_mode: s.seamMode,
    color_lock: s.colorLock,
  };
}

export function buildLtx25Request(s: StudioState): CreateRenderRequest {
  const { segmentCount } = deriveSegments(s.durationSeconds);
  const scenes = overridesToScenes(sanitizeOverrides(s.overrides), segmentCount);
  const req: CreateRenderRequest = {
    prompt: s.prompt,
    duration_seconds: clampDuration(s.durationSeconds),
    runtime_profile: LTX25_RUNTIME_PROFILE,
    quality_preset: "high",
    seed: Number.isInteger(s.seed) && s.seed >= 0 ? s.seed : 0,
    advanced: buildAdvanced(s),
  };
  if (s.negativePrompt) req.negative_prompt = s.negativePrompt;
  if (scenes.length > 0) req.scenes = scenes;
  if (s.imageArtifactId) req.input_image_artifact_id = s.imageArtifactId;
  return req;
}
