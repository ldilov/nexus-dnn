import { apiFetch, subscribeSse } from "./http";
import { parseProgressEvent } from "./run_progress_wire";
import type {
  CreateRunRequest,
  CreateRunResponse,
  Preflight,
  ProgressEvent,
  Run,
  RunSummary,
  RunStatus,
  TestLineRequest,
  TestLineResponse,
} from "./types";

export async function listRuns(
  deploymentId: string,
  opts: { limit?: number; status?: RunStatus } = {},
): Promise<{ runs: RunSummary[] }> {
  const params = new URLSearchParams();
  if (opts.limit) params.set("limit", String(opts.limit));
  if (opts.status) params.set("status", opts.status);
  const query = params.toString();
  const suffix = query ? `?${query}` : "";
  return apiFetch(`/deployments/${deploymentId}/runs${suffix}`);
}

export async function createRun(
  deploymentId: string,
  body: CreateRunRequest,
): Promise<CreateRunResponse> {
  return apiFetch(`/deployments/${deploymentId}/runs`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

/** Issue several runs concurrently — the unit of worker concurrency is the run,
 * so fanning out N payloads lets the pool process them across N workers in
 * parallel (storyboard chunked generation). */
export async function createRuns(
  deploymentId: string,
  payloads: readonly CreateRunRequest[],
): Promise<CreateRunResponse[]> {
  return Promise.all(payloads.map((p) => createRun(deploymentId, p)));
}

/** Fills chunks up to `capacity`, but leaves at least one job for each later chunk. */
function fillChunks<T>(
  jobs: readonly T[],
  weights: readonly number[],
  count: number,
  capacity: number,
): T[][] {
  const chunks: T[][] = [[]];
  let load = 0;
  jobs.forEach((job, index) => {
    const weight = weights[index] ?? 0;
    const current = chunks[chunks.length - 1] as T[];
    const chunksToOpen = count - chunks.length;
    const isFull = load + weight > capacity || jobs.length - index === chunksToOpen;
    if (current.length > 0 && chunksToOpen > 0 && isFull) {
      chunks.push([job]);
      load = weight;
      return;
    }
    current.push(job);
    load += weight;
  });
  return chunks;
}

function heaviest<T>(chunks: readonly T[][], weightOf: (job: T) => number): number {
  const loads = chunks.map((chunk) => chunk.reduce((sum, job) => sum + weightOf(job), 0));
  return Math.max(...loads);
}

/** Splits jobs into one contiguous chunk per worker, in order, so that the
 * busiest worker has as little to do as possible. Weights are whole numbers. */
export function chunkJobs<T>(
  jobs: readonly T[],
  workers: number,
  weightOf: (job: T) => number = () => 1,
): T[][] {
  if (jobs.length === 0) return [];
  const count = Math.min(Math.max(Math.floor(workers), 1), jobs.length);
  const weights = jobs.map(weightOf);
  let low = Math.max(...weights);
  let high = weights.reduce((sum, weight) => sum + weight, 0);
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (heaviest(fillChunks(jobs, weights, count, middle), weightOf) <= middle) {
      high = middle;
    } else {
      low = middle + 1;
    }
  }
  return fillChunks(jobs, weights, count, low);
}

export async function getRun(deploymentId: string, runId: string): Promise<Run> {
  return apiFetch(`/deployments/${deploymentId}/runs/${runId}`);
}

export async function cancelRun(
  deploymentId: string,
  runId: string,
): Promise<{ status: "cancelled" | "cancelling" }> {
  return apiFetch(`/deployments/${deploymentId}/runs/${runId}/cancel`, { method: "POST" });
}

export interface ResumeRunResponse {
  runId: string;
  originalRunId: string;
  queuePosition: number;
}

export async function resumeRun(
  deploymentId: string,
  runId: string,
): Promise<ResumeRunResponse> {
  return apiFetch(`/deployments/${deploymentId}/runs/${runId}/resume`, {
    method: "POST",
    body: "{}",
  });
}

export async function testLine(
  deploymentId: string,
  body: TestLineRequest,
): Promise<TestLineResponse> {
  return apiFetch(`/deployments/${deploymentId}/runs/test-line`, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export function subscribeRunProgress(
  deploymentId: string,
  runId: string,
  onEvent: (event: ProgressEvent) => void,
  onError?: (err: Event) => void,
): () => void {
  // Close on run_terminal: the run is done, so stop the EventSource before the
  // browser auto-reconnects and re-receives the server's replayed terminal.
  let close: () => void = () => {};
  let done = false;
  close = subscribeSse<ProgressEvent>(
    `/deployments/${deploymentId}/runs/${runId}/progress`,
    (event) => {
      onEvent(event);
      if (event.type === "run_terminal" && !done) {
        done = true;
        close();
      }
    },
    onError,
    undefined,
    parseProgressEvent,
  );
  return close;
}

export function extractPreflight(resp: CreateRunResponse): Preflight {
  return resp.preflight;
}
