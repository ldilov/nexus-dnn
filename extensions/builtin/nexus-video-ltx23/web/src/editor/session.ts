import { type EditorApi, EditorError } from "./api";
import type { EditorDocument, Project } from "./types";

export const CONFLICT_STATUS = 409;

export type Draft = { title: string; document: EditorDocument };
export type DraftSnapshot = { epoch: number; draft: Draft };
export type Recovery = {
  project: Project | null;
  draft: Draft;
  dirty: boolean;
  /** Identifies the first save of a project the server may already have. */
  createKey?: string;
};
export const encodeRecovery = (
  project: Project | null,
  draft: Draft,
  dirty = true,
  createKey?: string,
): string => JSON.stringify({ project, draft, dirty, createKey });
export function decodeRecovery(text: string | null): Recovery | null {
  if (!text) return null;
  try {
    const record = JSON.parse(text) as Recovery;
    if (
      typeof record.draft?.title !== "string" ||
      record.draft.document?.schema_version !== 1 ||
      !Array.isArray(record.draft.document.clips) ||
      !record.draft.document.canvas
    )
      return null;
    const recovery: Recovery = {
      project: record.project ?? null,
      draft: record.draft,
      dirty: record.dirty !== false,
    };
    if (typeof record.createKey === "string") {
      recovery.createKey = record.createKey;
    }
    return recovery;
  } catch {
    return null;
  }
}
function canonicalJson(value: unknown): string {
  return JSON.stringify(value, (_key, entry: unknown) => {
    if (typeof entry !== "object" || entry === null || Array.isArray(entry)) return entry;
    const sorted = Object.entries(entry).sort(([a], [b]) => a.localeCompare(b));
    return Object.fromEntries(sorted);
  });
}
function withDefaults(document: EditorDocument): EditorDocument {
  return {
    ...document,
    clips: document.clips.map((clip) => ({ ...clip, muted: clip.muted ?? false })),
    audio_clips: document.audio_clips ?? [],
    captions: document.captions ?? [],
    captions_hidden: document.captions_hidden ?? false,
  };
}
export function hasSameContent(a: Draft, b: Draft): boolean {
  if (a.title !== b.title) return false;
  return canonicalJson(withDefaults(a.document)) === canonicalJson(withDefaults(b.document));
}
/**
 * Saves a draft. A conflict whose server copy already equals the draft is a
 * save that finished without its reply arriving, for example on a refresh.
 */
export async function saveDraft(
  api: Pick<EditorApi, "create" | "save" | "project">,
  project: Project | null,
  draft: Draft,
  createKey?: string,
): Promise<Project> {
  if (!project) {
    const created = await api.create(draft.title, draft.document, createKey);
    if (hasSameContent(draft, created)) {
      return created;
    }
    // The key can be shared with another tab, so a different project is never overwritten.
    return api.create(draft.title, draft.document);
  }
  try {
    return await api.save(project, draft.title, draft.document);
  } catch (failure) {
    if (!(failure instanceof EditorError) || failure.status !== CONFLICT_STATUS) throw failure;
    const latest = await api.project(project.id).catch(() => null);
    if (latest && hasSameContent(draft, latest)) return latest;
    throw failure;
  }
}
export async function copyProject(
  captured: { epoch: number; draft: Draft },
  create: (title: string, document: EditorDocument) => Promise<Project>,
  readCurrent: () => { epoch: number; draft: Draft },
  adopt: (project: Project, draft: Draft, clean: boolean) => void,
): Promise<Project> {
  const project = await create(`${captured.draft.title} copy`, captured.draft.document);
  const latest = readCurrent();
  if (latest.epoch !== captured.epoch) return project;
  const unchanged = latest.draft === captured.draft;
  const draft = unchanged
    ? { title: project.title, document: project.document }
    : {
        title: latest.draft.title === captured.draft.title ? project.title : latest.draft.title,
        document: latest.draft.document,
      };
  adopt(project, draft, unchanged);
  return project;
}
export async function openProject(
  captured: DraftSnapshot & { request: number },
  readCurrent: () => DraftSnapshot & { request: number },
  load: () => Promise<Project | null>,
  adopt: (project: Project | null) => void,
  saveFirst?: () => Promise<unknown>,
): Promise<"opened" | "changed" | "superseded"> {
  function changed(): "changed" | "superseded" | null {
    const latest = readCurrent();
    if (latest.request !== captured.request || latest.epoch !== captured.epoch) return "superseded";
    return latest.draft !== captured.draft ? "changed" : null;
  }
  if (saveFirst) {
    await saveFirst();
    const status = changed();
    if (status) return status;
  }
  const project = await load();
  const status = changed();
  if (status) return status;
  adopt(project);
  return "opened";
}
