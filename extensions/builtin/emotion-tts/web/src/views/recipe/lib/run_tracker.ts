import { ExtensionApiError } from "../../../services/http";
import {
  cancelRun,
  createRun,
  createRuns,
  getRun,
  listRuns,
  resumeRun,
  subscribeRunProgress,
} from "../../../services/runs_client";
import type { CreateRunRequest, ProgressEvent, Run } from "../../../services/types";
import type { JobRef } from "../components/run_panel_items";
import { clearRunRecord, loadRunRecord, saveRunRecord, type RunRecord } from "./run_record";
import {
  applyProgress,
  applyRunDetail,
  areAllCardsFinished,
  createSession,
  dropRun,
  EMPTY_SESSION,
  isFinalStatus,
  isLiveStatus,
  producedJobIds,
  settleRun,
  type RunSession,
  type SessionChunk,
  type SessionKind,
} from "./run_session";

export type RunPhase = "restoring" | "idle" | "starting" | "running" | "terminal" | "error";

export interface TrackerError {
  title: string;
  message: string;
}

export interface TrackerState {
  phase: RunPhase;
  session: RunSession;
  /** Last finished run of a single-run session, for export and resume. */
  run: Run | null;
  /** The finished run behind a storyboard that used only one, for its export. */
  exportedRun: Run | null;
  error: TrackerError | null;
}

export interface RunPlan {
  kind: SessionKind;
  payloads: CreateRunRequest[];
  jobs: JobRef[][];
}

export interface TrackerCallbacks {
  onChange: (state: TrackerState) => void;
  onProduced: (jobIds: readonly string[]) => void;
  onRunFinished: (run: Run) => void;
  onAlreadyRunning: () => void;
}

export const RECONNECT_DELAY_MS = 3000;
const EXPORT_ATTEMPTS = 10;
const LIVE_LOOKUP_LIMIT = 50;
const HTTP_NOT_FOUND = 404;
const HTTP_CONFLICT = 409;

export const INITIAL_TRACKER_STATE: TrackerState = {
  phase: "restoring",
  session: EMPTY_SESSION,
  run: null,
  exportedRun: null,
  error: null,
};

interface Attachment {
  closeStream: (() => void) | null;
  retryTimer: ReturnType<typeof setTimeout> | null;
  checking: boolean;
}

type LookupResult =
  | { outcome: "found"; run: Run }
  | { outcome: "missing" }
  | { outcome: "unreachable" };

function hasStatus(err: unknown, ...statuses: number[]): boolean {
  return err instanceof ExtensionApiError && statuses.includes(err.status);
}

function messageOf(err: unknown): string {
  if (err instanceof Error) {
    return err.message;
  }
  return "unknown error";
}

/** Follows a deployment's generation runs. The server decides what is running;
 * this class re-attaches after a reload and survives dropped connections. */
export class RunTracker {
  private state: TrackerState = INITIAL_TRACKER_STATE;
  private readonly attached = new Map<string, Attachment>();
  private readonly settled = new Set<string>();
  private cancelRequested = false;
  private attaching = false;
  private disposed = false;

  constructor(
    private readonly deploymentId: string,
    private readonly callbacks: TrackerCallbacks,
  ) {}

  dispose(): void {
    this.disposed = true;
    this.detachAll();
  }

  /** Attach to live runs and to runs that finished while the page was closed. */
  async restore(): Promise<void> {
    const record = loadRunRecord(this.deploymentId);
    let liveIds: string[] = [];
    try {
      liveIds = await this.findLiveRuns();
    } catch {
      liveIds = [];
    }
    if (this.disposed) {
      return;
    }
    const recordIds = (record?.runs ?? []).map((entry) => entry.runId);
    const runIds = [...new Set([...recordIds, ...liveIds])];
    if (runIds.length === 0) {
      this.update({ phase: "idle" });
      return;
    }
    await this.attachExisting(runIds, record);
  }

  /** Pick up runs started elsewhere, for example in another tab. */
  async recheck(): Promise<void> {
    if (this.isBusy() || this.attaching) {
      return;
    }
    let liveIds: string[] = [];
    try {
      liveIds = await this.findLiveRuns();
    } catch {
      return;
    }
    if (this.disposed || this.isBusy() || liveIds.length === 0) {
      return;
    }
    await this.attachExisting(liveIds, loadRunRecord(this.deploymentId));
  }

