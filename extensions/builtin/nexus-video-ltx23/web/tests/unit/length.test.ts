import { describe, expect, it } from "vitest";
import {
  BASE_FPS,
  FRAMES_PER_SEGMENT,
  LENGTH_PRESETS_S,
  SEGMENT_SECONDS,
  deriveSegments,
  estimateRenderMinutes,
  estimateRenderPhases,
  frameAreaScale,
  toggleCostMinutes,
} from "../../src/studio/domain/length";

describe("length constants", () => {
  it("exposes the profile D segment geometry", () => {
    expect(SEGMENT_SECONDS).toBe(5);
    expect(FRAMES_PER_SEGMENT).toBe(121);
    expect(BASE_FPS).toBe(24);
    expect([...LENGTH_PRESETS_S]).toEqual([5, 10, 20, 30, 60]);
  });
});

describe("deriveSegments", () => {
  it("derives ceil(duration/5) segments of 121 frames", () => {
    expect(deriveSegments(10)).toEqual({ segmentCount: 2, totalFrames: 242, actualSeconds: 242 / 24 });
    expect(deriveSegments(11).segmentCount).toBe(3);
    expect(deriveSegments(60).segmentCount).toBe(12);
  });
  it("clamps below 5 s to one segment", () => {
    expect(deriveSegments(0).segmentCount).toBe(1);
    expect(deriveSegments(-3).segmentCount).toBe(1);
    expect(deriveSegments(Number.NaN).segmentCount).toBe(1);
  });
  it("clamps above 300 s to 60 segments", () => {
    expect(deriveSegments(301).segmentCount).toBe(60);
    expect(deriveSegments(9999).segmentCount).toBe(60);
  });
  it("reports actualSeconds from total frames at base fps", () => {
    expect(deriveSegments(5).actualSeconds).toBeCloseTo(121 / 24, 6);
  });
});

describe("estimateRenderMinutes", () => {
  it("prices 1.7 to 2.5 min per segment plus ~1.2-1.7 min one-time encode and stitch (5070 Ti, 1536x896)", () => {
    expect(estimateRenderMinutes(2, { rife: false, upscale: false })).toEqual({ low: 4, high: 7 });
    expect(estimateRenderMinutes(12, { rife: false, upscale: false })).toEqual({ low: 21, high: 32 });
  });
  it("adds a surcharge for rife and upscale", () => {
    const base = estimateRenderMinutes(4, { rife: false, upscale: false });
    const rife = estimateRenderMinutes(4, { rife: true, upscale: false });
    const both = estimateRenderMinutes(4, { rife: true, upscale: true });
    expect(rife.high).toBeGreaterThan(base.high);
    expect(both.low).toBeGreaterThan(rife.low);
    expect(both.high).toBeGreaterThan(rife.high);
  });
  it("charges the one-time encode and stitch once, not per segment", () => {
    const one = estimateRenderMinutes(1, { rife: false, upscale: false });
    const ten = estimateRenderMinutes(10, { rife: false, upscale: false });
    expect(one).toEqual({ low: 2, high: 5 });
    expect(ten.high - one.high).toBeLessThanOrEqual(Math.ceil(9 * 2.5));
  });
  it("returns zero for zero segments", () => {
    expect(estimateRenderMinutes(0, { rife: false, upscale: false })).toEqual({ low: 0, high: 0 });
  });
});

describe("estimateRenderMinutes with frame area", () => {
  const standard = { width: 1536, height: 896 };
  const draft = { width: 1024, height: 576 };
  it("matches the unscaled estimate on the Standard 16:9 frame", () => {
    for (const opts of [
      { rife: false, upscale: false },
      { rife: true, upscale: true },
    ]) {
      expect(estimateRenderMinutes(6, { ...opts, frame: standard })).toEqual(estimateRenderMinutes(6, opts));
    }
  });
  it("makes Draft markedly cheaper but keeps the fixed per-segment share", () => {
    const std = estimateRenderMinutes(6, { rife: false, upscale: false, frame: standard });
    const dft = estimateRenderMinutes(6, { rife: false, upscale: false, frame: draft });
    expect(dft.high).toBeLessThan(std.high * 0.7);
    expect(dft.low).toBeGreaterThanOrEqual(6);
  });
  it("scales the RIFE and upscale surcharge with area too", () => {
    const cost = (frame: { width: number; height: number }) =>
      estimateRenderMinutes(12, { rife: true, upscale: true, frame }).high -
      estimateRenderMinutes(12, { rife: false, upscale: false, frame }).high;
    expect(cost(draft)).toBeLessThan(cost(standard));
  });
  it("treats a missing or degenerate frame as Standard", () => {
    expect(frameAreaScale(null)).toBe(1);
    expect(frameAreaScale({ width: 0, height: 896 })).toBe(1);
    expect(frameAreaScale({ width: 1152, height: 1152 })).toBeCloseTo(0.964, 3);
  });
});

describe("toggleCostMinutes (calibrated on the RTX 5070 Ti smoke)", () => {
  it("prices RIFE 24→48 at ~10 s per segment", () => {
    expect(toggleCostMinutes(12, "rife")).toEqual({ low: 1, high: 3 });
  });
  it("prices Real-ESRGAN at ~3.9 min per segment: a 60 s video gains about 45 min", () => {
    const cost = toggleCostMinutes(12, "upscale");
    expect(cost).toEqual({ low: 43, high: 52 });
  });
  it("adds ~10% for a 4K encode and doubles when RIFE has doubled the frames first", () => {
    const hd = toggleCostMinutes(12, "upscale", { upscaleTarget: "1080p" });
    const uhd = toggleCostMinutes(12, "upscale", { upscaleTarget: "2160p" });
    expect(uhd.high).toBeGreaterThan(hd.high);
    expect(uhd.high).toBeLessThanOrEqual(Math.ceil(hd.high * 1.11));
    expect(toggleCostMinutes(12, "upscale", { rife: true, outputFps: 48 }).low).toBeGreaterThanOrEqual(2 * hd.low);
  });
  it("charges RIFE for the extra upscale frames it causes", () => {
    const alone = toggleCostMinutes(12, "rife");
    const withUpscale = toggleCostMinutes(12, "rife", { upscale: true });
    expect(withUpscale.low).toBeGreaterThan(alone.high);
  });
  it("scales with frame area and is zero for zero segments", () => {
    expect(toggleCostMinutes(12, "upscale", { frame: { width: 1024, height: 576 } }).high).toBeLessThan(30);
    expect(toggleCostMinutes(0, "upscale")).toEqual({ low: 0, high: 0 });
  });
});

describe("estimateRenderPhases", () => {
  it("splits segment denoising from the one finishing pass over the stitched video", () => {
    const p = estimateRenderPhases(12, { rife: false, upscale: true });
    expect(p.segments).toEqual({ low: 21, high: 32 });
    expect(p.finishing).toEqual({ low: 43, high: 52 });
    expect(p.total).toEqual({ low: 64, high: 84 });
  });
  it("has no finishing phase when both toggles are off", () => {
    expect(estimateRenderPhases(6, { rife: false, upscale: false }).finishing).toEqual({ low: 0, high: 0 });
  });
});
