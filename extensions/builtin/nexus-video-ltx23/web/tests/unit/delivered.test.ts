import { describe, expect, it } from "vitest";
import {
  NAMED_TARGETS,
  activeTarget,
  aspectPatch,
  classDims,
  deliveredChoice,
  deliveredClassOf,
  deliveredPatch,
  exactPatch,
  fitEdges,
  fitMismatch,
  fitPercentLabel,
  isUpscaled,
  ratioPatch,
  targetPatch,
  validateDelivered,
} from "../../src/studio/domain/delivered";
import { resolveFrame } from "../../src/studio/domain/frame";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";

describe("classDims", () => {
  it.each([
    [16 / 9, 1080, 1920, 1080],
    [9 / 16, 1080, 1080, 1920],
    [16 / 9, 1440, 2560, 1440],
    [9 / 16, 1440, 1440, 2560],
    [4 / 5, 1080, 1080, 1350],
    [1, 1080, 1080, 1080],
  ])("ratio %d at short side %i -> %ix%i", (ratio, short, w, h) => {
    expect(classDims(ratio, short)).toEqual({ width: w, height: h });
  });
  it("keeps the long side within 2560 for extreme ratios", () => {
    const dims = classDims(21 / 9, 1440);
    expect(Math.max(dims.width, dims.height)).toBeLessThanOrEqual(2560);
    expect(dims.width % 2).toBe(0);
    expect(dims.height % 2).toBe(0);
  });
});

describe("validateDelivered", () => {
  it.each([
    [1280, 720],
    [1440, 2560],
    [2560, 1440],
    [256, 256],
  ])("accepts %ix%i", (w, h) => {
    expect(validateDelivered(w, h)).toBeNull();
  });
  it("names the limit each bad size breaks", () => {
    expect(validateDelivered(3840, 2160)).toContain("1440 on the short side");
    expect(validateDelivered(1281, 720)).toContain("Width must be an even");
    expect(validateDelivered(1280, 721)).toContain("Height must be an even");
    expect(validateDelivered(200, 400)).toContain("256");
    expect(validateDelivered(1000, 2600)).toContain("2560");
  });
  it("is orientation-aware about which side is short", () => {
    expect(validateDelivered(1800, 3000)).toContain("(Width)");
    expect(validateDelivered(3000, 1800)).toContain("(Height)");
  });
});

describe("fitMismatch", () => {
  it("trims top and bottom for 1536x896 to 1920x1080", () => {
    const fit = fitMismatch({ width: 1536, height: 896 }, { width: 1920, height: 1080 });
    expect(fit?.axis).toBe("top-bottom");
    expect(fitPercentLabel(fit?.fraction ?? 0)).toBe("3.6%");
  });
  it("trims the sides for 896x1536 to 1080x1920", () => {
    const fit = fitMismatch({ width: 896, height: 1536 }, { width: 1080, height: 1920 });
    expect(fit?.axis).toBe("sides");
    expect(fitPercentLabel(fit?.fraction ?? 0)).toBe("3.6%");
  });
  it("is null when the shapes agree", () => {
    expect(fitMismatch({ width: 1024, height: 1280 }, { width: 1440, height: 1800 })).toBeNull();
    expect(fitMismatch({ width: 1536, height: 896 }, { width: 1536, height: 896 })).toBeNull();
  });
  it("draws Pad bars on the axis opposite the trim", () => {
    const fit = fitMismatch({ width: 896, height: 1536 }, { width: 1080, height: 1920 });
    expect(fit && fitEdges(fit, "trim")).toBe("sides");
    expect(fit && fitEdges(fit, "pad")).toBe("top-bottom");
  });
});

describe("isUpscaled", () => {
  it("compares short sides", () => {
    expect(isUpscaled({ width: 1536, height: 896 }, { width: 1920, height: 1080 })).toBe(true);
    expect(isUpscaled({ width: 1536, height: 896 }, { width: 1280, height: 720 })).toBe(false);
    expect(isUpscaled({ width: 1536, height: 896 }, { width: 1536, height: 896 })).toBe(false);
  });
});

