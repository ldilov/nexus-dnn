import type { CreateRenderRequest, RenderRun } from "../../api";
import { LTX25_RUNTIME_PROFILE, isLtx25Profile } from "../domain/build_request";
import { errorText } from "./format";
import { isTerminal } from "./run_model";
import type { SubmitMeta } from "./useStudioRun";

type JsonObject = Record<string, unknown>;

const MISSING_SETTINGS = "This run did not record its settings, so it cannot be rerun.";
const LEGACY_SETTINGS = "This run uses the legacy LTX path and is view only in this studio.";
const AMBIGUOUS_PROFILE = "The saved runtime is ambiguous. Only explicit LTX-2.5 requests can be rerun here.";
const MISSING_SEED = "The saved seed is unavailable, so this run cannot be repeated with the same settings.";
const INVALID_SETTINGS = "The saved settings are incomplete or invalid, so this run cannot be rerun.";
const ACTIVE_SOURCE = "Wait for the original render to finish before rerunning its saved settings.";

function object(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function positive(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

export function savedRerunUnavailableReason(run: RenderRun): string | null {
  if (!isTerminal(run.status)) return ACTIVE_SOURCE;
  if (run.runtime_profile && !isLtx25Profile(run.runtime_profile)) return LEGACY_SETTINGS;
  const request = run.request;
  if (request == null) return MISSING_SETTINGS;
  if (!object(request)) return INVALID_SETTINGS;
  if (request.runtime_profile !== LTX25_RUNTIME_PROFILE) return AMBIGUOUS_PROFILE;
  if (!Number.isSafeInteger(request.seed) || Number(request.seed) < 0) return MISSING_SEED;
  const advanced = request.advanced;
  if (advanced != null && !object(advanced)) return INVALID_SETTINGS;
  const width = request.width ?? run.width;
  const height = request.height ?? run.height;
  if (typeof request.prompt !== "string" || typeof request.quality_preset !== "string"
    || !positive(request.duration_seconds) || !positive(width) || !positive(height)
    || !positive(run.output_fps)) return INVALID_SETTINGS;
  return null;
}

export interface PreparedSavedRerun {
  request: CreateRenderRequest;
  meta: SubmitMeta;
}

/** Replay the persisted request without rebuilding it from today's form defaults. */
export function prepareSavedRerun(run: RenderRun, thumbSource: string | null = null): PreparedSavedRerun {
  const reason = savedRerunUnavailableReason(run);
  if (reason || !run.request) throw new Error(reason ?? MISSING_SETTINGS);
  const { deployment_id: _ownership, ...request } = structuredClone(run.request);
  const fields = request as unknown as JsonObject;
  const advanced = object(request.advanced) ? request.advanced as JsonObject : {};
  const frame = { width: request.width ?? run.width, height: request.height ?? run.height };
  return {
    request,
    meta: {
      prompt: request.prompt,
      seconds: request.duration_seconds,
      frame,
      output: {
        width: positive(advanced.output_width) ? advanced.output_width : frame.width,
        height: positive(advanced.output_height) ? advanced.output_height : frame.height,
        fps: positive(fields.output_fps) ? fields.output_fps : positive(advanced.output_fps) ? advanced.output_fps : run.output_fps,
      },
      seed: request.seed ?? null,
      thumbSource: thumbSource?.startsWith("data:image/") ? thumbSource : null,
    },
  };
}

export interface SavedRerunState {
  pendingId: string | null;
  error: string | null;
}

export interface SavedRerunDependencies {
  getRun: (id: string, signal: AbortSignal) => Promise<RenderRun>;
  submit: (request: CreateRenderRequest, meta: SubmitMeta) => Promise<boolean>;
  blocked: () => string | null;
  thumbForRun?: (id: string) => string | null;
  onStarted?: () => void;
  onState: (state: SavedRerunState) => void;
}

/** Own the preparation lock and cancellation; the existing submit path owns the new render. */
export function createSavedRerunController(deps: SavedRerunDependencies) {
  let operation: AbortController | null = null;

  return {
    isPending: () => operation !== null,
    cancel: () => {
      operation?.abort();
      operation = null;
    },
    rerun: async (id: string): Promise<boolean> => {
      if (operation) return false;
      const blocker = deps.blocked();
      if (blocker) {
        deps.onState({ pendingId: null, error: blocker });
        return false;
      }
      const current = new AbortController();
      operation = current;
      deps.onState({ pendingId: id, error: null });
      let error: string | null = null;
      let started = false;
      try {
        const run = await deps.getRun(id, current.signal);
        if (current.signal.aborted || operation !== current) return false;
        if (run?.id !== id) throw new Error("The host did not return the selected run's saved settings.");
        const prepared = prepareSavedRerun(run, deps.thumbForRun?.(id));
        const changedBlocker = deps.blocked();
        if (changedBlocker) throw new Error(changedBlocker);
        if (current.signal.aborted || operation !== current) return false;
        started = await deps.submit(prepared.request, prepared.meta);
        if (!started) error = "Could not rerun the saved settings. Check the render monitor for details.";
      } catch (failure) {
        if (current.signal.aborted || operation !== current) return false;
        error = `Could not rerun saved settings: ${errorText(failure)}`;
      } finally {
        if (operation === current) {
          operation = null;
          deps.onState({ pendingId: null, error });
        }
      }
      if (started && !current.signal.aborted) deps.onStarted?.();
      return started;
    },
  };
}
