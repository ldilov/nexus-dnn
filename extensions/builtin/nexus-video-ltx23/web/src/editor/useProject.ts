import { useCallback, useEffect, useRef, useState } from "react";
import { type EditorApi, EditorError } from "./api";
import { type History, defaultDocument, historyCommit, historyRedo, historyUndo } from "./model";
import { type RecoveryStore, browserRecoveryStore } from "./recovery_store";
import { CONFLICT_STATUS, type Draft, type Recovery, copyProject, saveDraft } from "./session";
import type { EditorDocument, Project } from "./types";
import { randomId } from "./random_id";

export function useProject(api: EditorApi, scope: string) {
  const store = useRef<RecoveryStore | null>(null);
  const restored = useRef<Recovery | null>(null);
  const initialized = useRef(false);
  if (!initialized.current) {
    initialized.current = true;
    store.current = browserRecoveryStore(scope);
    try {
      restored.current = store.current?.load() ?? null;
    } catch {
      restored.current = null;
    }
  }
  const initial = restored.current?.draft;
  const [history, setHistory] = useState<History<Draft>>({
    past: [],
    present: initial ?? { title: "Untitled edit", document: defaultDocument() },
    future: [],
  });
  const [project, setProject] = useState<Project | null>(restored.current?.project ?? null);
  const [state, setState] = useState<"unsaved" | "saving" | "saved" | "failed" | "conflict">(
    restored.current?.dirty ? "unsaved" : "saved",
  );
  const [error, setError] = useState<string | null>(null);
  const current = useRef(history.present);
  current.current = history.present;
  const saved = useRef<Draft | null>(restored.current?.dirty ? null : history.present);
  const projectRef = useRef(project);
  projectRef.current = project;
  const pending = useRef<Promise<Project> | null>(null);
  const createKey = useRef(restored.current?.createKey ?? randomId());
  const epoch = useRef(0);
  const alive = useRef(true);
  const snapshot = useCallback(() => ({ epoch: epoch.current, draft: current.current }), []);
  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
    };
  }, []);
  const remember = useCallback(() => {
    const draft = current.current;
    try {
      store.current?.write({
        project: projectRef.current,
        draft,
        dirty: saved.current !== draft,
        createKey: createKey.current,
      });
    } catch {
      /* Server saves remain usable when browser storage is full. */
    }
  }, []);
  // biome-ignore lint/correctness/useExhaustiveDependencies: Each change of these must be written.
  useEffect(remember, [remember, project, history.present, state]);
  useEffect(() => {
    window.addEventListener("pagehide", remember);
    return () => window.removeEventListener("pagehide", remember);
  }, [remember]);
  const save = useCallback(
    async function persist(): Promise<Project> {
      if (pending.current) {
        await pending.current;
        return persist();
      }
      const draft = current.current;
      if (saved.current === draft && projectRef.current) return projectRef.current;
      const generation = epoch.current;
      setState("saving");
      setError(null);
      const operation = saveDraft(api, projectRef.current, draft, createKey.current);
      pending.current = operation;
      try {
        const result = await operation;
        if (generation === epoch.current && alive.current) {
          projectRef.current = result;
          setProject(result);
          saved.current = draft;
          setState(current.current === draft ? "saved" : "unsaved");
        }
        return result;
      } catch (failure) {
        if (generation === epoch.current && alive.current) {
          setState(
            failure instanceof EditorError && failure.status === CONFLICT_STATUS ? "conflict" : "failed",
          );
          setError(failure instanceof Error ? failure.message : String(failure));
        }
        throw failure;
      } finally {
        if (pending.current === operation) pending.current = null;
      }
    },
    [api],
  );
  useEffect(() => {
    if (saved.current === history.present) {
      if (state === "unsaved") setState("saved");
      return;
    }
    if (state === "conflict" || state === "failed") return;
    const timeout = setTimeout(() => {
      void save().catch(() => undefined);
    }, 900);
    return () => clearTimeout(timeout);
  }, [history.present, save, state]);
  const commit = useCallback((change: (doc: EditorDocument) => EditorDocument) => {
    const next = { ...current.current, document: change(current.current.document) };
    current.current = next;
    setHistory((previous) => historyCommit(previous, next));
    setState((previous) =>
      previous === "conflict" || previous === "saving" ? previous : "unsaved",
    );
  }, []);
  const rename = useCallback((title: string) => {
    const next = { ...current.current, title };
    current.current = next;
    setHistory((previous) => historyCommit(previous, next));
    setState((previous) =>
      previous === "conflict" || previous === "saving" ? previous : "unsaved",
    );
  }, []);
  const open = useCallback((next: Project | null) => {
    epoch.current++;
    const draft = {
      title: next?.title ?? "Untitled edit",
      document: next?.document ?? defaultDocument(),
    };
    current.current = draft;
    saved.current = draft;
    projectRef.current = next;
    createKey.current = randomId();
    setProject(next);
    setHistory({ past: [], present: draft, future: [] });
    setState("saved");
    setError(null);
  }, []);
  useEffect(() => {
    const recovery = restored.current;
    if (!recovery?.project || recovery.dirty) return;
    const { id, revision } = recovery.project;
    const generation = epoch.current;
    const draft = current.current;
    void api
      .project(id)
      .then((latest) => {
        const untouched = epoch.current === generation && current.current === draft;
        if (alive.current && untouched && latest.revision > revision) open(latest);
      })
      .catch(() => undefined);
  }, [api, open]);
  const copy = useCallback(async () => {
    if (pending.current) await pending.current.catch(() => undefined);
    const generation = ++epoch.current;
    setState("saving");
    setError(null);
    const operation = copyProject(
      { epoch: generation, draft: current.current },
      api.create,
      () => ({ epoch: epoch.current, draft: current.current }),
      (result, draft, clean) => {
        if (!alive.current) return;
        projectRef.current = result;
        setProject(result);
        current.current = draft;
        saved.current = clean ? draft : { title: result.title, document: result.document };
        setHistory((previous) => ({ ...previous, present: draft }));
        setState(clean ? "saved" : "unsaved");
      },
    );
    pending.current = operation;
    try {
      return await operation;
    } catch (failure) {
      if (generation === epoch.current && alive.current) {
        setState("failed");
        setError(failure instanceof Error ? failure.message : String(failure));
      }
      throw failure;
    } finally {
      if (pending.current === operation) pending.current = null;
    }
  }, [api]);
  return {
    project,
    document: history.present.document,
    title: history.present.title,
    state,
    error,
    commit,
    rename,
    save,
    open,
    copy,
    snapshot,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
    undo: () => {
      setHistory(historyUndo);
      setState((value) => (value === "conflict" ? value : "unsaved"));
    },
    redo: () => {
      setHistory(historyRedo);
      setState((value) => (value === "conflict" ? value : "unsaved"));
    },
  };
}
export type ProjectEditor = ReturnType<typeof useProject>;
