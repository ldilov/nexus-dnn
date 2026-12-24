import { apiFetch } from "./http";

/** One finished render of a storyboard line. */
export interface Take {
  utteranceId: string;
  lineId: string;
  text: string;
  seed: number | null;
  /** The render inputs exactly as they were sent; compared, never parsed. */
  inputs: string | null;
  durationMs: number | null;
  finishedAt: number | null;
  /** True when the audio was edited after rendering. */
  edited: boolean;
}

export interface SceneExport {
  exportId: string;
  lineCount: number;
}

/** Takes of every line in the deployment, newest first. */
export async function listTakes(deploymentId: string): Promise<Take[]> {
  const reply = await apiFetch<{ takes?: Take[] }>(`/deployments/${deploymentId}/takes`);
  return reply.takes ?? [];
}

/** Bundles the given takes, in this order, into one downloadable export. */
export function createSceneExport(
  deploymentId: string,
  utteranceIds: readonly string[],
): Promise<SceneExport> {
  return apiFetch(`/deployments/${deploymentId}/scene-exports`, {
    method: "POST",
    body: JSON.stringify({ utteranceIds }),
  });
}
