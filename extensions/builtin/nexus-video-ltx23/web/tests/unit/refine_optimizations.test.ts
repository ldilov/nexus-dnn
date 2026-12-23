import { describe, expect, it } from "vitest";
import type { RenderRun } from "../../src/api";
import { deliveredSpec, fallbackNotice, readFallbacks } from "../../src/studio/components/run_model";
import { buildLtx25Request } from "../../src/studio/domain/build_request";
import { ATTENTION_BACKENDS } from "../../src/studio/domain/join";
import { STORAGE_KEY, loadStudioState, saveStudioState } from "../../src/studio/domain/persist";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";
import { RECIPE_RESET, isRecommendedRecipe } from "../../src/studio/domain/recommended";
import { requestToStudioState } from "../../src/studio/domain/reverse_request";
import { sanitizeState } from "../../src/studio/domain/sanitize";
import type { AttentionBackend } from "../../src/studio/domain/types";

function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() { return values.size; },
    clear: () => values.clear(),
    getItem: (key) => values.get(key) ?? null,
    key: (index) => [...values.keys()][index] ?? null,
    removeItem: (key) => void values.delete(key),
    setItem: (key, value) => void values.set(key, value),
  };
}

const BACKENDS: readonly AttentionBackend[] = ["native", "sage_refine", "sage", "sol_refine"];

describe("refinement optimization settings", () => {
  it("uses Sol for fresh forms and requests while leaving compilation off", () => {
    expect(DEFAULT_STUDIO_STATE).toMatchObject({ refineCompile: false, attentionBackend: "sol_refine" });
    expect(loadStudioState(memoryStorage())).toEqual(DEFAULT_STUDIO_STATE);
    expect(buildLtx25Request(DEFAULT_STUDIO_STATE).advanced).toMatchObject({
      refine_compile: false,
      attention_backend: "sol_refine",
    });
  });

  it.each(BACKENDS)("round-trips explicit compile values with %s attention", (attentionBackend) => {
    for (const refineCompile of [false, true]) {
      const state = { ...DEFAULT_STUDIO_STATE, refineCompile, attentionBackend };
      const first = buildLtx25Request(state);
      expect(first.advanced).toMatchObject({ refine_compile: refineCompile, attention_backend: attentionBackend });
      const restored = requestToStudioState(first, DEFAULT_STUDIO_STATE);
      expect(restored).toMatchObject({ refineCompile, attentionBackend });
      expect(buildLtx25Request(restored)).toEqual(first);
    }
  });

  it("accepts Sol while preserving existing backend choices", () => {
    expect(ATTENTION_BACKENDS).toEqual(expect.arrayContaining(BACKENDS));
    for (const attentionBackend of BACKENDS) {
      expect(sanitizeState({ attentionBackend }).attentionBackend).toBe(attentionBackend);
    }
    expect(sanitizeState({ attentionBackend: "sol" }).attentionBackend).toBe("native");
  });

  it("keeps older stored forms native without inheriting fresh Sol defaults", () => {
    expect(sanitizeState({})).toMatchObject({ refineCompile: false, attentionBackend: "native" });
    const storage = memoryStorage();
    const older = Object.fromEntries(
      Object.entries(DEFAULT_STUDIO_STATE).filter(([key]) => key !== "attentionBackend" && key !== "refineCompile"),
    );
    storage.setItem(STORAGE_KEY, JSON.stringify(older));
    expect(loadStudioState(storage)).toEqual({ ...DEFAULT_STUDIO_STATE, attentionBackend: "native" });
  });

  it.each([["true"], ["false"], [1], [0], [null], [{}], [[]]])("rejects nonboolean compile setting %j", (refineCompile) => {
    expect(sanitizeState({ refineCompile }).refineCompile).toBe(false);
  });

  it("does not inherit compilation or Sol when loading an older request", () => {
    const fallback = { ...DEFAULT_STUDIO_STATE, refineCompile: true, attentionBackend: "sol_refine" as const };
    const first = buildLtx25Request(DEFAULT_STUDIO_STATE);
    const { refine_compile: _compile, attention_backend: _attention, ...advanced } = first.advanced ?? {};
    const older = { ...first, advanced };
    expect(requestToStudioState(older, fallback)).toMatchObject({ refineCompile: false, attentionBackend: "native" });
    const { advanced: _advanced, ...withoutAdvanced } = older;
    expect(requestToStudioState(withoutAdvanced, fallback)).toMatchObject({ refineCompile: false, attentionBackend: "native" });
  });

  it("resets compilation and alternative attention to the recommended Sol recipe", () => {
    const patches = [
      { refineCompile: true },
      ...BACKENDS.filter((v) => v !== "sol_refine").map((attentionBackend) => ({ attentionBackend })),
    ];
    for (const patch of patches) {
      const custom = { ...DEFAULT_STUDIO_STATE, ...patch };
      expect(isRecommendedRecipe(custom)).toBe(false);
      const reset = { ...custom, ...RECIPE_RESET };
      expect(reset).toMatchObject({ refineCompile: false, attentionBackend: "sol_refine" });
      expect(isRecommendedRecipe(reset)).toBe(true);
    }
  });

  it.each(BACKENDS)("preserves persisted %s choices and loads older forms with compilation off", (attentionBackend) => {
    const storage = memoryStorage();
    const state = { ...DEFAULT_STUDIO_STATE, refineCompile: true, attentionBackend };
    saveStudioState(state, storage);
    expect(loadStudioState(storage)).toEqual(state);
    const older = Object.fromEntries(Object.entries(state).filter(([key]) => key !== "refineCompile"));
    storage.setItem(STORAGE_KEY, JSON.stringify(older));
    expect(loadStudioState(storage)).toMatchObject({ refineCompile: false, attentionBackend });
  });
});

describe("refinement fallback notices", () => {
  const run = {
    width: 1536,
    height: 896,
    base_fps: 24,
    output_fps: 48,
    post_fallbacks: ["compile:eager", "attention:native"],
  } as RenderRun;

  it("explains eager and native fallback without changing requested delivery", () => {
    const notices = readFallbacks(run).map((code) => fallbackNotice(code, run));
    expect(notices).toEqual([
      "Refinement compilation unavailable — using eager execution",
      "Requested attention unavailable — using Native attention",
    ]);
    const requested = { width: 1920, height: 1080, fps: 48 };
    expect(deliveredSpec(run, requested)).toEqual(requested);
  });
});
