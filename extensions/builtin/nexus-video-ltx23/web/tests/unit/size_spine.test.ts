import { describe, expect, it } from "vitest";
import {
  aspectOptions,
  fitNotice,
  resultChips,
  resultSentence,
  scaleNote,
  tierOptions,
} from "../../src/studio/components/frame_model";
import { buildLtx25Request } from "../../src/studio/domain/build_request";
import { NAMED_TARGETS, targetPatch } from "../../src/studio/domain/delivered";
import {
  MAX_FRAME_AREA,
  customRenderDims,
  presetForRatio,
  reduceRatio,
  resolveFrame,
  validateRatio,
} from "../../src/studio/domain/frame";
import { computeOutputSpec } from "../../src/studio/domain/output";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";
import { frameChoiceFor, requestToStudioState } from "../../src/studio/domain/reverse_request";
import { sanitizeState } from "../../src/studio/domain/sanitize";
import type { StudioState } from "../../src/studio/domain/types";

const withTarget = (id: "shorts" | "youtube"): StudioState => {
  const t = NAMED_TARGETS.find((n) => n.id === id);
  return { ...DEFAULT_STUDIO_STATE, ...(t ? targetPatch(t) : {}) } as StudioState;
};

describe("custom aspect render size", () => {
  it("4:5 renders 1024x1280 (grid, budget, zero ratio error)", () => {
    expect(customRenderDims({ w: 4, h: 5 }, "standard")).toEqual({ width: 1024, height: 1280 });
  });
  it("stays on the 64 grid, within the budget and the side range for arbitrary ratios", () => {
    for (const ratio of [{ w: 5, h: 4 }, { w: 7, h: 3 }, { w: 2, h: 7 }, { w: 1, h: 8 }, { w: 13, h: 10 }]) {
      const { width, height } = customRenderDims(ratio, "standard");
      expect(width % 64).toBe(0);
      expect(height % 64).toBe(0);
      expect(width * height).toBeLessThanOrEqual(MAX_FRAME_AREA);
      expect(Math.min(width, height)).toBeGreaterThanOrEqual(256);
      expect(Math.max(width, height)).toBeLessThanOrEqual(2048);
    }
  });
  it("a ratio equal to a preset renders at the preset size", () => {
    expect(customRenderDims({ w: 32, h: 18 }, "standard")).toEqual({ width: 1536, height: 896 });
    expect(presetForRatio(reduceRatio({ w: 1080, h: 1920 }))).toBe("9:16");
  });
  it("draft is smaller than standard", () => {
    const std = customRenderDims({ w: 4, h: 5 }, "standard");
    const draft = customRenderDims({ w: 4, h: 5 }, "draft");
    expect(draft.width * draft.height).toBeLessThan(std.width * std.height);
  });
  it("resolveFrame carries the custom ratio", () => {
    expect(resolveFrame("custom", "standard", null, { w: 4, h: 5 })).toEqual({
      aspect: "custom",
      tier: "standard",
      auto: false,
      width: 1024,
      height: 1280,
    });
  });
  it("validates ratio terms", () => {
    expect(validateRatio(4, 5)).toBeNull();
    expect(validateRatio(0, 5)).toContain("whole numbers");
    expect(validateRatio(1.5, 5)).toContain("whole numbers");
    expect(validateRatio(1000, 1)).toContain("999");
    expect(validateRatio(9, 1)).toContain("8:1");
  });
});

describe("computeOutputSpec with a resolved frame", () => {
  it("YouTube 1080p renders 1536x896 and delivers 1920x1080, upscaled and trimmed top and bottom", () => {
    const s = withTarget("youtube");
    const frame = resolveFrame(s.aspect, s.tier, null, s.customRatio);
    const spec = computeOutputSpec(s, frame);
    expect(spec).toMatchObject({ width: 1920, height: 1080, upscaled: true, render: { width: 1536, height: 896 } });
    expect(spec.fit?.axis).toBe("top-bottom");
  });
  it("Shorts renders 896x1536 and delivers 1080x1920, trimmed at the sides", () => {
    const s = withTarget("shorts");
    const spec = computeOutputSpec(s, resolveFrame(s.aspect, s.tier, null, s.customRatio));
    expect(spec).toMatchObject({ width: 1080, height: 1920, upscaled: true, render: { width: 896, height: 1536 } });
    expect(spec.fit?.axis).toBe("sides");
  });
  it("Exact smaller than the render is a downscale, not an upscale", () => {
    const s: StudioState = { ...DEFAULT_STUDIO_STATE, aspect: "16:9", upscale: true, deliveredExact: true, exactWidth: 1280, exactHeight: 720 };
    const spec = computeOutputSpec(s, resolveFrame(s.aspect, s.tier, null, s.customRatio));
    expect(spec).toMatchObject({ width: 1280, height: 720, upscaled: false });
  });
  it("Native custom 4:5 delivers the render with no fit step", () => {
    const s: StudioState = { ...DEFAULT_STUDIO_STATE, aspect: "custom", customRatio: { w: 4, h: 5 } };
    const spec = computeOutputSpec(s, resolveFrame(s.aspect, s.tier, null, s.customRatio));
    expect(spec).toMatchObject({ width: 1024, height: 1280, upscaled: false, fit: null });
  });
  it("Exact 1440x1800 on a custom 4:5 is upscaled with no trim", () => {
    const s: StudioState = {
      ...DEFAULT_STUDIO_STATE,
      aspect: "custom",
      customRatio: { w: 4, h: 5 },
      upscale: true,
      deliveredExact: true,
      exactWidth: 1440,
      exactHeight: 1800,
    };
    const spec = computeOutputSpec(s, resolveFrame(s.aspect, s.tier, null, s.customRatio));
    expect(spec).toMatchObject({ width: 1440, height: 1800, upscaled: true, fit: null });
  });
});

