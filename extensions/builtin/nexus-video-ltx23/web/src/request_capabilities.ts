import type { CreateRenderRequest, RuntimeProfilePreference } from "./api";

export function defaultGuidance(profile: RuntimeProfilePreference): number {
  return profile === "rtx50-ltx25-nvfp4" ? 1 : 4;
}

export function usesNegativePrompt(request: CreateRenderRequest): boolean {
  const guidance = request.advanced?.guidance_scale ?? defaultGuidance(request.runtime_profile);
  return request.runtime_profile !== "auto" && guidance > 1 + 1e-6;
}
