import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { getDeployment } from "../../../services/deployments_client";
import { apiFetch } from "../../../services/http";
import {
  clearDraft,
  readServerRevision,
  readServerSnapshot,
  stampRevision,
  toBody,
  writeDraft,
  type LoadedRecipe,
  type RecipeBody,
  type RecipeSnapshot,
} from "../lib/recipe_draft";

export const SAVE_DEBOUNCE_MS = 600;
export const SAVE_RETRY_MS = 15_000;
const KEEPALIVE_BODY_LIMIT_BYTES = 60_000;

export type SaveStatus = "saved" | "failed" | "conflict";

export interface RecipeDraftHandle {
  status: SaveStatus;
  /** False when the browser refused to store the unsaved edits. */
  isKeptLocally: boolean;
  retry: () => void;
  loadServerVersion: () => void;
  keepThisVersion: () => Promise<void>;
}

interface SaveProgress {
  serialized: string | null;
  body: RecipeBody | null;
  revision: number;
  savedRevision: number;
  /** Server revisions this page has seen and may safely replace. */
  knownRevisions: Set<number>;
  baseRevision: number;
  saving: boolean;
  keptLocally: boolean;
  timer: number | null;
}

function initialProgress(loaded: LoadedRecipe): SaveProgress {
  const knownRevisions = new Set([loaded.serverRevision]);
  if (loaded.restoredRevision !== null) {
    knownRevisions.add(loaded.restoredRevision);
  }
  return {
    serialized: null,
    body: null,
    revision: loaded.restoredRevision ?? loaded.serverRevision,
    savedRevision: loaded.serverRevision,
    knownRevisions,
    baseRevision: loaded.serverRevision,
    saving: false,
    keptLocally: true,
    timer: null,
  };
}

function patchRecipe(deploymentId: string, body: string, keepalive: boolean): Promise<unknown> {
  return apiFetch(`/deployments/${deploymentId}`, { method: "PATCH", body, keepalive });
}

/**
 * Autosaves the recipe to the deployment. Every edit is written to browser
 * storage first, so a reload before the save lands does not lose it.
 */
