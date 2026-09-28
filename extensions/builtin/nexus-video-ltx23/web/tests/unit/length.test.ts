import { describe, expect, it } from "vitest";
import {
  BASE_FPS,
  FRAMES_PER_SEGMENT,
  LENGTH_PRESETS_S,
  SEGMENT_SECONDS,
  deriveSegments,
  estimateRenderMinutes,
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
  it("scales 7 to 8.5 min per segment", () => {
    expect(estimateRenderMinutes(2, { rife: false, upscale: false })).toEqual({ low: 14, high: 17 });
  });
  it("adds a surcharge for rife and upscale", () => {
    const base = estimateRenderMinutes(4, { rife: false, upscale: false });
    const rife = estimateRenderMinutes(4, { rife: true, upscale: false });
    const both = estimateRenderMinutes(4, { rife: true, upscale: true });
    expect(rife.low).toBeGreaterThan(base.low);
    expect(both.high).toBeGreaterThan(rife.high);
  });
  it("returns zero for zero segments", () => {
    expect(estimateRenderMinutes(0, { rife: false, upscale: false })).toEqual({ low: 0, high: 0 });
  });
});
