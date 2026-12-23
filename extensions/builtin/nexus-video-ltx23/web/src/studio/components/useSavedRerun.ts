import { useEffect, useRef, useState } from "react";
import { ltxApi } from "../../api";
import { createSavedRerunController, type SavedRerunState } from "./saved_rerun";
import type { StudioRun } from "./useStudioRun";

export interface SavedRerunOptions {
  submit: StudioRun["submit"];
  blocked: () => string | null;
  onStarted?: () => void;
  thumbForRun?: (id: string) => string | null;
}

export interface SavedRerunControl extends SavedRerunState {
  rerun: (id: string) => Promise<boolean>;
  isPending: () => boolean;
}

export function useSavedRerun(options: SavedRerunOptions): SavedRerunControl {
  const latest = useRef(options);
  latest.current = options;
  const [state, setState] = useState<SavedRerunState>({ pendingId: null, error: null });
  const controller = useRef<ReturnType<typeof createSavedRerunController> | null>(null);
  if (!controller.current) {
    controller.current = createSavedRerunController({
      getRun: (id, signal) => ltxApi.getRender(id, signal),
      submit: (request, meta) => latest.current.submit(request, meta),
      blocked: () => latest.current.blocked(),
      onStarted: () => latest.current.onStarted?.(),
      thumbForRun: (id) => latest.current.thumbForRun?.(id) ?? null,
      onState: setState,
    });
  }
  const current = controller.current;
  useEffect(() => () => current.cancel(), [current]);
  return { ...state, rerun: current.rerun, isPending: current.isPending };
}
