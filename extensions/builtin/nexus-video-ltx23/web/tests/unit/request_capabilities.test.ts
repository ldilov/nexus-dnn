import { describe, expect, it } from "vitest";
import type { CreateRenderRequest } from "../../src/api";
import { defaultGuidance, usesNegativePrompt } from "../../src/request_capabilities";

const request: CreateRenderRequest = {
  prompt: "Motion study", duration_seconds: 5,
  runtime_profile: "rtx50-ltx25-nvfp4", quality_preset: "balanced_16gb",
  negative_prompt: "flicker",
};

describe("negative prompt capability", () => {
  it("hides the control for the unguided LTX-2.5 recipe", () => {
    expect(defaultGuidance(request.runtime_profile)).toBe(1);
    expect(usesNegativePrompt(request)).toBe(false);
  });

  it("reveals it when custom guidance activates conditioning", () => {
    expect(usesNegativePrompt({ ...request, advanced: { guidance_scale: 3 } })).toBe(true);
  });

  it("hides it at the native CFG threshold", () => {
    expect(usesNegativePrompt({ ...request, advanced: { guidance_scale: 1.0000001 } })).toBe(false);
  });

  it("hides it in the demo runtime even with guided settings", () => {
    expect(usesNegativePrompt({ ...request, runtime_profile: "auto", advanced: { guidance_scale: 4 } })).toBe(false);
  });

  it("preserves hidden text for returning to guided generation", () => {
    const guided = { ...request, advanced: { guidance_scale: 4 } };
    usesNegativePrompt(request);
    expect(guided.negative_prompt).toBe("flicker");
    expect(request.negative_prompt).toBe("flicker");
  });
});
