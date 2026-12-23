import { apiFetch, EXTENSION_PREFIX } from "./http";

export type ModelFamily = "indextts-2" | "indextts-2-5";

export interface EngineSettings {
  deploymentId: string;
  modelFamily: ModelFamily;
}

export function getEngineSettings(deploymentId: string): Promise<EngineSettings> {
  return apiFetch(`/deployments/${deploymentId}/engine-settings`);
}

export function setModelFamily(deploymentId: string, modelFamily: ModelFamily): Promise<EngineSettings> {
  return apiFetch(`/deployments/${deploymentId}/engine-settings`, {
    method: "PATCH",
    body: JSON.stringify({ modelFamily }),
  });
}

export type ModelReadiness = "available" | "not_installed" | "partial" | "incompatible";
export type ModelDownloadState = "queued" | "downloading" | "paused" | "downloaded" | "failed" | "incompatible" | "auth_required" | "not_downloaded";

export async function getExperimentalModelReadiness(signal: AbortSignal): Promise<{ status: ModelReadiness; statusDetail: string | null }> {
  const result = await apiFetch<{ status: ModelReadiness; statusDetail: string | null }>("/families/indextts-2-5", { signal });
  if (!result || !["available", "not_installed", "partial", "incompatible"].includes(result.status)) {
    throw new Error("Could not determine whether IndexTTS-2.5 is installed.");
  }
  return result;
}

export async function getExperimentalModelDownload(jobId: string, signal: AbortSignal): Promise<ModelDownloadState> {
  const response = await fetch(`/api/v1/model-store/downloads/${encodeURIComponent(jobId)}`, { signal, headers: { accept: "application/json" } });
  // The host forgets jobs on restart; an unknown job means nothing is downloading.
  if (response.status === 404) {
    return "not_downloaded";
  }
  if (!response.ok) throw new Error("Could not check the model download. Check Downloads for details.");
  const result = await response.json() as { data?: { state: ModelDownloadState } };
  const state = result?.data?.state;
  if (!state || !["queued", "downloading", "paused", "downloaded", "failed", "incompatible", "auth_required", "not_downloaded"].includes(state)) {
    throw new Error("The model download status is unavailable. Check Downloads for details.");
  }
  return state;
}

export async function downloadExperimentalModel(signal: AbortSignal): Promise<{ jobId: string }> {
  const path = "/families/indextts-2-5/install";
  const hint = await apiFetch<{ hostEndpoint: string; installRequest: Record<string, unknown> }>(`${path}-hint`, { signal });
  if (hint.hostEndpoint !== `${EXTENSION_PREFIX}${path}` || !hint.installRequest
    || typeof hint.installRequest !== "object" || Array.isArray(hint.installRequest)) {
    throw new Error("The model download request is unavailable. Reload and try again.");
  }
  const result = await apiFetch<{ jobId: string }>(path, {
    method: "POST", body: JSON.stringify(hint.installRequest), signal,
  });
  if (typeof result.jobId !== "string" || result.jobId.length === 0) {
    throw new Error("The model download did not return a job. Check Downloads before retrying.");
  }
  return result;
}
