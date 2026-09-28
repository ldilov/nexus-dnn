import { describe, expect, it } from "vitest";
import { buildLtx25Request } from "../../src/studio/domain/build_request";
import { DEFAULT_STUDIO_STATE, PROFILE_D_ID, PROFILE_D_KNOBS } from "../../src/studio/domain/profile_d";

describe("profile D defaults", () => {
  it("matches the spec knob table", () => {
    expect(PROFILE_D_ID).toBe("ltx25-i2v-official");
    expect(PROFILE_D_KNOBS).toEqual({
      keyframeStrength: 1.0,
      referenceStrength: 0,
      stillSpanFrames: 0,
      sampler: "euler_ancestral",
      stage2Sampler: "euler",
      eta: 1,
      sNoise: 1,
      keepResidentBlocks: 32,
    });
    expect(DEFAULT_STUDIO_STATE).toMatchObject({
      seed: 42,
      durationSeconds: 10,
      rife: false,
      outputFps: 48,
      upscale: false,
      upscaleTarget: "1080p",
      seamMode: "cut",
      colorLock: false,
      presetId: PROFILE_D_ID,
      imageArtifactId: null,
      overrides: [],
    });
  });
});

describe("buildLtx25Request", () => {
  it("emits a self-describing profile D request", () => {
    const req = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, prompt: "hi", imageArtifactId: "art1" });
    expect(req).toMatchObject({
      runtime_profile: "rtx50-ltx25-nvfp4",
      prompt: "hi",
      duration_seconds: 10,
      seed: 42,
      input_image_artifact_id: "art1",
    });
    expect(req.advanced).toMatchObject({
      keyframe_strength: 1,
      reference_strength: 0,
      still_span_frames: 0,
      sampler: "euler_ancestral",
      stage2_sampler: "euler",
      eta: 1,
      s_noise: 1,
      keep_resident_blocks: 32,
      output_fps: 24,
      upscale_engine: "off",
      upscale_target: "1080p",
      seam_mode: "cut",
      color_lock: false,
    });
    expect(req.scenes).toBeUndefined();
  });
  it("omits the image id when none is chosen", () => {
    expect("input_image_artifact_id" in buildLtx25Request(DEFAULT_STUDIO_STATE)).toBe(false);
  });
  it("reflects rife, upscale, seam and colour lock", () => {
    const req = buildLtx25Request({
      ...DEFAULT_STUDIO_STATE,
      rife: true,
      outputFps: 60,
      upscale: true,
      upscaleTarget: "1440p",
      seamMode: "rife_bridge",
      colorLock: true,
    });
    expect(req.advanced).toMatchObject({
      output_fps: 60,
      upscale_engine: "realesrgan",
      upscale_target: "1440p",
      seam_mode: "rife_bridge",
      color_lock: true,
    });
  });
  it("turns overrides into scenes sized to the derived segment count", () => {
    const req = buildLtx25Request({
      ...DEFAULT_STUDIO_STATE,
      overrides: [{ index: 1, action: "turns" }],
    });
    expect(req.scenes?.map((s) => s.prompt)).toEqual(["", "turns"]);
  });
  it("includes negative prompt only when non-empty", () => {
    expect(buildLtx25Request(DEFAULT_STUDIO_STATE).negative_prompt).toBeUndefined();
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, negativePrompt: "blur" }).negative_prompt).toBe("blur");
  });
  it("clamps out-of-range durations via deriveSegments", () => {
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, durationSeconds: 0 }).duration_seconds).toBe(5);
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, durationSeconds: 301 }).duration_seconds).toBe(300);
  });
});
