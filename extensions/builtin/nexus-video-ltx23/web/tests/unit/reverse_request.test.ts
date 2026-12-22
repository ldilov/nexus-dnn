import { describe, expect, it } from "vitest";
import { buildLtx25Request } from "../../src/studio/domain/build_request";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";
import { frameChoiceFor, requestToStudioState } from "../../src/studio/domain/reverse_request";
import type { StudioState } from "../../src/studio/domain/types";

const rich: StudioState = {
  ...DEFAULT_STUDIO_STATE,
  imageArtifactId: "ltx23-input-01",
  prompt: "The candle flame flickers",
  durationSeconds: 30,
  aspect: "9:16",
  tier: "draft",
  seed: 987654,
  overrides: [
    { index: 1, action: "the boy looks up" },
    { index: 4, action: "camera pushes in" },
  ],
  rife: true,
  outputFps: 60,
  upscale: true,
  upscaleTarget: "1440p",
  seamMode: "rife_bridge",
  joinMode: "handoff",
  extendContextFrames: 33,
  colorLock: true,
  knobs: {
    keyframeStrength: 0.8,
    referenceStrength: 0.25,
    stillSpanFrames: 4,
    sampler: "euler",
    stage2Sampler: "euler_ancestral",
    eta: 0.6,
    sNoise: 1.2,
    keepResidentBlocks: -1,
    keepResidentBlocksStage2: 12,
  },
};

describe("requestToStudioState", () => {
  it.each([
    ["defaults", { ...DEFAULT_STUDIO_STATE, prompt: "p", imageArtifactId: "img" }],
    ["every field off-default", rich],
    ["rife off, 4K upscale", { ...rich, rife: false, upscale: true, upscaleTarget: "2160p" as const, aspect: "21:9" as const }],
    ["extend joins, short context", { ...rich, joinMode: "extend" as const, extendContextFrames: 17 }],
  ])("round-trips build → reverse → build unchanged (%s)", (_, state) => {
    const first = buildLtx25Request(state);
    const back = requestToStudioState(first, DEFAULT_STUDIO_STATE);
    expect(buildLtx25Request(back)).toEqual(first);
  });

  it("restores the form fields a run was started with", () => {
    const back = requestToStudioState(buildLtx25Request(rich), DEFAULT_STUDIO_STATE);
    expect(back).toMatchObject({
      prompt: rich.prompt,
      durationSeconds: 30,
      aspect: "9:16",
      tier: "draft",
      seed: 987654,
      seedMode: "keep",
      overrides: rich.overrides,
      rife: true,
      outputFps: 60,
      upscale: true,
      upscaleTarget: "1440p",
      seamMode: "rife_bridge",
      joinMode: "handoff",
      extendContextFrames: 33,
      colorLock: true,
      knobs: rich.knobs,
      imageArtifactId: "ltx23-input-01",
    });
  });

  it("restores extend joins and their context length", () => {
    const state = { ...rich, joinMode: "extend" as const, extendContextFrames: 89 };
    expect(requestToStudioState(buildLtx25Request(state), DEFAULT_STUDIO_STATE)).toMatchObject({
      joinMode: "extend",
      extendContextFrames: 89,
      seamMode: "cut",
    });
  });

  it("reverses a stored extend run without tiling to X1 and keeps an explicit tiling", () => {
    const stored = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, prompt: "p", imageArtifactId: "img" });
    const { extend_context_tiling: _t, ...advanced } = stored.advanced ?? {};
    expect(requestToStudioState({ ...stored, advanced }, DEFAULT_STUDIO_STATE).extendContextTiling).toBe("width");
    expect(requestToStudioState(stored, DEFAULT_STUDIO_STATE).extendContextTiling).toBe("temporal");
  });

  it("treats a run stored before join modes as a last-frame handoff", () => {
    const legacy = buildLtx25Request(rich);
    const { join_mode: _mode, extend_context_frames: _frames, ...advanced } = legacy.advanced ?? {};
    const back = requestToStudioState({ ...legacy, advanced }, DEFAULT_STUDIO_STATE);
    expect(back.joinMode).toBe("handoff");
    expect(back.extendContextFrames).toBe(DEFAULT_STUDIO_STATE.extendContextFrames);
    expect(back.seamMode).toBe("rife_bridge");
  });

  it("resolves an auto aspect to the explicit preset that was rendered", () => {
    const req = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, aspect: "auto" }, { width: 1000, height: 1000 });
    expect(requestToStudioState(req, DEFAULT_STUDIO_STATE)).toMatchObject({ aspect: "1:1", tier: "standard" });
  });

  it("sanitises hostile or partial requests against the fallback", () => {
    const back = requestToStudioState(
      {
        prompt: "x",
        duration_seconds: 9999,
        runtime_profile: "rtx50-ltx25-nvfp4",
        quality_preset: "high",
        seed: -4,
        advanced: { eta: 99, sampler: "dpm" as never, output_fps: 30, upscale_target: "8k" as never },
      },
      { ...DEFAULT_STUDIO_STATE, outputFps: 60, aspect: "4:3" },
    );
    expect(back.durationSeconds).toBe(300);
    expect(back.seed).toBe(DEFAULT_STUDIO_STATE.seed);
    expect(back.knobs.eta).toBe(DEFAULT_STUDIO_STATE.knobs.eta);
    expect(back.knobs.sampler).toBe(DEFAULT_STUDIO_STATE.knobs.sampler);
    expect(back.outputFps).toBe(48);
    expect(back.upscaleTarget).toBe("1080p");
    expect(back.aspect).toBe("4:3");
    expect(back.imageArtifactId).toBeNull();
  });
});

describe("frameChoiceFor", () => {
  it("maps exact presets and snaps unknown dims to the nearest aspect and tier", () => {
    expect(frameChoiceFor({ width: 1216, height: 512 })).toEqual({ aspect: "21:9", tier: "draft" });
    expect(frameChoiceFor({ width: 1344, height: 1024 })).toEqual({ aspect: "4:3", tier: "standard" });
    expect(frameChoiceFor({ width: 1280, height: 720 })).toEqual({ aspect: "16:9", tier: "draft" });
  });
});

describe("attention backend restore", () => {
  it("restores sage and treats an absent field as native", () => {
    const stored = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, prompt: "p", imageArtifactId: "img", attentionBackend: "sage" });
    expect(requestToStudioState(stored, DEFAULT_STUDIO_STATE).attentionBackend).toBe("sage");
    const refine = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, prompt: "p", imageArtifactId: "img", attentionBackend: "sage_refine" });
    expect(requestToStudioState(refine, DEFAULT_STUDIO_STATE).attentionBackend).toBe("sage_refine");
    const rich = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, prompt: "p", imageArtifactId: "img", generateAudio: true, refineMode: "dfr" });
    expect(requestToStudioState(rich, DEFAULT_STUDIO_STATE)).toMatchObject({ generateAudio: true, refineMode: "dfr", classicLook: false });
    const { classic_look: _c, ...beforeOption } = rich.advanced ?? {};
    expect(requestToStudioState({ ...rich, advanced: beforeOption }, DEFAULT_STUDIO_STATE).classicLook).toBe(true);
    const { attention_backend: _a, ...advanced } = stored.advanced ?? {};
    expect(requestToStudioState({ ...stored, advanced }, { ...DEFAULT_STUDIO_STATE, attentionBackend: "sage" }).attentionBackend).toBe("native");
  });
});
