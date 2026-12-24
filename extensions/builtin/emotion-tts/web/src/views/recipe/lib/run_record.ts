import { isRecord, readStored, removeStored, writeStored } from "../../../services/browser_store";
import type { JobRef } from "../components/run_panel_items";
import type { SessionKind } from "./run_session";

const RECORD_VERSION = 1;

/** Which storyboard cards each run is rendering; the server does not store this. */
export interface RunRecord {
  kind: SessionKind;
  runs: { runId: string; jobs: JobRef[] }[];
}

function recordKey(deploymentId: string): string {
  return `runs.${deploymentId}`;
}

function parseJobs(raw: unknown): JobRef[] | null {
  if (!Array.isArray(raw)) {
    return null;
  }
  const jobs: JobRef[] = [];
  for (const entry of raw) {
    if (!isRecord(entry) || typeof entry.jobId !== "string" || typeof entry.label !== "string") {
      return null;
    }
    const job: JobRef = { jobId: entry.jobId, label: entry.label };
    if (typeof entry.lineId === "string") {
      job.lineId = entry.lineId;
    }
    jobs.push(job);
  }
  return jobs;
}

export function loadRunRecord(deploymentId: string): RunRecord | null {
  const raw = readStored(recordKey(deploymentId));
  if (!isRecord(raw) || raw.version !== RECORD_VERSION || !Array.isArray(raw.runs)) {
    return null;
  }
  if (raw.kind !== "single" && raw.kind !== "storyboard") {
    return null;
  }
  const runs: RunRecord["runs"] = [];
  for (const entry of raw.runs) {
    if (!isRecord(entry) || typeof entry.runId !== "string") {
      return null;
    }
    const jobs = parseJobs(entry.jobs);
    if (!jobs) {
      return null;
    }
    runs.push({ runId: entry.runId, jobs });
  }
  return { kind: raw.kind, runs };
}

export function saveRunRecord(deploymentId: string, record: RunRecord): void {
  const runs = record.runs.map((run) => ({
    runId: run.runId,
    jobs: run.jobs.map(({ jobId, label, lineId }) => ({ jobId, label, lineId })),
  }));
  writeStored(recordKey(deploymentId), { version: RECORD_VERSION, kind: record.kind, runs });
}

export function clearRunRecord(deploymentId: string): void {
  removeStored(recordKey(deploymentId));
}
