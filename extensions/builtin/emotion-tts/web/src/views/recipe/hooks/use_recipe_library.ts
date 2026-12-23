import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { listPresets, type VectorPreset } from "../../../services/presets_client";
import { listVoiceAssets, type VoiceAsset } from "../../../services/voice_assets_client";

const LOAD_RETRY_MS = 3000;

export interface RecipeLibrary {
  voiceAssets: VoiceAsset[];
  setVoiceAssets: Dispatch<SetStateAction<VoiceAsset[]>>;
  vectorPresets: VectorPreset[];
  setVectorPresets: Dispatch<SetStateAction<VectorPreset[]>>;
  /** Saved casting refers to these by id, so generating earlier would drop emotions. */
  isLoaded: boolean;
}

export function useRecipeLibrary(deploymentId: string): RecipeLibrary {
  const [voiceAssets, setVoiceAssets] = useState<VoiceAsset[]>([]);
  const [vectorPresets, setVectorPresets] = useState<VectorPreset[]>([]);
  const [isLoaded, setLoaded] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = async (): Promise<void> => {
      try {
        const [voices, presets] = await Promise.all([
          listVoiceAssets(deploymentId),
          listPresets(deploymentId),
        ]);
        if (!isCurrent) {
          return;
        }
        setVoiceAssets(voices.voiceAssets);
        setVectorPresets([...presets.presets].sort((a, b) => b.updatedAt - a.updatedAt));
        setLoaded(true);
      } catch {
        if (isCurrent) {
          timer = setTimeout(() => void load(), LOAD_RETRY_MS);
        }
      }
    };
    void load();
    return () => {
      isCurrent = false;
      clearTimeout(timer);
    };
  }, [deploymentId]);

  return { voiceAssets, setVoiceAssets, vectorPresets, setVectorPresets, isLoaded };
}