describe("request wire contract", () => {
  const build = (s: StudioState) => buildLtx25Request({ ...s, prompt: "p", imageArtifactId: "a" }).advanced;
  it("sends output size and fit for a delivered size", () => {
    expect(build({ ...withTarget("youtube"), fitMode: "pad" })).toMatchObject({
      output_width: 1920,
      output_height: 1080,
      fit_mode: "pad",
      upscale_engine: "realesrgan",
      upscale_target: "1080p",
    });
  });
  it("sends exact 1280x720 with trim and no ESRGAN", () => {
    const s: StudioState = { ...DEFAULT_STUDIO_STATE, aspect: "16:9", upscale: true, deliveredExact: true, exactWidth: 1280, exactHeight: 720 };
    expect(build(s)).toMatchObject({ output_width: 1280, output_height: 720, fit_mode: "trim", upscale_engine: "off" });
  });
  it("omits every size field for Native", () => {
    const adv = build(DEFAULT_STUDIO_STATE);
    expect(adv).not.toHaveProperty("output_width");
    expect(adv).not.toHaveProperty("output_height");
    expect(adv).not.toHaveProperty("fit_mode");
  });
  it("never sends a 4K target", () => {
    const legacy = { ...DEFAULT_STUDIO_STATE, upscale: true, upscaleTarget: "2160p" } as unknown as StudioState;
    const adv = build(legacy);
    expect(adv).toMatchObject({ upscale_target: "1440p" });
    expect(Math.min(adv?.output_width ?? 0, adv?.output_height ?? 0)).toBeLessThanOrEqual(1440);
  });
  it("sends the custom render size as width and height", () => {
    const req = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, aspect: "custom", customRatio: { w: 4, h: 5 } });
    expect(req).toMatchObject({ width: 1024, height: 1280 });
  });
});

describe("stored requests come back as the same state", () => {
  const roundTrip = (s: StudioState): StudioState =>
    requestToStudioState(buildLtx25Request({ ...s, prompt: "p", imageArtifactId: "a" }), DEFAULT_STUDIO_STATE);
  it("restores a class delivered size, not Exact", () => {
    expect(roundTrip(withTarget("shorts"))).toMatchObject({
      aspect: "9:16",
      upscale: true,
      upscaleTarget: "1080p",
      deliveredExact: false,
    });
  });
  it("restores an Exact size and the fit choice", () => {
    const s: StudioState = { ...DEFAULT_STUDIO_STATE, aspect: "16:9", upscale: true, deliveredExact: true, exactWidth: 1280, exactHeight: 720, fitMode: "pad" };
    expect(roundTrip(s)).toMatchObject({ deliveredExact: true, exactWidth: 1280, exactHeight: 720, fitMode: "pad" });
  });
  it("restores a custom-ratio render as Custom", () => {
    const s: StudioState = { ...DEFAULT_STUDIO_STATE, aspect: "custom", customRatio: { w: 4, h: 5 } };
    expect(roundTrip(s)).toMatchObject({ aspect: "custom", customRatio: { w: 4, h: 5 }, upscale: false });
    expect(frameChoiceFor({ width: 1024, height: 1280 })).toEqual({ aspect: "custom", tier: "standard", customRatio: { w: 4, h: 5 } });
  });
  it("an old stored request with no size fields loads as a class or Native", () => {
    const old = buildLtx25Request({ ...DEFAULT_STUDIO_STATE, prompt: "p", imageArtifactId: "a", upscale: true });
    const { output_width, output_height, fit_mode, ...advanced } = old.advanced ?? {};
    void output_width;
    void output_height;
    void fit_mode;
    const back = requestToStudioState({ ...old, advanced }, DEFAULT_STUDIO_STATE);
    expect(back).toMatchObject({ upscale: true, deliveredExact: false, fitMode: "trim" });
  });
});

