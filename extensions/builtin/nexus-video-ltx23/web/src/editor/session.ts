import type { EditorDocument, Project } from "./types";

export type Draft = { title: string; document: EditorDocument };
export type DraftSnapshot = { epoch: number; draft: Draft };
export type Recovery = { project: Project | null; draft: Draft };
export const encodeRecovery = (project: Project | null, draft: Draft): string =>
  JSON.stringify({ project, draft });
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
    return record;
  } catch {
    return null;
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