  async start(plan: RunPlan): Promise<void> {
    if (this.isBusy() || this.attaching) {
      return;
    }
    this.cancelRequested = false;
    this.update({ ...INITIAL_TRACKER_STATE, phase: "starting" });
    let liveIds: string[];
    try {
      liveIds = await this.findLiveRuns();
    } catch (err) {
      this.fail("Could not check for a running generation", err);
      return;
    }
    if (this.disposed) {
      return;
    }
    const isCancelled = this.takeCancelRequest();
    if (liveIds.length > 0) {
      this.callbacks.onAlreadyRunning();
      await this.attachExisting(liveIds, loadRunRecord(this.deploymentId));
      return;
    }
    if (isCancelled) {
      this.update({ phase: "idle" });
      return;
    }
    await this.create(plan);
  }

  async resume(runId: string): Promise<void> {
    if (this.isBusy() || this.attaching) {
      return;
    }
    this.cancelRequested = false;
    this.update({ phase: "starting", error: null });
    try {
      const resumed = await resumeRun(this.deploymentId, runId);
      this.follow({ kind: "single", runs: [{ runId: resumed.runId, jobs: [] }] });
    } catch (err) {
      this.fail("Run failed to resume", err);
    }
  }

  async cancel(): Promise<void> {
    if (this.state.phase === "starting") {
      this.cancelRequested = true;
      return;
    }
    const runIds = [...this.attached.keys()];
    const results = await Promise.allSettled(
      runIds.map((runId) => cancelRun(this.deploymentId, runId)),
    );
    if (this.disposed) {
      return;
    }
    let failure: unknown = null;
    for (const [index, result] of results.entries()) {
      const runId = runIds[index] as string;
      if (result.status === "rejected" && !hasStatus(result.reason, HTTP_CONFLICT, HTTP_NOT_FOUND)) {
        failure = result.reason;
        continue;
      }
      if (this.attached.has(runId)) {
        this.settleCancelled(runId);
      }
    }
    if (failure) {
      this.update({ error: { title: "Could not cancel", message: messageOf(failure) } });
    }
    if (this.attached.size === 0 && this.state.phase === "running") {
      clearRunRecord(this.deploymentId);
      this.update({ phase: "terminal" });
    }
  }

  /** A cancel pressed while starting applies once, and only to runs started here. */
  private takeCancelRequest(): boolean {
    const isRequested = this.cancelRequested;
    this.cancelRequested = false;
    return isRequested;
  }

  private async create(plan: RunPlan): Promise<void> {
    try {
      const created = await this.createAll(plan);
      const runs = created.map((runId, index) => ({ runId, jobs: plan.jobs[index] ?? [] }));
      this.follow({ kind: plan.kind, runs });
    } catch (err) {
      const mayHaveStarted = plan.payloads.length > 1 || !(err instanceof ExtensionApiError);
      if (mayHaveStarted) {
        await this.attachStrays();
      }
      if (this.disposed) {
        return;
      }
      const error = { title: "Run failed to start", message: messageOf(err) };
      if (this.attached.size > 0) {
        this.update({ error });
      } else {
        this.cancelRequested = false;
        this.update({ phase: "error", error });
      }
    }
  }

  private async createAll(plan: RunPlan): Promise<string[]> {
    const [first] = plan.payloads;
    if (plan.kind === "single" && first) {
      const created = await createRun(this.deploymentId, first);
      return [created.runId];
    }
    const created = await createRuns(this.deploymentId, plan.payloads);
    return created.map((response) => response.runId);
  }

  private async attachStrays(): Promise<void> {
    try {
      const liveIds = await this.findLiveRuns();
      if (liveIds.length > 0 && !this.disposed) {
        await this.attachExisting(liveIds, null);
        this.cancelIfRequested();
      }
    } catch {
      return;
    }
  }

  /** The record is saved even after dispose so the next page load finds the runs. */
  private follow(record: RunRecord): void {
    saveRunRecord(this.deploymentId, record);
    if (this.disposed) {
      return;
    }
    this.detachAll();
    const chunks = record.runs.map((entry) => toChunk(entry.runId, record));
    this.update({
      phase: "running",
      run: null,
      exportedRun: null,
      error: null,
      session: createSession(record.kind, chunks),
    });
    for (const entry of record.runs) {
      this.attached.set(entry.runId, newAttachment());
      this.openStream(entry.runId);
    }
    this.cancelIfRequested();
  }

