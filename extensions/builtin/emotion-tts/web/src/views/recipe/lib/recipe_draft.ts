import { isRecord, readStored, removeStored, writeStored } from "../../../services/browser_store";
import type { Deployment } from "../../../services/deployments_client";
import type {
  CachePolicy,
  EmotionMode,
  GlobalEmotion,
  OutputFormat,
} from "../../../services/types";
import type { EditorMode } from "../components/editor_mode_toggle/editor_mode_toggle";
import {
  PERFORMANCE_DEFAULTS,
  type PerformanceSlidersValue,
} from "../components/performance_sliders";
import type { Job } from "../components/storyboard/storyboard_data";
import { newEmptyRow, type PerCharacterRow } from "./serialise_rows";

const RECIPE_META_KEY = "__recipe";
const DRAFT_VERSION = 1;
const EMOTION_AXES = 8;
const EMOTION_ALPHA_MAX = 10;
const PITCH_LIMIT_ST = 12;
const SPEED_MIN = 0.5;
const SPEED_MAX = 2;

const EDITOR_MODES: readonly EditorMode[] = ["quick", "rows", "story", "storyboard"];
const CACHE_POLICIES: readonly CachePolicy[] = [
  "use_cache",
  "force_regenerate",
  "read_only_cache",
];
const OUTPUT_FORMATS: readonly OutputFormat[] = ["wav", "mp3", "flac"];
const EMOTION_MODES: readonly EmotionMode[] = [
  "none",
  "audio_ref",
  "emotion_vector",
  "qwen_template",
];

const GENERATION_DEFAULTS: Record<string, unknown> = {
  temperature: 0.8,
  top_p: 0.8,
  seed: 42,
  num_beams: 10,
  max_text_tokens_per_segment: 80,
  lang: "EN",
};

/** Everything the user authors on the recipe screen. */
export interface RecipeSnapshot {
  editorMode: EditorMode;
  script: string;
  rows: PerCharacterRow[];
  storyText: string;
  castJobs: Job[];
  globalEmotion: GlobalEmotion;
  performance: PerformanceSlidersValue;
  cachePolicy: CachePolicy;
  outputFormat: OutputFormat;
  speedFactor: number;
  generation: Record<string, unknown>;
}

/** The PATCH body for a snapshot, without its revision stamp. */
export interface RecipeBody {
  defaultOutputFormat: string;
  defaultSpeedFactor: number;
  defaultGenerationOverrides: Record<string, unknown>;
}

export interface RecipeDraft {
  revision: number;
  baseRevision: number;
  body: RecipeBody;
}

export interface LoadedRecipe {
  snapshot: RecipeSnapshot;
  serverRevision: number;
  /** Revision of the recovered draft, or null when the server copy is shown. */
  restoredRevision: number | null;
}

type Raw = Record<string, unknown>;

function parseObject(json: string): Raw {
  try {
    const value = JSON.parse(json) as unknown;
    if (isRecord(value)) {
      return value;
    }
    return {};
  } catch {
    return {};
  }
}

function metaOf(overrides: Raw): Raw {
  const meta = overrides[RECIPE_META_KEY];
  if (isRecord(meta)) {
    return meta;
  }
  return {};
}

/** The sidecar is UI state and must never reach the generation payload. */
function withoutMeta(overrides: Raw): Raw {
  const entries = Object.entries(overrides).filter(([key]) => key !== RECIPE_META_KEY);
  return Object.fromEntries(entries);
}

function oneOf<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return allowed.find((candidate) => candidate === value) ?? fallback;
}

function numberWithin(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < min || value > max) {
    return fallback;
  }
  return value;
}

function textOf(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  return "";
}

function parseRow(raw: unknown): PerCharacterRow | null {
  if (!isRecord(raw) || typeof raw.text !== "string" || typeof raw.character !== "string") {
    return null;
  }
  const empty = newEmptyRow();
  let id = empty.id;
  if (typeof raw.id === "string" && raw.id.length > 0) {
    id = raw.id;
  }
  let presetId: string | null = null;
  if (typeof raw.presetId === "string") {
    presetId = raw.presetId;
  }
  const alpha = numberWithin(raw.alpha, 0, 1, empty.alpha);
  return { id, character: raw.character, presetId, alpha, text: raw.text };
}

