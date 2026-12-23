import { useCallback, useRef, useState } from "react";
import type { EditorApi, UploadResult } from "./api";
import { parseText, useSessionState } from "./session_state";

export type UploadProgress = { name: string; percent: number };

/** Runs one upload at a time and remembers its name if a refresh cuts it off. */
export function useUploads(api: EditorApi, scope: string) {
  const [progress, setProgress] = useState<UploadProgress | null>(null);
  const [remembered, remember] = useSessionState<string | null>(
    `ltx-editor-upload-active:${scope}`,
    null,
    parseText,
  );
  const controller = useRef<AbortController | null>(null);
  const run = useCallback(
    async (
      name: string,
      load: (signal: AbortSignal) => Promise<File>,
    ): Promise<UploadResult | null> => {
      const current = new AbortController();
      controller.current = current;
      setProgress({ name, percent: 0 });
      remember(name);
      try {
        const file = await load(current.signal);
        return await api.upload(file, (percent) => setProgress({ name, percent }), current.signal);
      } catch (failure) {
        if (current.signal.aborted) return null;
        throw failure;
      } finally {
        controller.current = null;
        setProgress(null);
        remember(null);
      }
    },
    [api, remember],
  );
  const pause = useCallback(() => controller.current?.abort(), []);
  const interrupted = progress ? null : remembered;
  return { progress, interrupted, run, pause };
}
