import { describe, expect, it } from "vitest";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";
import { sanitizeState } from "../../src/studio/domain/sanitize";
import { MAX_SEED, isValidSeed, parseSeed, randomSeed, seedForSubmit } from "../../src/studio/domain/seed";

describe("randomSeed", () => {
  it("maps [0, 1) onto every integer in [0, MAX_SEED]", () => {
    expect(randomSeed(() => 0)).toBe(0);
    expect(randomSeed(() => 0.999999999999)).toBe(MAX_SEED);
    expect(randomSeed(() => 0.5)).toBe(Math.floor(0.5 * (MAX_SEED + 1)));
  });
  it("stays in range for hostile generators", () => {
    for (const r of [1, 7, -3, Number.NaN, Number.POSITIVE_INFINITY]) {
      const seed = randomSeed(() => r);
      expect(isValidSeed(seed)).toBe(true);
    }
  });
  it("draws valid integers from Math.random", () => {
    for (let i = 0; i < 200; i += 1) expect(isValidSeed(randomSeed())).toBe(true);
  });
});

describe("parseSeed", () => {
  it("accepts whole numbers in range only", () => {
    expect(parseSeed(" 42 ")).toBe(42);
    expect(parseSeed("0")).toBe(0);
    expect(parseSeed(String(MAX_SEED))).toBe(MAX_SEED);
    for (const bad of ["", "-1", "1.5", "1e3", "abc", String(MAX_SEED + 1)]) expect(parseSeed(bad)).toBeNull();
  });
});

describe("seedForSubmit", () => {
  it("keeps the chosen seed in keep mode", () => {
    expect(seedForSubmit({ seed: 1234, seedMode: "keep" }, () => 0.5)).toBe(1234);
    expect(seedForSubmit({ seed: -5, seedMode: "keep" })).toBe(0);
  });
  it("draws a fresh seed in new mode, ignoring the stored one", () => {
    expect(seedForSubmit({ seed: 1234, seedMode: "new" }, () => 0)).toBe(0);
    expect(seedForSubmit({ seed: 1234, seedMode: "new" }, () => 0.25)).toBe(Math.floor(0.25 * (MAX_SEED + 1)));
  });
});

describe("sanitizeState seed fields", () => {
  it("defaults seedMode to keep and rejects unknown modes or out-of-range seeds", () => {
    expect(DEFAULT_STUDIO_STATE.seedMode).toBe("keep");
    expect(sanitizeState({ seedMode: "new", seed: 7 })).toMatchObject({ seedMode: "new", seed: 7 });
    expect(sanitizeState({ seedMode: "always", seed: MAX_SEED + 1 })).toMatchObject({ seedMode: "keep", seed: 42 });
    expect(sanitizeState({ seed: 3.5 }).seed).toBe(42);
  });
});
