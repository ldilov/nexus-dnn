import { describe, expect, it } from "vitest";
import { computeOutputSpec, estimateFileSizeMb } from "../../src/studio/domain/output";

const base = { rife: false, outputFps: 48 as const, upscale: false, upscaleTarget: "1080p" as const };

describe("computeOutputSpec", () => {
  it("is 1536x896 at 24 fps by default", () => {
    expect(computeOutputSpec(base)).toMatchObject({ width: 1536, height: 896, fps: 24 });
  });
  it("uses outputFps only when rife is on", () => {
    expect(computeOutputSpec({ ...base, rife: true }).fps).toBe(48);
    expect(computeOutputSpec({ ...base, rife: true, outputFps: 60 }).fps).toBe(60);
    expect(computeOutputSpec({ ...base, outputFps: 60 }).fps).toBe(24);
  });
  it("upscale fits target height class keeping 1536:896 aspect with even dims", () => {
    expect(computeOutputSpec({ ...base, upscale: true })).toMatchObject({ width: 1852, height: 1080 });
    expect(computeOutputSpec({ ...base, upscale: true, upscaleTarget: "1440p" })).toMatchObject({
      width: 2468,
      height: 1440,
    });
    const uhd = computeOutputSpec({ ...base, upscale: true, upscaleTarget: "2160p" });
    expect(uhd).toMatchObject({ width: 3702, height: 2160 });
    expect(uhd.width % 2).toBe(0);
  });
  it("labels the spec", () => {
    expect(computeOutputSpec({ ...base, rife: true }).label).toBe("1536x896 @ 48 fps");
  });
});

describe("estimateFileSizeMb", () => {
  it("scales linearly with duration", () => {
    const spec = { width: 1536, height: 896, fps: 24 };
    expect(estimateFileSizeMb(spec, 20)).toBeCloseTo(estimateFileSizeMb(spec, 10) * 2, 0);
  });
  it("grows with pixels and fps and is zero for zero seconds", () => {
    const a = estimateFileSizeMb({ width: 1536, height: 896, fps: 24 }, 10);
    expect(estimateFileSizeMb({ width: 1852, height: 1080, fps: 48 }, 10)).toBeGreaterThan(a);
    expect(estimateFileSizeMb({ width: 1536, height: 896, fps: 24 }, 0)).toBe(0);
    expect(estimateFileSizeMb({ width: 1536, height: 896, fps: 24 }, -5)).toBe(0);
  });
});
