import { useCallback, useEffect, useState } from "react";
import type { RenderRun } from "../../api";
import { type FrameDims, type StudioState, isLtx25Profile, requestToStudioState } from "../domain";
import type { StorageScope } from "../domain/scoped_storage";
import { type LoadNotice, recallLoadNotice, rememberLoadNotice } from "./load_notice";

export interface RunSettingsLoader {
  notice: LoadNotice | null;
  request: (runId: string) => void;
  undo: () => void;
  dismiss: () => void;
}

const LEGACY_FAILURE = "Rendered by the legacy LTX-2.3 path, so it is view only here.";
const MISSING_FAILURE = "This run did not record its settings, so the form was left as it was.";

/** Why a run's settings cannot be loaded, or null when they can. */
export function loadFailure(run: RenderRun): string | null {
  if (run.runtime_profile && !isLtx25Profile(run.runtime_profile)) return LEGACY_FAILURE;
  return run.request ? null : MISSING_FAILURE;
}

/** Loads the attached run's recorded request into the form once it arrives, keeping an undo snapshot. */
export function useRunSettingsLoader(
  run: RenderRun | undefined,
  state: StudioState,
  dims: FrameDims | null,
  apply: (next: StudioState, dims: FrameDims | null) => void,
  scope: StorageScope,
): RunSettingsLoader {
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<LoadNotice | null>(() => recallLoadNotice(scope));
  useEffect(() => rememberLoadNotice(notice, scope), [notice, scope]);

  useEffect(() => {
    if (!pendingId || !run || run.id !== pendingId) return;
    setPendingId(null);
    const failure = loadFailure(run);
    const prompt = run.request?.prompt ?? "";
    if (failure || !run.request) {
      setNotice({ runId: run.id, prompt, previous: null, failure });
      return;
    }
    const req = { ...run.request, width: run.request.width ?? run.width, height: run.request.height ?? run.height };
    setNotice({ runId: run.id, prompt, previous: { state, dims }, failure: null });
    apply(requestToStudioState(req, state), null);
  }, [pendingId, run, state, dims, apply]);

  const undo = useCallback(() => {
    if (notice?.previous) apply(notice.previous.state, notice.previous.dims);
    setNotice(null);
  }, [notice, apply]);

  return { notice, request: setPendingId, undo, dismiss: () => setNotice(null) };
}