function parseRows(raw: unknown): PerCharacterRow[] {
  if (!Array.isArray(raw)) {
    return [newEmptyRow()];
  }
  const rows = raw.map(parseRow).filter((row): row is PerCharacterRow => row !== null);
  if (rows.length === 0) {
    return [newEmptyRow()];
  }
  return rows;
}

function parseCastJob(raw: unknown): Job | null {
  if (!isRecord(raw) || typeof raw.id !== "string" || !Array.isArray(raw.segIds)) {
    return null;
  }
  const segIds = raw.segIds.filter((id): id is string => typeof id === "string");
  const isComplete = segIds.length > 0 && segIds.length === raw.segIds.length;
  if (!isComplete || typeof raw.voiceId !== "string" || typeof raw.emotion !== "string") {
    return null;
  }
  return { id: raw.id, segIds, voiceId: raw.voiceId, emotion: raw.emotion, status: "queued" };
}

function parseCastJobs(raw: unknown): Job[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw.map(parseCastJob).filter((job): job is Job => job !== null);
}

function parseVector(raw: unknown): GlobalEmotion["vector"] | null {
  if (!Array.isArray(raw) || raw.length !== EMOTION_AXES) {
    return null;
  }
  if (!raw.every((axis) => typeof axis === "number" && Number.isFinite(axis))) {
    return null;
  }
  return raw as NonNullable<GlobalEmotion["vector"]>;
}

function parseGlobalEmotion(raw: unknown): GlobalEmotion {
  if (!isRecord(raw)) {
    return { mode: "none", emotionAlpha: 1 };
  }
  const emotion: GlobalEmotion = {
    mode: oneOf(raw.mode, EMOTION_MODES, "none"),
    emotionAlpha: numberWithin(raw.emotionAlpha, 0, EMOTION_ALPHA_MAX, 1),
  };
  const vector = parseVector(raw.vector);
  if (vector) {
    emotion.vector = vector;
  }
  if (typeof raw.qwenTemplate === "string") {
    emotion.qwenTemplate = raw.qwenTemplate;
  }
  if (typeof raw.audioRefVoiceAssetId === "string") {
    emotion.audioRefVoiceAssetId = raw.audioRefVoiceAssetId;
  }
  return emotion;
}

function parsePerformance(raw: unknown, speedFactor: number): PerformanceSlidersValue {
  let source: Raw = {};
  if (isRecord(raw)) {
    source = raw;
  }
  return {
    intensity: numberWithin(source.intensity, 0, 1, PERFORMANCE_DEFAULTS.intensity),
    pitchSt: numberWithin(
      source.pitchSt,
      -PITCH_LIMIT_ST,
      PITCH_LIMIT_ST,
      PERFORMANCE_DEFAULTS.pitchSt,
    ),
    pace: speedFactor,
  };
}

function parseEditorMode(meta: Raw, hasDefaultVoice: boolean): EditorMode {
  let fallback: EditorMode = "rows";
  if (typeof meta.quickMode === "boolean" || hasDefaultVoice) {
    fallback = "quick";
  }
  return oneOf(meta.editorMode, EDITOR_MODES, fallback);
}

function parseBody(body: RecipeBody, hasDefaultVoice: boolean): RecipeSnapshot {
  const meta = metaOf(body.defaultGenerationOverrides);
  const speedFactor = numberWithin(body.defaultSpeedFactor, SPEED_MIN, SPEED_MAX, 1);
  return {
    editorMode: parseEditorMode(meta, hasDefaultVoice),
    script: textOf(meta.script),
    rows: parseRows(meta.rows),
    storyText: textOf(meta.storyText),
    castJobs: parseCastJobs(meta.castJobs),
    globalEmotion: parseGlobalEmotion(meta.globalEmotion),
    performance: parsePerformance(meta.performance, speedFactor),
    cachePolicy: oneOf(meta.cachePolicy, CACHE_POLICIES, "force_regenerate"),
    outputFormat: oneOf(body.defaultOutputFormat, OUTPUT_FORMATS, "mp3"),
    speedFactor,
    generation: { ...GENERATION_DEFAULTS, ...withoutMeta(body.defaultGenerationOverrides) },
  };
}

