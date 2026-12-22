import { describe, expect, it } from "vitest";
import { composePlan, runEstimate } from "../../src/studio/compose_model";
import { RECIPE_COPY, RECIPE_ORDER, effectiveSeamMode, joinCarryPhrase, recipeOf, recipePatch, snapContextFrames } from "../../src/studio/domain/join";
import { estimateRenderPhases, extendCostMinutes } from "../../src/studio/domain/length";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";
import { sanitizeState } from "../../src/studio/domain/sanitize";
import type { RenderRun } from "../../src/api";

describe("snapContextFrames", () => {
  it.each([
    [73, 73],
    [9, 9],
    [97, 97],
    [0, 9],
    [-40, 9],
    [500, 97],
    [30, 33],
    [28, 25],
    [72.4, 73],
  ])("snaps %d to %d", (input, expected) => {
    expect(snapContextFrames(input)).toBe(expected);
  });

  it("keeps every result on the (C-1) % 8 == 0 grid inside 9..97", () => {
    for (let v = -5; v <= 110; v += 1) {
      const c = snapContextFrames(v);
      expect((c - 1) % 8).toBe(0);
      expect(c).toBeGreaterThanOrEqual(9);
      expect(c).toBeLessThanOrEqual(97);
    }
  });

  it("falls back for non-numbers", () => {
    expect(snapContextFrames("73")).toBe(73);
    expect(snapContextFrames(Number.NaN, 41)).toBe(41);
    expect(snapContextFrames(undefined, 17)).toBe(17);
  });
});

describe("join state", () => {
  it("defaults new compositions to extend with 73 context frames", () => {
    expect(DEFAULT_STUDIO_STATE.joinMode).toBe("extend");
    expect(DEFAULT_STUDIO_STATE.extendContextFrames).toBe(73);
  });

  it("defaults to the X1t recipe and sanitizes tiling", () => {
    expect(DEFAULT_STUDIO_STATE.extendContextTiling).toBe("temporal");
    expect(recipeOf(DEFAULT_STUDIO_STATE)).toBe("x1t");
    expect(sanitizeState({}).extendContextTiling).toBe("temporal");
    expect(sanitizeState({ extendContextTiling: "diagonal" }).extendContextTiling).toBe("temporal");
    expect(sanitizeState({ extendContextTiling: "width" }).extendContextTiling).toBe("width");
  });

  it("maps recipes to state patches and back", () => {
    expect(recipePatch("x1")).toEqual({ joinMode: "extend", extendContextTiling: "width" });
    expect(recipePatch("x1t")).toEqual({ joinMode: "extend", extendContextTiling: "temporal" });
    expect(recipePatch("handoff").joinMode).toBe("handoff");
    for (const id of ["x1t", "x1", "handoff"] as const) expect(recipeOf({ ...DEFAULT_STUDIO_STATE, ...recipePatch(id) })).toBe(id);
  });

  it("whitelists the join mode and snaps stored context frames", () => {
    const s = sanitizeState({ joinMode: "weave", extendContextFrames: 50 });
    expect(s.joinMode).toBe("extend");
    expect(s.extendContextFrames).toBe(49);
    expect(sanitizeState({ joinMode: "handoff" }).joinMode).toBe("handoff");
  });

  it("forces a cut seam under extend and keeps the stored seam for handoff", () => {
    expect(effectiveSeamMode({ joinMode: "extend", seamMode: "rife_bridge" })).toBe("cut");
    expect(effectiveSeamMode({ joinMode: "handoff", seamMode: "rife_bridge" })).toBe("rife_bridge");
  });
});