describe("delivered choice and patches", () => {
  const s = DEFAULT_STUDIO_STATE;
  it("reads Native, class and Exact from the state", () => {
    expect(deliveredChoice(s)).toBe("native");
    expect(deliveredChoice({ ...s, upscale: true, upscaleTarget: "1440p" })).toBe("1440p");
    expect(deliveredChoice({ ...s, upscale: true, deliveredExact: true })).toBe("exact");
  });
  it("Exact starts from the size currently delivered", () => {
    expect(deliveredPatch("exact", { width: 1536, height: 896 })).toMatchObject({
      upscale: true,
      deliveredExact: true,
      exactWidth: 1536,
      exactHeight: 896,
    });
    expect(deliveredPatch("native", { width: 1, height: 1 })).toEqual({ upscale: false, deliveredExact: false });
    expect(deliveredPatch("1440p", { width: 1, height: 1 })).toMatchObject({ upscale: true, upscaleTarget: "1440p" });
  });
  it("a named target sets aspect, tier and delivered size together", () => {
    const shorts = NAMED_TARGETS[0];
    expect(shorts && targetPatch(shorts)).toEqual({
      aspect: "9:16",
      tier: "standard",
      upscale: true,
      upscaleTarget: "1080p",
      deliveredExact: false,
    });
  });
  it("a target deselects when any field it set changes and the values stay", () => {
    const shorts = NAMED_TARGETS[0];
    const picked = { ...s, ...(shorts ? targetPatch(shorts) : {}) };
    expect(activeTarget(picked as typeof s)).toBe("shorts");
    expect(activeTarget({ ...picked, tier: "draft" } as typeof s)).toBeNull();
    expect(activeTarget({ ...picked, upscaleTarget: "1440p" } as typeof s)).toBeNull();
    expect(activeTarget({ ...picked, aspect: "16:9" } as typeof s)).toBe("youtube");
    expect(activeTarget({ ...picked, aspect: "1:1" } as typeof s)).toBeNull();
    expect(activeTarget({ ...picked, deliveredExact: true } as typeof s)).toBeNull();
  });
  it("Exact W and H recompute the aspect: a preset when it matches, else Custom", () => {
    expect(exactPatch(1920, 1080)).toMatchObject({ aspect: "16:9", exactWidth: 1920, exactHeight: 1080 });
    expect(exactPatch(1440, 1800)).toMatchObject({ aspect: "custom", customRatio: { w: 4, h: 5 } });
  });
  it("Custom starts from the current shape without resetting an existing ratio", () => {
    const frame = resolveFrame("9:16", "standard");
    expect(aspectPatch(s, "custom", frame, null)).toMatchObject({ aspect: "custom", customRatio: { w: 9, h: 16 } });
    const already = { ...s, aspect: "custom" as const };
    expect(aspectPatch(already, "custom", resolveFrame("custom", "standard"), null).customRatio).toBeUndefined();
  });
  it("editing the ratio moves an Exact size at its short side", () => {
    const exact = { deliveredExact: true, exactWidth: 1920, exactHeight: 1080 };
    expect(ratioPatch(exact, { w: 4, h: 5 })).toMatchObject({ aspect: "custom", exactWidth: 1080, exactHeight: 1350 });
    expect(ratioPatch({ ...exact, deliveredExact: false }, { w: 4, h: 5 }).exactWidth).toBeUndefined();
  });
  it("picking an aspect while Exact keeps the short side", () => {
    const exact = { ...s, deliveredExact: true, exactWidth: 1920, exactHeight: 1080 };
    expect(aspectPatch(exact, "9:16", resolveFrame("16:9", "standard"), null)).toMatchObject({
      aspect: "9:16",
      exactWidth: 1080,
      exactHeight: 1920,
    });
  });
  it("classifies a delivered size by its short side", () => {
    expect(deliveredClassOf({ width: 1920, height: 1080 })).toBe("1080p");
    expect(deliveredClassOf({ width: 1800, height: 1350 })).toBe("1440p");
  });
});