function revisionOf(overrides: Raw): number {
  return numberWithin(metaOf(overrides).revision, 0, Number.MAX_SAFE_INTEGER, 0);
}

function serverBody(deployment: Deployment): RecipeBody {
  return {
    defaultOutputFormat: deployment.defaultOutputFormat,
    defaultSpeedFactor: deployment.defaultSpeedFactor,
    defaultGenerationOverrides: parseObject(deployment.defaultGenerationOverridesJson ?? ""),
  };
}

export function toBody(snapshot: RecipeSnapshot): RecipeBody {
  return {
    defaultOutputFormat: snapshot.outputFormat,
    defaultSpeedFactor: snapshot.speedFactor,
    defaultGenerationOverrides: {
      ...withoutMeta(snapshot.generation),
      [RECIPE_META_KEY]: {
        editorMode: snapshot.editorMode,
        quickMode: snapshot.editorMode === "quick",
        cachePolicy: snapshot.cachePolicy,
        storyText: snapshot.storyText,
        script: snapshot.script,
        rows: snapshot.rows,
        castJobs: snapshot.castJobs,
        globalEmotion: snapshot.globalEmotion,
        performance: snapshot.performance,
      },
    },
  };
}

export function stampRevision(body: RecipeBody, revision: number): RecipeBody {
  const overrides = body.defaultGenerationOverrides;
  return {
    ...body,
    defaultGenerationOverrides: {
      ...overrides,
      [RECIPE_META_KEY]: { ...metaOf(overrides), revision },
    },
  };
}

export function readServerRevision(deployment: Deployment): number {
  return revisionOf(serverBody(deployment).defaultGenerationOverrides);
}

export function readServerSnapshot(deployment: Deployment): RecipeSnapshot {
  return parseBody(serverBody(deployment), deployment.defaultVoiceAssetId != null);
}

function draftKey(deploymentId: string): string {
  return `draft.${deploymentId}`;
}

export function readDraft(deploymentId: string): RecipeDraft | null {
  const raw = readStored(draftKey(deploymentId));
  if (!isRecord(raw) || raw.version !== DRAFT_VERSION || !isRecord(raw.body)) {
    return null;
  }
  const { revision, baseRevision, body } = raw;
  if (typeof revision !== "number" || typeof baseRevision !== "number") {
    return null;
  }
  if (!isRecord(body.defaultGenerationOverrides)) {
    return null;
  }
  return { revision, baseRevision, body: body as unknown as RecipeBody };
}

/** Never replaces a newer draft written by another tab. */
export function writeDraft(deploymentId: string, draft: RecipeDraft): boolean {
  const existing = readDraft(deploymentId);
  if (existing && existing.revision > draft.revision) {
    return true;
  }
  return writeStored(draftKey(deploymentId), { version: DRAFT_VERSION, ...draft });
}

/** Removes the draft unless it holds edits newer than `savedRevision`. */
export function clearDraft(deploymentId: string, savedRevision: number): void {
  const existing = readDraft(deploymentId);
  if (existing && existing.revision > savedRevision) {
    return;
  }
  removeStored(draftKey(deploymentId));
}

/** A draft wins only when it is newer than the server copy. If the server went
 * back to before the draft's base, the recipe was replaced and the draft is old. */
function isDraftCurrent(draft: RecipeDraft, serverRevision: number): boolean {
  return draft.revision > serverRevision && draft.baseRevision <= serverRevision;
}

export function loadRecipe(deployment: Deployment): LoadedRecipe {
  const serverRevision = readServerRevision(deployment);
  const draft = readDraft(deployment.deploymentId);
  if (draft && isDraftCurrent(draft, serverRevision)) {
    const snapshot = parseBody(draft.body, deployment.defaultVoiceAssetId != null);
    return { snapshot, serverRevision, restoredRevision: draft.revision };
  }
  return { snapshot: readServerSnapshot(deployment), serverRevision, restoredRevision: null };
}
