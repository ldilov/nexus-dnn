import { describe, expect, it } from "vitest";
import {
  FRAME_ASPECTS,
  FRAME_PRESETS,
  MAX_FRAME_AREA,
  coverCrop,
  nearestAspect,
  resolveFrame,
} from "../../src/studio/domain/frame";

describe("FRAME_PRESETS", () => {
  it("matches the C7 table", () => {
    expect(FRAME_PRESETS).toEqual({
      "16:9": { standard: { width: 1536, height: 896 }, draft: { width: 1024, height: 576 } },
      "9:16": { standard: { width: 896, height: 1536 }, draft: { width: 576, height: 1024 } },
      "1:1": { standard: { width: 1152, height: 1152 }, draft: { width: 768, height: 768 } },
      "4:3": { standard: { width: 1344, height: 1024 }, draft: { width: 896, height: 704 } },
      "3:4": { standard: { width: 1024, height: 1344 }, draft: { width: 704, height: 896 } },
      "21:9": { standard: { width: 1792, height: 768 }, draft: { width: 1216, height: 512 } },
    });
    expect(FRAME_ASPECTS).toEqual(["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"]);
  });
  it("keeps every preset on the 64 grid and within the area budget", () => {
    expect(MAX_FRAME_AREA).toBe(1_376_256);
    for (const aspect of FRAME_ASPECTS) {
      for (const dims of Object.values(FRAME_PRESETS[aspect])) {
        expect(dims.width % 64).toBe(0);
        expect(dims.height % 64).toBe(0);
        expect(dims.width * dims.height).toBeLessThanOrEqual(MAX_FRAME_AREA);
      }
    }
  });
});

describe("nearestAspect", () => {
  it.each([
    [{ width: 1920, height: 1080 }, "16:9"],
    [{ width: 1536, height: 896 }, "16:9"],
    [{ width: 1080, height: 1920 }, "9:16"],
    [{ width: 1000, height: 1000 }, "1:1"],
    [{ width: 1024, height: 768 }, "4:3"],
    [{ width: 3000, height: 4000 }, "3:4"],
    [{ width: 2560, height: 1080 }, "21:9"],
    [{ width: 4000, height: 1000 }, "21:9"],
    [{ width: 1000, height: 4000 }, "9:16"],
  ] as const)("maps %o to %s by log-aspect distance", (dims, aspect) => {
    expect(nearestAspect(dims)).toBe(aspect);
  });
  it("falls back to 16:9 without usable dims", () => {
    expect(nearestAspect(null)).toBe("16:9");
    expect(nearestAspect(undefined)).toBe("16:9");
    expect(nearestAspect({ width: 0, height: 900 })).toBe("16:9");
    expect(nearestAspect({ width: Number.NaN, height: 900 })).toBe("16:9");
  });
});

describe("resolveFrame", () => {
  it("defaults to profile D 16:9 standard with no image", () => {
    expect(resolveFrame("auto", "standard", null)).toEqual({
      aspect: "16:9",
      tier: "standard",
      auto: true,
      width: 1536,
      height: 896,
    });
  });
  it("auto follows the source image and the tier", () => {
    expect(resolveFrame("auto", "standard", { width: 1080, height: 1920 })).toMatchObject({
      aspect: "9:16",
      width: 896,
      height: 1536,
      auto: true,
    });
    expect(resolveFrame("auto", "draft", { width: 1080, height: 1920 })).toMatchObject({ width: 576, height: 1024 });
  });
  it("an explicit aspect ignores the image", () => {
    expect(resolveFrame("21:9", "draft", { width: 1080, height: 1920 })).toEqual({
      aspect: "21:9",
      tier: "draft",
      auto: false,
      width: 1216,
      height: 512,
    });
  });
});

describe("coverCrop", () => {
  it("reports no crop when the image matches the frame", () => {
    expect(coverCrop({ width: 1536, height: 896 }, { width: 3072, height: 1792 })).toEqual({ axis: null, percent: 0 });
  });
  it("trims the sides of a wider image", () => {
    expect(coverCrop({ width: 1152, height: 1152 }, { width: 1920, height: 1080 })).toEqual({
      axis: "sides",
      percent: 44,
    });
  });
  it("trims top and bottom of a taller image", () => {
    expect(coverCrop({ width: 1536, height: 896 }, { width: 1080, height: 1920 })).toEqual({
      axis: "top-bottom",
      percent: 67,
    });
  });
  it("is silent without usable source dims", () => {
    expect(coverCrop({ width: 1536, height: 896 }, null)).toEqual({ axis: null, percent: 0 });
  });
});
