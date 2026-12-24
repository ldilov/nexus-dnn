import type { StoryboardJob } from "../components/run_panel_items";

export const TRIGGER_GENERATE = "emotion-tts:trigger-generate" as const;
export const RUN_STATE = "emotion-tts:run-state" as const;
export const RUN_COMPLETED = "emotion-tts:run-completed" as const;
export const AUDIO_DELETED = "emotion-tts:audio-deleted" as const;

export interface TriggerGenerateDetail {
  /** Renders exactly these; without them everything that is out of date. */
  jobs: readonly StoryboardJob[] | null;
}

export interface RunStateDetail {
  busy: boolean;
}

export function dispatchTriggerGenerate(jobs: readonly StoryboardJob[] | null = null): void {
  if (typeof window === "undefined") return;
  const detail: TriggerGenerateDetail = { jobs };
  window.dispatchEvent(new CustomEvent<TriggerGenerateDetail>(TRIGGER_GENERATE, { detail }));
}

export function dispatchRunState(detail: RunStateDetail): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<RunStateDetail>(RUN_STATE, { detail }));
}

export function subscribeTriggerGenerate(
  listener: (detail: TriggerGenerateDetail) => void,
): () => void {
  if (typeof window === "undefined") return () => undefined;
  const handler = (event: Event): void => {
    const { detail } = event as CustomEvent<TriggerGenerateDetail | null>;
    listener({ jobs: detail?.jobs ?? null });
  };
  window.addEventListener(TRIGGER_GENERATE, handler);
  return () => window.removeEventListener(TRIGGER_GENERATE, handler);
}

export function subscribeRunState(
  listener: (detail: RunStateDetail) => void,
): () => void {
  if (typeof window === "undefined") return () => undefined;
  const handler = (event: Event): void => {
    const detail = (event as CustomEvent<RunStateDetail>).detail;
    if (detail) listener(detail);
  };
  window.addEventListener(RUN_STATE, handler);
  return () => window.removeEventListener(RUN_STATE, handler);
}

/** Fired when finished audio was deleted, so lists of it can reload. */
export function dispatchAudioDeleted(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(AUDIO_DELETED));
}

export function subscribeAudioDeleted(listener: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;
  window.addEventListener(AUDIO_DELETED, listener);
  return () => window.removeEventListener(AUDIO_DELETED, listener);
}

export interface RunCompletedDetail {
  producedJobIds: readonly string[];
}

/** Fired once generation ends with at least some audio. Jobs that are not
 * listed failed or were cancelled. */
export function dispatchRunCompleted(detail: RunCompletedDetail): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<RunCompletedDetail>(RUN_COMPLETED, { detail }));
}

export function subscribeRunCompleted(
  listener: (detail: RunCompletedDetail) => void,
): () => void {
  if (typeof window === "undefined") return () => undefined;
  const handler = (event: Event): void => {
    const detail = (event as CustomEvent<RunCompletedDetail>).detail;
    if (detail) listener(detail);
  };
  window.addEventListener(RUN_COMPLETED, handler);
  return () => window.removeEventListener(RUN_COMPLETED, handler);
}
