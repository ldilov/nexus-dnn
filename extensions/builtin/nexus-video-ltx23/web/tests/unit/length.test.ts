import { describe, expect, it } from "vitest";
import {
  BASE_FPS,
  FRAMES_PER_SEGMENT,
  LENGTH_PRESETS_S,
  SEGMENT_SECONDS,
  collapseRanges,
  deriveSegments,
  estimateRenderMinutes,
  ESRGAN_MIN_FACTOR,
  enlargementFactor,
  estimateRenderPhases,
  formatSeconds,
  frameAreaScale,
  parseLengthInput,
  partFrames,
  rangesFromDurations,
  rangesOfSegments,
  resumeClock,
  toggleCostMinutes,
  weightedSegmentCount,
} from "../../src/studio/domain/length";

describe("length constants", () => {
  it("exposes the profile D segment geometry", () => {
    expect(SEGMENT_SECONDS).toBe(5);
    expect(FRAMES_PER_SEGMENT).toBe(121);
    expect(BASE_FPS).toBe(24);
    expect([...LENGTH_PRESETS_S]).toEqual([3, 5, 10, 20, 30, 60]);
  });
});

describe("deriveSegments", () => {
  it("plans ranges of at most 5 s with a shorter final remainder", () => {
    expect(deriveSegments(10)).toMatchObject({ segmentCount: 2, totalFrames: 240, actualSeconds: 10 });
    expect(deriveSegments(11).segmentCount).toBe(3);
    expect(deriveSegments(60).segmentCount).toBe(12);
  });
  it("delivers exactly the requested seconds: 12 s is 5/5/2 with 121/121/49 frames and 288 total", () => {
    const plan = deriveSegments(12);
    expect(plan.ranges.map((r) => r.seconds)).toEqual([5, 5, 2]);
    expect(plan.ranges.map((r) => r.frames)).toEqual([121, 121, 49]);
    expect(plan.totalFrames).toBe(288);
    expect(plan.actualSeconds).toBe(12);
  });
  it("keeps 5 s to one 121-frame range and 10 s to two", () => {
    expect(deriveSegments(5).ranges.map((r) => r.frames)).toEqual([121]);
    expect(deriveSegments(5).totalFrames).toBe(120);
    expect(deriveSegments(10).ranges.map((r) => r.frames)).toEqual([121, 121]);
  });
  it("labels each range in m:ss with an en dash and a spoken aria label", () => {
    const plan = deriveSegments(12);
    expect(plan.ranges.map((r) => r.label)).toEqual(["0:00–0:05", "0:05–0:10", "0:10–0:12"]);
    expect(plan.ranges[1]?.ariaLabel).toBe("5 to 10 seconds");
    expect(deriveSegments(65).ranges[12]?.label).toBe("1:00–1:05");
  });
  it("keeps a sub-5 s request as one short range: 3 s is 73 frames, 72 delivered", () => {
    const plan = deriveSegments(3);
    expect(plan.ranges.map((r) => [r.seconds, r.frames])).toEqual([[3, 73]]);
    expect(plan).toMatchObject({ segmentCount: 1, totalFrames: 72, actualSeconds: 3 });
    expect(deriveSegments(1).ranges.map((r) => r.frames)).toEqual([25]);
  });
  it("clamps below 1 s to one 1 s range", () => {
    expect(deriveSegments(0).actualSeconds).toBe(1);
    expect(deriveSegments(0).segmentCount).toBe(1);
    expect(deriveSegments(-3).segmentCount).toBe(1);
    expect(deriveSegments(Number.NaN).segmentCount).toBe(1);
  });
  it("clamps above 300 s to 60 ranges", () => {
    expect(deriveSegments(301).segmentCount).toBe(60);
    expect(deriveSegments(9999).segmentCount).toBe(60);
  });
  it("rounds a fractional request to whole seconds", () => {
    expect(deriveSegments(12.4).actualSeconds).toBe(12);
    expect(deriveSegments(12.6).actualSeconds).toBe(13);
  });
});

describe("partFrames", () => {
  it.each([
    [5, 121],
    [4, 97],
    [3, 73],
    [2, 49],
    [1, 25],
  ])("%d s renders %d frames (next 8n+1)", (seconds, frames) => {
    expect(partFrames(seconds)).toBe(frames);
  });
});

describe("range helpers", () => {
  it("weights a 2 s remainder by its frame share of a full range", () => {
    expect(weightedSegmentCount(deriveSegments(60).ranges)).toBe(12);
    expect(weightedSegmentCount(deriveSegments(12).ranges)).toBeCloseTo((121 + 121 + 49) / 121, 6);
  });
  it("collapses beyond four ranges to first, last and the hidden count", () => {
    const four = deriveSegments(20).ranges;
    expect(collapseRanges(four)).toEqual({ visible: four, hidden: 0 });
    const many = deriveSegments(47).ranges;
    const { visible, hidden } = collapseRanges(many);
    expect(visible.map((r) => r.label)).toEqual(["0:00–0:05", "0:45–0:47"]);
    expect(hidden).toBe(8);
  });
  it("orders a stored run's segments by index and finds the resume clock", () => {
    const stored = [
      { index: 1, duration_seconds: 5 },
      { index: 0, duration_seconds: 5 },
      { index: 2, duration_seconds: 2 },
    ];
    expect(rangesOfSegments(stored).map((r) => r.label)).toEqual(["0:00–0:05", "0:05–0:10", "0:10–0:12"]);
    expect(resumeClock([5, 5, 2], 1)).toBe("0:05");
    expect(resumeClock([5, 5, 2], 3)).toBe("0:12");
    expect(rangesFromDurations([5, 5]).map((r) => r.startLabel)).toEqual(["0:00", "0:05"]);
  });
});

