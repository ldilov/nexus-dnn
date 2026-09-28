import { afterEach, describe, expect, it, vi } from "vitest";
import { ltxApi } from "../../src/api";
import { buildLtx25Request } from "../../src/studio/domain/build_request";
import { STORAGE_KEY, loadStudioState } from "../../src/studio/domain/persist";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";

function storageWith(value: unknown): Storage {
  return { getItem: () => JSON.stringify(value), setItem: () => {} } as unknown as Storage;
}

describe("persist validation", () => {
  it("drops invalid override items", () => {
    const good = { index: 1, action: "walk" };
    const s = loadStudioState(
      storageWith({
        overrides: [null, 3, { index: -1, action: "a" }, { index: 1.5, action: "a" }, { index: 2 }, good],
      }),
    );
    expect(s.overrides).toEqual([good]);
    expect(() => buildLtx25Request(s)).not.toThrow();
  });
  it("falls back per field for out-of-whitelist enums", () => {
    const s = loadStudioState(
      storageWith({ upscaleTarget: "8k", seamMode: "x", outputFps: 30, knobs: { sampler: "bad", stage2Sampler: 1 } }),
    );
    expect(s.upscaleTarget).toBe(DEFAULT_STUDIO_STATE.upscaleTarget);
    expect(s.seamMode).toBe(DEFAULT_STUDIO_STATE.seamMode);
    expect(s.outputFps).toBe(48);
    expect(s.knobs.sampler).toBe(DEFAULT_STUDIO_STATE.knobs.sampler);
    expect(s.knobs.stage2Sampler).toBe(DEFAULT_STUDIO_STATE.knobs.stage2Sampler);
  });
  it("falls back for out-of-range numbers and keeps valid ones", () => {
    const s = loadStudioState(
      storageWith({
        durationSeconds: 9999,
        seed: -5,
        knobs: { keyframeStrength: 2, stillSpanFrames: 1.5, eta: 3, sNoise: 0.5, keepResidentBlocks: 99, keepResidentBlocksStage2: 99 },
      }),
    );
    expect(s.durationSeconds).toBe(10);
    expect(s.seed).toBe(42);
    expect(s.knobs.keyframeStrength).toBe(1);
    expect(s.knobs.stillSpanFrames).toBe(0);
    expect(s.knobs.eta).toBe(1);
    expect(s.knobs.sNoise).toBe(0.5);
    expect(s.knobs.keepResidentBlocks).toBe(32);
    expect(s.knobs.keepResidentBlocksStage2).toBe(-1);
    expect(STORAGE_KEY).toBeTruthy();
  });
});

describe("buildLtx25Request defensive", () => {
  it("never emits values outside C1 ranges", () => {
    const req = buildLtx25Request({
      ...DEFAULT_STUDIO_STATE,
      seed: -1,
      knobs: {
        ...DEFAULT_STUDIO_STATE.knobs,
        keyframeStrength: 5,
        referenceStrength: -1,
        stillSpanFrames: 99,
        eta: 9,
        sNoise: -2,
        keepResidentBlocks: 500,
        keepResidentBlocksStage2: 500,
      },
      overrides: [null as never],
    });
    const a = req.advanced as Record<string, number>;
    expect(a.keyframe_strength).toBe(1);
    expect(a.reference_strength).toBe(0);
    expect(a.still_span_frames).toBe(16);
    expect(a.eta).toBe(2);
    expect(a.s_noise).toBe(0);
    expect(a.keep_resident_blocks).toBe(48);
    expect(a.keep_resident_blocks_stage2).toBe(48);
    expect(req.seed).toBe(0);
  });
});

describe("jsonRequest void responses", () => {
  afterEach(() => vi.unstubAllGlobals());
  const stub = (res: Partial<Response>) =>
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, status: 202, statusText: "Accepted", ...res })));
  it("resolves undefined for empty 202 body", async () => {
    stub({ text: async () => "" });
    await expect(ltxApi.cancel("r1")).resolves.toBeUndefined();
  });
  it("resolves undefined for 204 and non-JSON 2xx", async () => {
    stub({ status: 204, text: async () => "" });
    await expect(ltxApi.cancel("r1")).resolves.toBeUndefined();
    stub({ text: async () => "accepted" });
    await expect(ltxApi.cancel("r1")).resolves.toBeUndefined();
  });
  it("still parses JSON bodies", async () => {
    stub({ status: 200, text: async () => JSON.stringify({ status: "ok", version: "1" }) });
    await expect(ltxApi.health()).resolves.toEqual({ status: "ok", version: "1" });
  });
});
