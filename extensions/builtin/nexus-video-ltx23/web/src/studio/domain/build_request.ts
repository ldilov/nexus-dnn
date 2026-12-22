import type { AdvancedSettings, CreateRenderRequest } from "../../api";
import { deliveredClassOf } from "./delivered";
import { resolveFrame } from "./frame";
import { effectiveSeamMode, snapContextFrames } from "./join";
import { clampDuration, deriveSegments } from "./length";
import { computeOutputSpec } from "./output";
import { clampKnobs, sanitizeOverrides } from "./sanitize";
import { overridesToScenes } from "./timeline";
import type { FrameDims, OutputSpec, StudioState } from "./types";

export const LTX25_RUNTIME_PROFILE = "rtx50-ltx25-nvfp4";

/** True for the short profile id and the host-stored full id (`nexus.video.ltx23.<id>`). */
export function isLtx25Profile(id: string | null | undefined): boolean {
  return typeof id === "string" && id.includes("ltx25");
}

export type Ltx25RenderRequest = CreateRenderRequest & FrameDims;

function sizeFields(s: StudioState, spec: OutputSpec): AdvancedSettings {
  if (!s.upscale) return {};
  return { output_width: spec.width, output_height: spec.height, fit_mode: s.fitMode };
}

function buildAdvanced(s: StudioState, spec: OutputSpec): AdvancedSettings {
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
    output_fps: spec.fps,
    upscale_engine: spec.upscaled ? "realesrgan" : "off",
    upscale_target: s.deliveredExact ? deliveredClassOf(spec) : s.upscaleTarget,
    ...sizeFields(s, spec),
    seam_mode: effectiveSeamMode(s),
    join_mode: s.joinMode,
    extend_context_frames: snapContextFrames(s.extendContextFrames),
    ...(s.joinMode === "extend" ? { extend_context_tiling: s.extendContextTiling } : {}),
    attention_backend: s.attentionBackend,
    generate_audio: s.generateAudio,
    classic_look: s.classicLook,
    refine_mode: s.refineMode,
    color_lock: s.colorLock,
  };
}

/** Stored 4K state loads as 1440p; the UI never offers 4K. */
function clampLegacyTarget(s: StudioState): StudioState {
  return (s.upscaleTarget as string) === "2160p" ? { ...s, upscaleTarget: "1440p" } : s;
}

/** `source` resolves the "auto" aspect; without it auto falls back to 16:9. */
export function buildLtx25Request(input: StudioState, source?: FrameDims | null): Ltx25RenderRequest {
  const s = clampLegacyTarget(input);
  const frame = resolveFrame(s.aspect, s.tier, source, s.customRatio);
  const { width, height } = frame;
  const spec = computeOutputSpec(s, frame);
  const { segmentCount, actualSeconds } = deriveSegments(s.durationSeconds);
  const scenes = overridesToScenes(sanitizeOverrides(s.overrides), segmentCount, actualSeconds);
  const req: Ltx25RenderRequest = {
    prompt: s.prompt,
    duration_seconds: clampDuration(s.durationSeconds),
    runtime_profile: LTX25_RUNTIME_PROFILE,
    quality_preset: "high",
    width,
    height,
    seed: Number.isInteger(s.seed) && s.seed >= 0 ? s.seed : 0,
    advanced: buildAdvanced(s, spec),
  };
  if (scenes.length > 0) req.scenes = scenes;
  if (s.imageArtifactId) req.input_image_artifact_id = s.imageArtifactId;
  return req;
}
