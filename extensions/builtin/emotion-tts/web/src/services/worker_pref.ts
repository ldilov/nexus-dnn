import { readStored, writeStored } from "./browser_store";

const WORKERS_KEY = "workers.v1";
const WARMUP_KEY = "warmup.v1";
const MIN_WORKERS = 1;

let sessionWorkers = MIN_WORKERS;
let sessionWarmup = true;

function normaliseWorkers(n: number): number {
  if (!Number.isFinite(n)) {
    return MIN_WORKERS;
  }
  return Math.max(MIN_WORKERS, Math.floor(n));
}

/** The worker count the user picked in this browser, or null if never picked. */
export function getChosenWorkers(): number | null {
  const stored = readStored(WORKERS_KEY);
  if (typeof stored !== "number") {
    return null;
  }
  return normaliseWorkers(stored);
}

/** Desired concurrent-worker count for the next runtime start. */
export function getDesiredWorkers(): number {
  return getChosenWorkers() ?? sessionWorkers;
}

export function setDesiredWorkers(n: number): void {
  sessionWorkers = normaliseWorkers(n);
  writeStored(WORKERS_KEY, sessionWorkers);
}

/** Follow the runtime's active count without recording it as a user choice. */
export function seedDesiredWorkers(n: number): void {
  sessionWorkers = normaliseWorkers(n);
}

/** Whether the next runtime start preloads models on all active workers. */
export function getDesiredWarmup(): boolean {
  const stored = readStored(WARMUP_KEY);
  if (typeof stored === "boolean") {
    return stored;
  }
  return sessionWarmup;
}

export function setDesiredWarmup(on: boolean): void {
  sessionWarmup = on;
  writeStored(WARMUP_KEY, on);
}