  private cancelIfRequested(): void {
    if (this.takeCancelRequest()) {
      void this.cancel();
    }
  }

  private async attachExisting(runIds: string[], record: RunRecord | null): Promise<void> {
    this.attaching = true;
    const lookups = await Promise.all(runIds.map((runId) => this.lookUp(runId)));
    this.attaching = false;
    if (this.disposed) {
      return;
    }
    this.detachAll();
    const kind = sessionKindFor(runIds, record);
    let session = createSession(kind, runIds.map((runId) => toChunk(runId, record)));
    let finishedRun: Run | null = null;
    for (const [index, runId] of runIds.entries()) {
      const lookup = lookups[index] as LookupResult;
      if (lookup.outcome === "missing") {
        session = dropRun(session, runId);
        continue;
      }
      if (lookup.outcome === "found") {
        session = applyRunDetail(session, lookup.run);
      }
      if (lookup.outcome === "found" && isFinalStatus(lookup.run.status)) {
        finishedRun = lookup.run;
        this.settled.add(runId);
        continue;
      }
      this.attached.set(runId, newAttachment());
    }
    this.showAttached(session, finishedRun);
  }

  private showAttached(session: RunSession, finishedRun: Run | null): void {
    if (session.chunks.length === 0) {
      clearRunRecord(this.deploymentId);
      this.update({ ...INITIAL_TRACKER_STATE, phase: "idle" });
      return;
    }
    let run: Run | null = null;
    if (session.kind === "single") {
      run = finishedRun;
    }
    this.update({ phase: "running", session, run, error: null });
    if (this.attached.size === 0) {
      this.finish();
      return;
    }
    saveRunRecord(this.deploymentId, toRecord(session));
    for (const runId of this.attached.keys()) {
      this.openStream(runId);
    }
  }

  private async findLiveRuns(): Promise<string[]> {
    // The server applies its status filter after the limit, so filter here.
    const { runs } = await listRuns(this.deploymentId, { limit: LIVE_LOOKUP_LIMIT });
    const live = (runs ?? []).filter(
      (run) => isLiveStatus(run.status) && run.kind !== "test_line" && !this.settled.has(run.runId),
    );
    return live.map((run) => run.runId);
  }

  private async lookUp(runId: string): Promise<LookupResult> {
    try {
      const run = await getRun(this.deploymentId, runId);
      if (!isLiveStatus(run.status) && !isFinalStatus(run.status)) {
        return { outcome: "unreachable" };
      }
      return { outcome: "found", run };
    } catch (err) {
      if (hasStatus(err, HTTP_NOT_FOUND)) {
        return { outcome: "missing" };
      }
      return { outcome: "unreachable" };
    }
  }

  private openStream(runId: string): void {
    const attachment = this.attached.get(runId);
    if (!attachment || attachment.closeStream) {
      return;
    }
    attachment.closeStream = subscribeRunProgress(
      this.deploymentId,
      runId,
      (event) => this.handleEvent(event),
      () => void this.verify(runId),
    );
  }

  private handleEvent(event: ProgressEvent): void {
    if (!this.attached.has(event.runId)) {
      return;
    }
    if (event.type === "run_terminal") {
      void this.verify(event.runId);
      return;
    }
    const session = applyProgress(this.state.session, event);
    this.update({ session });
    if (areAllCardsFinished(session)) {
      this.finish();
    }
  }

  /** Ask the server what a run is doing after its stream ended or dropped. */
  private async verify(runId: string): Promise<void> {
    const attachment = this.attached.get(runId);
    if (!attachment || attachment.checking) {
      return;
    }
    attachment.checking = true;
    stopStream(attachment);
    const lookup = await this.lookUp(runId);
    attachment.checking = false;
    if (this.disposed || this.attached.get(runId) !== attachment) {
      return;
    }
    if (lookup.outcome === "unreachable") {
      attachment.retryTimer = setTimeout(() => void this.verify(runId), RECONNECT_DELAY_MS);
      return;
    }
    if (lookup.outcome === "missing") {
      this.detach(runId);
      this.update({ session: dropRun(this.state.session, runId) });
      this.finishIfDone();
      return;
    }
    this.update({ session: applyRunDetail(this.state.session, lookup.run) });
    if (isLiveStatus(lookup.run.status)) {
      attachment.retryTimer = setTimeout(() => this.openStream(runId), RECONNECT_DELAY_MS);
      return;
    }
    this.detach(runId);
    if (this.state.session.kind === "single") {
      this.update({ run: lookup.run });
      this.callbacks.onRunFinished(lookup.run);
    }
    this.finishIfDone();
  }

