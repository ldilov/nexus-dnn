import { EXTENSION_PREFIX } from "./http";
import type { UtteranceState } from "./types";

type AudioSource = Pick<UtteranceState, "utteranceId" | "audioArtifactRef" | "derivedArtifactRef">;

/** Edited audio wins; its ref in the query makes the player drop the old take. */
export function utteranceAudioUrl(deploymentId: string | undefined, line: AudioSource): string {
  const hasAudio = Boolean(line.audioArtifactRef ?? line.derivedArtifactRef);
  if (!deploymentId || !hasAudio) {
    return "";
  }
  const url = `${EXTENSION_PREFIX}/deployments/${deploymentId}/artifacts/${line.utteranceId}/download`;
  if (!line.derivedArtifactRef) {
    return url;
  }
  return `${url}?v=${encodeURIComponent(line.derivedArtifactRef)}`;
}
