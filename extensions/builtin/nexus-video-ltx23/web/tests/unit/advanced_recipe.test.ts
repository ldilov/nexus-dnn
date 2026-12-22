import { describe, expect, it } from "vitest";
import { RECIPE_RESET, isRecommendedRecipe } from "../../src/studio/domain/recommended";
import { recipePatch } from "../../src/studio/domain/join";
import { DEFAULT_STUDIO_STATE } from "../../src/studio/domain/profile_d";

describe("isRecommendedRecipe", () => {
  it("is true for the default state", () => {
    expect(isRecommendedRecipe(DEFAULT_STUDIO_STATE)).toBe(true);
  });

  it.each(["x1", "handoff"] as const)("is false once the %s recipe is picked", (id) => {
    expect(isRecommendedRecipe({ ...DEFAULT_STUDIO_STATE, ...recipePatch(id) })).toBe(false);
  });

  it("is true again after Reset over an X1 state", () => {
    const x1 = { ...DEFAULT_STUDIO_STATE, ...recipePatch("x1") };
    expect(isRecommendedRecipe({ ...x1, ...RECIPE_RESET })).toBe(true);
  });
});

describe("classic look recipe", () => {
  it("makes classic look Custom and Reset turns it off", () => {
    const classic = { ...DEFAULT_STUDIO_STATE, classicLook: true };
    expect(isRecommendedRecipe(classic)).toBe(false);
    expect(isRecommendedRecipe({ ...classic, ...RECIPE_RESET })).toBe(true);
  });
});

describe("detail pass recipe", () => {
  it("makes high detail Custom and Reset restores standard", () => {
    const dfr = { ...DEFAULT_STUDIO_STATE, refineMode: "dfr" as const };
    expect(isRecommendedRecipe(dfr)).toBe(false);
    expect(isRecommendedRecipe({ ...dfr, ...RECIPE_RESET })).toBe(true);
  });
});

describe("attention backend recipe", () => {
  it("makes sage Custom and Reset restores native", () => {
    const sage = { ...DEFAULT_STUDIO_STATE, attentionBackend: "sage" as const };
    expect(isRecommendedRecipe(sage)).toBe(false);
    expect(isRecommendedRecipe({ ...sage, ...RECIPE_RESET })).toBe(true);
  });

  it("makes sage_refine Custom and Reset restores native", () => {
    const refine = { ...DEFAULT_STUDIO_STATE, attentionBackend: "sage_refine" as const };
    expect(isRecommendedRecipe(refine)).toBe(false);
    expect(isRecommendedRecipe({ ...refine, ...RECIPE_RESET })).toBe(true);
  });
});