  private finishIfDone(): void {
    if (this.attached.size > 0) {
      return;
    }
    if (this.state.session.chunks.length === 0) {
      clearRunRecord(this.deploymentId);
      this.update({ ...INITIAL_TRACKER_STATE, phase: "idle" });
      return;
    }
    this.finish();
  }

  private finish(): void {
    this.detachAll();
    for (const chunk of this.state.session.chunks) {
      this.settled.add(chunk.runId);
    }
    clearRunRecord(this.deploymentId);
    this.update({ phase: "terminal" });
    void this.findExport();
    const produced = producedJobIds(this.state.session);
    if (produced.length > 0) {
      this.callbacks.onProduced(produced);
    }
  }

  /** The last card can finish shortly before the run and its export do. */
  private async findExport(): Promise<void> {
    const { session } = this.state;
    const [only, ...others] = session.chunks;
    if (session.kind !== "storyboard" || !only || others.length > 0) {
      return;
    }
    for (let attempt = 0; attempt < EXPORT_ATTEMPTS; attempt += 1) {
      const lookup = await this.lookUp(only.runId);
      const isShown = this.state.session.chunks.some((chunk) => chunk.runId === only.runId);
      if (this.disposed || !isShown) {
        return;
      }
      if (lookup.outcome === "found" && isFinalStatus(lookup.run.status)) {
        this.update({ exportedRun: lookup.run });
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, RECONNECT_DELAY_MS));
    }
  }

  private settleCancelled(runId: string): void {
    this.detach(runId);
    this.update({ session: settleRun(this.state.session, runId, "cancelled") });
    void this.showFinalDetail(runId);
  }

  private async showFinalDetail(runId: string): Promise<void> {
    const lookup = await this.lookUp(runId);
    const isShown = this.state.session.chunks.some((chunk) => chunk.runId === runId);
    if (this.disposed || lookup.outcome !== "found" || !isShown) {
      return;
    }
    this.update({ session: applyRunDetail(this.state.session, lookup.run) });
    if (this.state.session.kind === "single" && isFinalStatus(lookup.run.status)) {
      this.update({ run: lookup.run });
    }
  }

  private detach(runId: string): void {
    const attachment = this.attached.get(runId);
    if (attachment) {
      stopStream(attachment);
    }
    this.attached.delete(runId);
    this.settled.add(runId);
  }

  private detachAll(): void {
    for (const attachment of this.attached.values()) {
      stopStream(attachment);
    }
    this.attached.clear();
  }

  private isBusy(): boolean {
    return ["restoring", "starting", "running"].includes(this.state.phase);
  }

  private fail(title: string, err: unknown): void {
    this.cancelRequested = false;
    this.update({ phase: "error", error: { title, message: messageOf(err) } });
  }

  private update(patch: Partial<TrackerState>): void {
    if (this.disposed) {
      return;
    }
    this.state = { ...this.state, ...patch };
    this.callbacks.onChange(this.state);
  }
}

function newAttachment(): Attachment {
  return { closeStream: null, retryTimer: null, checking: false };
}

function stopStream(attachment: Attachment): void {
  attachment.closeStream?.();
  attachment.closeStream = null;
  if (attachment.retryTimer !== null) {
    clearTimeout(attachment.retryTimer);
    attachment.retryTimer = null;
  }
}

function toChunk(runId: string, record: RunRecord | null): SessionChunk {
  const known = record?.runs.find((entry) => entry.runId === runId);
  const jobs = known?.jobs ?? [];
  return { runId, jobs, discovered: jobs.length === 0 };
}

function toRecord(session: RunSession): RunRecord {
  const runs = session.chunks.map((chunk) => {
    if (chunk.discovered) {
      return { runId: chunk.runId, jobs: [] };
    }
    return { runId: chunk.runId, jobs: chunk.jobs };
  });
  return { kind: session.kind, runs };
}

function sessionKindFor(runIds: readonly string[], record: RunRecord | null): SessionKind {
  if (runIds.length > 1) {
    return "storyboard";
  }
  const isRecorded = record?.runs.some((entry) => runIds.includes(entry.runId)) ?? false;
  if (isRecorded && record) {
    return record.kind;
  }
  return "single";
}