export function useRecipeDraft(
  deploymentId: string,
  loaded: LoadedRecipe,
  snapshot: RecipeSnapshot,
  applySnapshot: (snapshot: RecipeSnapshot) => void,
): RecipeDraftHandle {
  const [status, setStatus] = useState<SaveStatus>("saved");
  const [isKeptLocally, setKeptLocally] = useState(true);
  const progressRef = useRef<SaveProgress | null>(null);
  if (progressRef.current === null) {
    progressRef.current = initialProgress(loaded);
  }
  const progress = progressRef.current;
  const statusRef = useRef<SaveStatus>("saved");
  const isMountedRef = useRef(true);
  const applyRef = useRef(applySnapshot);
  applyRef.current = applySnapshot;

  const report = useCallback((next: SaveStatus) => {
    statusRef.current = next;
    setStatus(next);
  }, []);

  const save = useCallback(async (): Promise<void> => {
    if (progress.timer !== null) {
      window.clearTimeout(progress.timer);
      progress.timer = null;
    }
    const isBlocked = progress.saving || statusRef.current === "conflict";
    if (isBlocked || !progress.body || progress.revision === progress.savedRevision) {
      return;
    }
    progress.saving = true;
    const revision = progress.revision;
    const body = JSON.stringify(stampRevision(progress.body, revision));
    try {
      const remoteRevision = readServerRevision(await getDeployment(deploymentId));
      if (!progress.knownRevisions.has(remoteRevision)) {
        report("conflict");
        return;
      }
      // The reply can be lost after the server saved, so this revision counts as ours now.
      progress.knownRevisions.add(revision);
      await patchRecipe(deploymentId, body, false);
      progress.savedRevision = revision;
      progress.baseRevision = revision;
      clearDraft(deploymentId, revision);
      report("saved");
    } catch {
      report("failed");
      if (isMountedRef.current) {
        progress.timer = window.setTimeout(() => void save(), SAVE_RETRY_MS);
      }
      return;
    } finally {
      progress.saving = false;
    }
    if (progress.revision !== revision) {
      void save();
    }
  }, [deploymentId, progress, report]);

  const scheduleSave = useCallback(() => {
    if (progress.timer !== null) {
      window.clearTimeout(progress.timer);
    }
    progress.timer = window.setTimeout(() => void save(), SAVE_DEBOUNCE_MS);
  }, [progress, save]);

  const body = useMemo(() => toBody(snapshot), [snapshot]);
  const serialized = useMemo(() => JSON.stringify(body), [body]);

  // Layout effect: the draft must be stored before the browser can reload.
  useLayoutEffect(() => {
    const isFirst = progress.serialized === null;
    if (progress.serialized === serialized) {
      return;
    }
    progress.serialized = serialized;
    progress.body = body;
    if (isFirst) {
      if (loaded.restoredRevision === null) {
        clearDraft(deploymentId, loaded.serverRevision);
      } else {
        scheduleSave();
      }
      return;
    }
    progress.revision = Math.max(Date.now(), progress.revision + 1);
    progress.keptLocally = writeDraft(deploymentId, {
      revision: progress.revision,
      baseRevision: progress.baseRevision,
      body,
    });
    setKeptLocally(progress.keptLocally);
    scheduleSave();
  }, [serialized, body, deploymentId, loaded, progress, scheduleSave]);

  const adoptServerVersion = useCallback(
    async (discardEdits: boolean): Promise<void> => {
      const startRevision = progress.revision;
      const deployment = await getDeployment(deploymentId);
      const remoteRevision = readServerRevision(deployment);
      const wasEdited = progress.revision !== startRevision;
      if (wasEdited || (!discardEdits && progress.knownRevisions.has(remoteRevision))) {
        return;
      }
      const remote = readServerSnapshot(deployment);
      progress.body = toBody(remote);
      progress.serialized = JSON.stringify(progress.body);
      progress.revision = remoteRevision;
      progress.savedRevision = remoteRevision;
      progress.baseRevision = remoteRevision;
      progress.knownRevisions = new Set([remoteRevision]);
      clearDraft(deploymentId, Math.max(startRevision, remoteRevision));
      report("saved");
      applyRef.current(remote);
    },
    [deploymentId, progress, report],
  );

  const refreshIfClean = useCallback(async (): Promise<void> => {
    if (progress.saving || progress.revision !== progress.savedRevision) {
      return;
    }
    try {
      await adoptServerVersion(false);
    } catch {
      return;
    }
  }, [adoptServerVersion, progress]);

  // A save from the previous visit may land after the route data was read.
  useEffect(() => {
    void refreshIfClean();
  }, [refreshIfClean]);

  useEffect(() => {
    const onVisibilityChange = (): void => {
      if (document.visibilityState === "visible") {
        void refreshIfClean();
      }
      void save();
    };
    const onOnline = (): void => void save();
    const onPageHide = (): void => {
      const isUnsaved = progress.revision !== progress.savedRevision;
      if (!isUnsaved || progress.keptLocally || !progress.body) {
        return;
      }
      const payload = JSON.stringify(stampRevision(progress.body, progress.revision));
      if (new Blob([payload]).size <= KEEPALIVE_BODY_LIMIT_BYTES) {
        patchRecipe(deploymentId, payload, true).catch(() => undefined);
      }
    };
    isMountedRef.current = true;
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("online", onOnline);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("pagehide", onPageHide);
      isMountedRef.current = false;
      void save();
    };
  }, [deploymentId, progress, refreshIfClean, save]);

  const retry = useCallback(() => void save(), [save]);

  const loadServerVersion = useCallback(() => {
    adoptServerVersion(true).catch(() => report("failed"));
  }, [adoptServerVersion, report]);

  const keepThisVersion = useCallback(async (): Promise<void> => {
    try {
      const remoteRevision = readServerRevision(await getDeployment(deploymentId));
      progress.knownRevisions.add(remoteRevision);
      statusRef.current = "failed";
      await save();
    } catch {
      report("conflict");
    }
  }, [deploymentId, progress, report, save]);

  return { status, isKeptLocally, retry, loadServerVersion, keepThisVersion };
}