describe("parseLengthInput", () => {
  it("accepts whole seconds and rounds fractions", () => {
    expect(parseLengthInput("12", 5)).toEqual({ value: 12, note: null });
    expect(parseLengthInput(" 12.4 ", 5)).toEqual({ value: 12, note: null });
  });
  it("clamps with a stated reason", () => {
    expect(parseLengthInput("3", 10)).toEqual({ value: 3, note: null });
    expect(parseLengthInput("0", 10)).toEqual({ value: 1, note: "Shortest length is 1 s." });
    expect(parseLengthInput("999", 10)).toEqual({ value: 300, note: "Longest length is 300 s." });
  });
  it("keeps the current length for blank or non-numeric input", () => {
    expect(parseLengthInput("", 10).value).toBe(10);
    expect(parseLengthInput("abc", 10).note).toMatch(/whole seconds/);
  });
});

describe("frame-weighted ETA", () => {
  const off = { rife: false, upscale: false };
  it("prices a 12 s video between 10 s and 15 s, not as three full ranges", () => {
    const eta = (s: number) => {
      const plan = deriveSegments(s);
      return estimateRenderPhases(plan.segmentCount, { ...off, weightedSegments: plan.weightedSegments }).total;
    };
    expect(eta(12).high).toBeGreaterThan(eta(10).high);
    expect(eta(12).high).toBeLessThan(eta(15).high);
  });
  it("leaves whole-range lengths unchanged", () => {
    const plan = deriveSegments(60);
    expect(estimateRenderPhases(12, { ...off, weightedSegments: plan.weightedSegments })).toEqual(estimateRenderPhases(12, off));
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
  it("adds ~10% for a 4K encode; ESRGAN cost does not depend on RIFE fps", () => {
    const hd = toggleCostMinutes(12, "upscale", { upscaleTarget: "1080p" });
    const uhd = toggleCostMinutes(12, "upscale", { upscaleTarget: "2160p" });
    expect(uhd.high).toBeGreaterThan(hd.high);
    expect(uhd.high).toBeLessThanOrEqual(Math.ceil(hd.high * 1.11));
    expect(toggleCostMinutes(12, "upscale", { rife: true, outputFps: 48 })).toEqual(hd);
    expect(toggleCostMinutes(12, "upscale", { rife: true, outputFps: 60 })).toEqual(hd);
  });
  it("does not charge RIFE for the upscale: it runs on base-fps frames first", () => {
    const alone = toggleCostMinutes(12, "rife");
    expect(toggleCostMinutes(12, "rife", { upscale: true })).toEqual(alone);
  });
  it("prices a sub-1.5x delivered size as a Lanczos resize, near zero", () => {
    const frame = { width: 896, height: 1536 };
    const delivered = { width: 1080, height: 1920 };
    expect(enlargementFactor(frame, delivered)).toBeLessThan(ESRGAN_MIN_FACTOR);
    const cost = toggleCostMinutes(1, "upscale", { frame, delivered, rife: true, outputFps: 48 });
    expect(cost.low).toBe(0);
    expect(cost.high).toBeLessThanOrEqual(1);
  });
  it("prices >= 1.5x as ESRGAN over base-fps frames, independent of RIFE fps", () => {
    const frame = { width: 896, height: 1536 };
    const delivered = { width: 1440, height: 2560 };
    expect(enlargementFactor(frame, delivered)).toBeGreaterThanOrEqual(ESRGAN_MIN_FACTOR);
    const plain = toggleCostMinutes(12, "upscale", { frame, delivered });
    expect(plain.low).toBeGreaterThan(30);
    expect(toggleCostMinutes(12, "upscale", { frame, delivered, rife: true, outputFps: 48 })).toEqual(plain);
    expect(toggleCostMinutes(12, "upscale", { frame, delivered, rife: true, outputFps: 60 })).toEqual(plain);
  });
  it("scales RIFE with the delivered pixel area once upscaled", () => {
    const frame = { width: 896, height: 1536 };
    const native = toggleCostMinutes(60, "rife", { frame });
    const delivered = toggleCostMinutes(60, "rife", { frame, delivered: { width: 1440, height: 2560 }, upscale: true });
    expect(delivered.high).toBeGreaterThan(native.high);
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

describe("formatSeconds", () => {
  it("drops the decimal for whole seconds only", () => {
    expect(formatSeconds(10)).toBe("10 s");
    expect(formatSeconds(12)).toBe("12 s");
    expect(formatSeconds(5.5)).toBe("5.5 s");
  });
});
