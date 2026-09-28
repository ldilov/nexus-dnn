import { describe, expect, it } from "vitest";
import { computeOutputSpec, upscaleApplies, upscaleDims } from "../../src/studio/domain/output";

describe("upscaleApplies", () => {
  it("is false when the short side already meets the target (worker skips the pass)", () => {
    expect(upscaleApplies({ width: 1152, height: 1152 }, "1080p")).toBe(false);
    expect(upscaleApplies({ width: 1536, height: 896 }, "1080p")).toBe(true);
    expect(upscaleApplies({ width: 1152, height: 1152 }, "1440p")).toBe(true);
  });
});

const base = { rife: false, outputFps: 48 as const, upscale: true, upscaleTarget: "1080p" as const };

describe("upscaleDims (short-side classes, mirrored in worker test_ltx25_post.py)", () => {
  it.each([
    [1536, 896, "1080p", 1852, 1080],
    [1536, 896, "1440p", 2468, 1440],
    [1536, 896, "2160p", 3702, 2160],
    [896, 1536, "1080p", 1080, 1852],
    [896, 1536, "1440p", 1440, 2468],
    [896, 1536, "2160p", 2160, 3702],
    [1216, 512, "1080p", 2566, 1080],
    [768, 768, "1440p", 1440, 1440],
    [1152, 1152, "1080p", 1152, 1152],
    [1152, 1152, "1440p", 1440, 1440],
    [1344, 1024, "1080p", 1418, 1080],
  ] as const)("%ix%i at %s -> %ix%i", (w, h, target, ow, oh) => {
    expect(upscaleDims({ width: w, height: h }, target)).toEqual({ width: ow, height: oh });
  });
});

describe("computeOutputSpec follows the frame", () => {
  it("is the frame itself without upscale", () => {
    expect(computeOutputSpec({ ...base, upscale: false }, { width: 896, height: 1536 })).toMatchObject({
      width: 896,
      height: 1536,
      fps: 24,
    });
  });
  it("upscales portrait on the short side", () => {
    expect(computeOutputSpec(base, { width: 896, height: 1536 })).toMatchObject({ width: 1080, height: 1852 });
  });
  it("never downscales a frame already above the target", () => {
    expect(computeOutputSpec(base, { width: 1152, height: 1152 })).toMatchObject({ width: 1152, height: 1152 });
  });
});
