import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { listPresets, type VectorPreset } from "../../../services/presets_client";
import { listVoiceAssets, type VoiceAsset } from "../../../services/voice_assets_client";

const LOAD_RETRY_MS = 3000;

export interface RecipeLibrary {
  voiceAssets: VoiceAsset[];
  setVoiceAssets: Dispatch<SetStateAction<VoiceAsset[]>>;
  /** Reads the library again after an edit changed what a voice sounds like.
   * It counts as not loaded until that succeeds. */
  reload: () => void;
  vectorPresets: VectorPreset[];
  setVectorPresets: Dispatch<SetStateAction<VectorPreset[]>>;
  /** Saved casting refers to these by id, so generating earlier would drop emotions. */
  isLoaded: boolean;
}

export function useRecipeLibrary(deploymentId: string): RecipeLibrary {
  const [voiceAssets, setVoiceAssets] = useState<VoiceAsset[]>([]);
  const [vectorPresets, setVectorPresets] = useState<VectorPreset[]>([]);
  const [isLoaded, setLoaded] = useState(false);
  const loadRef = useRef<() => void>(() => undefined);

  useEffect(() => {
    let isCurrent = true;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const load = async (): Promise<void> => {
      clearTimeout(timer);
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
    loadRef.current = () => void load();
    void load();
    return () => {
      isCurrent = false;
      clearTimeout(timer);
    };
  }, [deploymentId]);

  const reload = useCallback(() => {
    setLoaded(false);
    loadRef.current();
  }, []);

  return { voiceAssets, setVoiceAssets, reload, vectorPresets, setVectorPresets, isLoaded };
}
