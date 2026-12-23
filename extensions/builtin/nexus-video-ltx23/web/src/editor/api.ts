import type { Asset, Capabilities, CaptionStatus, EditorDocument, Job, Project } from "./types";
import { randomId } from "./random_id";

export const EDITOR_BASE = "/api/v1/extensions/nexus.video.ltx23/editor";
export class EditorError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
  ) {
    super(message);
  }
}
export function scopedUrl(path: string, deploymentId: string | null): string {
  const url = new URL(path, window.location.origin);
  if (url.origin !== window.location.origin || !url.pathname.startsWith(`${EDITOR_BASE}/`))
    throw new Error("Invalid editor resource URL.");
  if (deploymentId) url.searchParams.set("deployment_id", deploymentId);
  else url.searchParams.delete("deployment_id");
  return `${url.pathname}${url.search}`;
}
export type UploadResult = { uploadId: string; assetId: string | null };
type UploadCompletion = { id: string; asset_id: string | null };
export function editorApi(deploymentId: string | null) {
  const url = (path: string) => scopedUrl(`${EDITOR_BASE}${path}`, deploymentId);
  async function request<T>(path: string, method = "GET", body?: unknown): Promise<T> {
    const response = await fetch(url(path), {
      method,
      ...(body === undefined
        ? {}
        : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
    });
    if (!response.ok) {
      const error = (await response.json().catch(() => null)) as {
        error?: { code?: string; message?: string };
      } | null;
      throw new EditorError(
        error?.error?.message ?? `Editor request failed (${response.status}).`,
        response.status,
        error?.error?.code ?? "request_failed",
      );
    }
    return response.json() as Promise<T>;
  }
  async function complete(uploadId: string): Promise<UploadResult> {
    const path = `/uploads/${encodeURIComponent(uploadId)}/complete`;
    const completion = await request<UploadCompletion>(path, "POST");
    return { uploadId, assetId: completion.asset_id };
  }
  return {
    url,
    request,
    assets: () => request<Asset[]>("/assets"),
    projects: () => request<Project[]>("/projects"),
    project: (id: string) => request<Project>(`/projects/${encodeURIComponent(id)}`),
    capabilities: () => request<Capabilities>("/capabilities"),
    jobs: () => request<Job[]>("/jobs"),
    install: () => request<CaptionStatus>("/captions/install", "POST"),
    importRun: (runId: string) =>
      request<Asset>("/assets/from-render", "POST", { run_id: runId, deployment_id: deploymentId }),
    create: (title: string, document: EditorDocument, createKey?: string) =>
      request<Project>("/projects", "POST", {
        title,
        document,
        deployment_id: deploymentId,
        create_key: createKey,
      }),
    save: (project: Project, title: string, document: EditorDocument) =>
      request<Project>(`/projects/${encodeURIComponent(project.id)}`, "PUT", {
        expected_revision: project.revision,
        title,
        document,
      }),
    job: (project: Project, options: Record<string, unknown>) =>
      request<Job>(`/projects/${encodeURIComponent(project.id)}/jobs`, "POST", {
        revision: project.revision,
        idempotency_key: randomId(),
        ...options,
      }),
    cancel: (id: string) => request<Job>(`/jobs/${encodeURIComponent(id)}/cancel`, "POST"),
    async abortUpload(id: string): Promise<void> {
      const response = await fetch(url(`/uploads/${encodeURIComponent(id)}`), {
        method: "DELETE",
      });
      if (!response.ok) throw new Error(`The upload was not removed (${response.status}).`);
    },
    async upload(
      file: File,
      progress: (percent: number) => void,
      signal?: AbortSignal,
    ): Promise<UploadResult> {
      type Upload = {
        id: string;
        chunk_bytes: number;
        received: number[];
        status: "accepting" | "finalizing" | "completed" | "failed" | "aborted";
      };
      const storageKey = `ltx-editor-upload:${deploymentId ?? "unassigned"}:${file.name}:${file.size}:${file.lastModified}`;
      let upload: Upload | null = null;
      let previous: string | null = null;
      try {
        previous = localStorage.getItem(storageKey);
      } catch {
        /* Upload remains available without local storage. */
      }
      if (previous) {
        try {
          upload = await request<Upload>(`/uploads/${encodeURIComponent(previous)}`);
          if (upload.status === "aborted") upload = null;
        } catch (error) {
          if (!(error instanceof EditorError) || error.status !== 404) throw error;
        }
      }
      upload ??= await request<Upload>("/uploads", "POST", {
        name: file.name,
        byte_length: file.size,
        deployment_id: deploymentId,
      });
      try {
        localStorage.setItem(storageKey, upload.id);
      } catch {
        /* Resume metadata is optional. */
      }
      if (upload.status !== "accepting") {
        signal?.throwIfAborted();
        const completion = await complete(upload.id);
        progress(100);
        return completion;
      }
      const count = Math.ceil(file.size / upload.chunk_bytes);
      for (let i = 0; i < count; i++) {
        signal?.throwIfAborted();
        if (!upload.received.includes(i)) {
          const response = await fetch(
            url(`/uploads/${encodeURIComponent(upload.id)}/chunks/${i}`),
            {
              method: "PUT",
              body: file.slice(i * upload.chunk_bytes, (i + 1) * upload.chunk_bytes),
              ...(signal ? { signal } : {}),
              headers: { "Content-Type": "application/octet-stream" },
            },
          );
          if (!response.ok) {
            const result = (await response.json().catch(() => null)) as {
              error?: { message?: string };
            } | null;
            throw new Error(
              result?.error?.message ?? `Chunk ${i + 1} failed. Choose the same file to resume.`,
            );
          }
        }
        progress(((i + 1) / count) * 100);
      }
      return complete(upload.id);
    },
  };
}
export type EditorApi = ReturnType<typeof editorApi>;
