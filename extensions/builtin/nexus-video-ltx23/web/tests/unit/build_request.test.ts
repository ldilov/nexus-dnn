import { describe, expect, it } from "vitest";
import { buildLtx25Request, isLtx25Profile } from "../../src/studio/domain/build_request";
import { DEFAULT_STUDIO_STATE, PROFILE_D_ID, PROFILE_D_KNOBS } from "../../src/studio/domain/profile_d";

describe("isLtx25Profile", () => {
  it("matches the short and host-stored full ids and rejects other profiles", () => {
    expect(isLtx25Profile("rtx50-ltx25-nvfp4")).toBe(true);
    expect(isLtx25Profile("nexus.video.ltx23.rtx50-ltx25-nvfp4")).toBe(true);
    expect(isLtx25Profile("nexus.video.ltx23.rtx50-nvfp4")).toBe(false);
    expect(isLtx25Profile(null)).toBe(false);
    expect(isLtx25Profile(undefined)).toBe(false);
  });
});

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
      keepResidentBlocksStage2: -1,
    });
    expect(DEFAULT_STUDIO_STATE).toMatchObject({
      seed: 42,
      durationSeconds: 10,
      rife: true,
      outputFps: 48,
      upscale: false,
      upscaleTarget: "1080p",
      seamMode: "cut",
      colorLock: false,
      presetId: PROFILE_D_ID,
      imageArtifactId: null,
      overrides: [],
      aspect: "auto",
      tier: "standard",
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
      keep_resident_blocks_stage2: -1,
      output_fps: 48,
      upscale_engine: "off",
      upscale_target: "1080p",
      seam_mode: "cut",
      color_lock: false,
    });
    expect(req.scenes).toBeUndefined();
  });
  it("builds a fresh default request with 48 fps, no upscale and no output_width", () => {
    const req = buildLtx25Request(DEFAULT_STUDIO_STATE);
    expect(req.advanced).toMatchObject({ output_fps: 48, upscale_engine: "off" });
    expect(req.advanced).not.toHaveProperty("output_width");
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
      joinMode: "handoff",
      colorLock: true,
    });
    expect(req.advanced).toMatchObject({
      output_fps: 60,
      upscale_engine: "realesrgan",
      upscale_target: "1440p",
      seam_mode: "rife_bridge",
      join_mode: "handoff",
      color_lock: true,
    });
  });
  it("defaults to extend joins with 73 context frames and temporal tiling (X1t)", () => {
    expect(buildLtx25Request(DEFAULT_STUDIO_STATE).advanced).toMatchObject({ join_mode: "extend", extend_context_frames: 73, extend_context_tiling: "temporal" });
  });
  it("emits width tiling for X1 and no tiling for handoff", () => {
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, extendContextTiling: "width" }).advanced).toMatchObject({ join_mode: "extend", extend_context_tiling: "width" });
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, joinMode: "handoff" }).advanced).not.toHaveProperty("extend_context_tiling");
  });
  it("forces a cut seam under extend and snaps the context length onto the 8n+1 grid", () => {
    const req = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, seamMode: "rife_bridge", joinMode: "extend", extendContextFrames: 30 });
    expect(req.advanced).toMatchObject({ seam_mode: "cut", join_mode: "extend", extend_context_frames: 33 });
  });
  it("turns overrides into scenes sized to the derived segment count", () => {
    const req = buildLtx25Request({
      ...DEFAULT_STUDIO_STATE,
      overrides: [{ index: 1, action: "turns" }],
    });
    expect(req.scenes?.map((s) => s.prompt)).toEqual(["", "turns"]);
  });
  it("never sends a negative prompt: the recipe renders unguided at 1.0, where it is inert", () => {
    expect(buildLtx25Request(DEFAULT_STUDIO_STATE)).not.toHaveProperty("negative_prompt");
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, negativePrompt: "blur" })).not.toHaveProperty(
      "negative_prompt",
    );
  });
  it("sends explicit profile D dims by default", () => {
    expect(buildLtx25Request(DEFAULT_STUDIO_STATE)).toMatchObject({ width: 1536, height: 896 });
  });
  it("sends the chosen aspect and tier as width/height", () => {
    const req = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, aspect: "4:3", tier: "draft" });
    expect(req).toMatchObject({ width: 896, height: 704 });
  });
  it("resolves auto against the source dims", () => {
    const req = buildLtx25Request(DEFAULT_STUDIO_STATE, { width: 1080, height: 1920 });
    expect(req).toMatchObject({ width: 896, height: 1536 });
  });
  it("clamps out-of-range durations via deriveSegments", () => {
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, durationSeconds: 0 }).duration_seconds).toBe(5);
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, durationSeconds: 301 }).duration_seconds).toBe(300);
  });
});

describe("soundtrack and detail pass", () => {
  it("is silent and standard by default and emits both choices when set", () => {
    expect(buildLtx25Request(DEFAULT_STUDIO_STATE).advanced).toMatchObject({ generate_audio: false, refine_mode: "standard", classic_look: false });
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, classicLook: true }).advanced).toMatchObject({ classic_look: true });
    const chosen = { ...DEFAULT_STUDIO_STATE, generateAudio: true, refineMode: "dfr" as const };
    expect(buildLtx25Request(chosen).advanced).toMatchObject({ generate_audio: true, refine_mode: "dfr" });
  });
});

describe("attention backend", () => {
  it("emits native by default and sage when selected", () => {
    expect(buildLtx25Request(DEFAULT_STUDIO_STATE).advanced).toMatchObject({ attention_backend: "native" });
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, attentionBackend: "sage" }).advanced).toMatchObject({ attention_backend: "sage" });
    expect(buildLtx25Request({ ...DEFAULT_STUDIO_STATE, attentionBackend: "sage_refine" }).advanced).toMatchObject({ attention_backend: "sage_refine" });
  });
});
