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