describe("stored UI state", () => {
  it("sanitises a legacy 2160p target to 1440p", () => {
    expect(sanitizeState({ upscale: true, upscaleTarget: "2160p" }).upscaleTarget).toBe("1440p");
  });
  it("drops an undeliverable Exact size and falls back to a class", () => {
    const s = sanitizeState({ upscale: true, deliveredExact: true, exactWidth: 3840, exactHeight: 2160 });
    expect(s).toMatchObject({ deliveredExact: false, exactWidth: 1920, exactHeight: 1080 });
  });
  it("keeps a valid Exact size, ratio and fit", () => {
    const s = sanitizeState({
      upscale: true,
      deliveredExact: true,
      exactWidth: 1440,
      exactHeight: 1800,
      aspect: "custom",
      customRatio: { w: 4, h: 5 },
      fitMode: "pad",
    });
    expect(s).toMatchObject({ deliveredExact: true, exactWidth: 1440, aspect: "custom", customRatio: { w: 4, h: 5 }, fitMode: "pad" });
  });
  it("resets a bad ratio and an unknown fit mode", () => {
    const s = sanitizeState({ aspect: "custom", customRatio: { w: 0, h: 5 }, fitMode: "stretch" });
    expect(s).toMatchObject({ customRatio: DEFAULT_STUDIO_STATE.customRatio, fitMode: "trim" });
  });
});

describe("frame section copy", () => {
  const youtube = () => {
    const s = withTarget("youtube");
    return computeOutputSpec(s, resolveFrame(s.aspect, s.tier, null, s.customRatio));
  };
  it("names the trim axis and percent from the ratios", () => {
    const spec = youtube();
    expect(spec.fit && fitNotice(spec.fit, "trim")).toBe("Trims 3.6% from the top and bottom.");
    const s = withTarget("shorts");
    const shorts = computeOutputSpec(s, resolveFrame(s.aspect, s.tier, null, s.customRatio));
    expect(shorts.fit && fitNotice(shorts.fit, "trim")).toBe("Trims 3.6% from the sides.");
  });
  it("Pad states that nothing is cut", () => {
    const spec = youtube();
    expect(spec.fit && fitNotice(spec.fit, "pad")).toBe("Adds bars, nothing is cut.");
  });
  it("result chips: upscaled plus trims (warn) or padded (idle)", () => {
    const spec = youtube();
    expect(resultChips(spec, "trim")).toEqual([
      { label: "upscaled", dot: null },
      { label: "trims ~3.6%", dot: "warn" },
    ]);
    expect(resultChips(spec, "pad")).toEqual([
      { label: "upscaled", dot: null },
      { label: "padded", dot: "idle" },
    ]);
  });
  it("reads Renders at A x B, delivered at C x D", () => {
    const s = withTarget("shorts");
    const spec = computeOutputSpec(s, resolveFrame(s.aspect, s.tier, null, s.customRatio));
    expect(resultSentence(spec)).toBe("Renders at 896×1536 · delivered at 1080×1920");
  });
  it("states no upscale when the delivered size needs none", () => {
    const s: StudioState = { ...DEFAULT_STUDIO_STATE, aspect: "16:9", upscale: true, deliveredExact: true, exactWidth: 1536, exactHeight: 896 };
    const spec = computeOutputSpec(s, resolveFrame(s.aspect, s.tier, null, s.customRatio));
    expect(scaleNote(spec)).toBe("Renders at this size, no upscale.");
    expect(scaleNote(youtube())).toBeNull();
  });
  it("puts 9:16 in the first chip row next to 16:9 and ends with Custom", () => {
    const labels = aspectOptions(null).map((o) => o.label);
    expect(labels.slice(0, 3)).toEqual(["Match source", "16:9", "9:16"]);
    expect(labels.at(-1)).toBe("Custom");
    expect(aspectOptions({ width: 1080, height: 1920 })[0]?.label).toBe("Match source · 9:16");
  });
  it("shows the render size on each tier chip, custom included", () => {
    expect(tierOptions({ aspect: "9:16", customRatio: { w: 4, h: 5 } }, null).map((o) => o.label)).toEqual([
      "Standard · 896×1536",
      "Draft · 576×1024",
    ]);
    expect(tierOptions({ aspect: "custom", customRatio: { w: 4, h: 5 } }, null)[0]?.label).toBe("Standard · 1024×1280");
  });
});