describe("extend ETA surcharge", () => {
  const base = { rife: false, upscale: false };

  it("costs nothing on a single segment", () => {
    expect(estimateRenderPhases(1, { ...base, joinMode: "extend" })).toEqual(estimateRenderPhases(1, { ...base, joinMode: "handoff" }));
    expect(extendCostMinutes(1)).toEqual({ low: 0, high: 0 });
  });

  it("adds 25-50% per segment after the first, only in extend mode", () => {
    const handoff = estimateRenderPhases(4, { ...base, joinMode: "handoff" });
    const extend = estimateRenderPhases(4, { ...base, joinMode: "extend" });
    expect(estimateRenderPhases(4, base)).toEqual(handoff);
    expect(extend.total.low).toBeGreaterThan(handoff.total.low);
    expect(extend.total.high).toBeGreaterThan(handoff.total.high);
    expect(extend.finishing).toEqual(handoff.finishing);
    expect(extendCostMinutes(4)).toEqual({ low: 1, high: 4 });
  });

  it("feeds the compose plan and the monitored run's own join mode", () => {
    const state = { ...DEFAULT_STUDIO_STATE, durationSeconds: 20 };
    const extend = composePlan(state, null);
    const handoff = composePlan({ ...state, joinMode: "handoff" }, null);
    expect(extend.segmentMs).toBeGreaterThan(handoff.segmentMs);
    const run = { segment_count: 4, width: 1536, height: 896, output_fps: 24 } as RenderRun;
    const legacy = runEstimate(run, null);
    const extendRun = runEstimate({ ...run, request: { advanced: { join_mode: "extend" } } } as RenderRun, null);
    expect(legacy.segmentMs).toBe(handoff.segmentMs);
    expect(extendRun.segmentMs).toBeGreaterThan(legacy.segmentMs);
  });
});

describe("joinCarryPhrase", () => {
  it("names the extend context in seconds at the base frame rate", () => {
    expect(joinCarryPhrase("extend", 73)).toBe("continuing from the last ~3 s of the previous range");
    expect(joinCarryPhrase("extend", 97)).toBe("continuing from the last ~4 s of the previous range");
  });

  it("keeps a decimal for sub-second context", () => {
    expect(joinCarryPhrase("extend", 9)).toBe("continuing from the last ~0.4 s of the previous range");
  });

  it("describes a handoff as a last-frame restart regardless of context", () => {
    expect(joinCarryPhrase("handoff", 73)).toBe("starting from the last frame of the previous range");
  });
});

describe("recipe copy", () => {
  it("labels the three recipes Best, Balanced and Fast with the default first", () => {
    expect(RECIPE_ORDER.map((id) => RECIPE_COPY[id].label)).toEqual(["Best (default)", "Balanced (less VRAM)", "Fast (may drift)"]);
    expect(RECIPE_ORDER[0]).toBe("x1t");
    expect(recipeOf(DEFAULT_STUDIO_STATE)).toBe(RECIPE_ORDER[0]);
  });
  it("never shows a codename and only Best carries the VRAM hint", () => {
    for (const id of RECIPE_ORDER) {
      const { label, gloss, hint } = RECIPE_COPY[id];
      expect(`${label} ${gloss} ${hint ?? ""}`).not.toMatch(/x1|handoff|extend|profile d|segment|clip/i);
    }
    expect(RECIPE_COPY.x1t.hint).toMatch(/VRAM/);
    expect(RECIPE_COPY.x1.hint).toBeUndefined();
    expect(RECIPE_COPY.handoff.hint).toBeUndefined();
  });
});

describe("attention backend sanitize", () => {
  it("defaults to native and rejects unknown values", () => {
    expect(sanitizeState({}).attentionBackend).toBe("native");
    expect(sanitizeState({ generateAudio: "yes", refineMode: "ultra" })).toMatchObject({ generateAudio: false, refineMode: "standard" });
    expect(sanitizeState({ attentionBackend: "flash" }).attentionBackend).toBe("native");
    expect(sanitizeState({ attentionBackend: "sage" }).attentionBackend).toBe("sage");
    expect(sanitizeState({ attentionBackend: "sage_refine" }).attentionBackend).toBe("sage_refine");
    expect(sanitizeState({ attentionBackend: "sol_refine" }).attentionBackend).toBe("sol_refine");
  });
});
