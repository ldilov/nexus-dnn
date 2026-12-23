import type { AdvancedSettings, CreateRenderRequest, SceneSpec } from "../../api";
import { type StorageScope, browserStorage, readOwn, writeScoped } from "./scoped_storage";

export const LEGACY_DRAFT_KEY = "nexus.ltx23.legacy.draft.v1";

const PROFILES: readonly unknown[] = ["auto", "rtx50-ltx25-nvfp4", "rtx50-nvfp4", "rtx50-fp8", "rtx40-fp8"];
const QUALITIES: readonly unknown[] = ["draft", "balanced_16gb", "quality_16gb", "high"];
const MIN_SECONDS = 1;
const MAX_SECONDS = 300;

type Rec = Record<string, unknown>;

function isRecord(value: unknown): value is Rec {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function isSetting(value: unknown): boolean {
  return isFiniteNumber(value) || typeof value === "string" || typeof value === "boolean" || isRecord(value);
}

function scenesFrom(value: unknown): SceneSpec[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter(isRecord).map((raw) => ({
    prompt: typeof raw.prompt === "string" ? raw.prompt : "",
    ...(isFiniteNumber(raw.duration_seconds) ? { duration_seconds: raw.duration_seconds } : {}),
    ...(isFiniteNumber(raw.seed) ? { seed: raw.seed } : {}),
  }));
}

function advancedFrom(value: unknown): AdvancedSettings | null {
  if (!isRecord(value)) {
    return null;
  }
  const known = Object.entries(value).filter(([, setting]) => isSetting(setting));
  if (known.length === 0) {
    return null;
  }
  return Object.fromEntries(known) as AdvancedSettings;
}

function optionalText(raw: Rec): Partial<CreateRenderRequest> {
  const names = ["negative_prompt", "style_prompt", "character_prompt", "input_image_artifact_id"] as const;
  const kept = names.filter((name) => typeof raw[name] === "string" && raw[name] !== "");
  return Object.fromEntries(kept.map((name) => [name, raw[name]]));
}

/** A stored legacy form over `defaults`; invalid fields fall back instead of breaking the form. */
export function sanitizeLegacyDraft(raw: unknown, defaults: CreateRenderRequest): CreateRenderRequest {
  if (!isRecord(raw)) {
    return defaults;
  }
  const scenes = scenesFrom(raw.scenes);
  const advanced = advancedFrom(raw.advanced);
  const seconds = isFiniteNumber(raw.duration_seconds) ? raw.duration_seconds : defaults.duration_seconds;
  const profile = PROFILES.includes(raw.runtime_profile) ? raw.runtime_profile : defaults.runtime_profile;
  const quality = QUALITIES.includes(raw.quality_preset) ? raw.quality_preset : defaults.quality_preset;
  return {
    ...defaults,
    ...optionalText(raw),
    prompt: typeof raw.prompt === "string" ? raw.prompt : defaults.prompt,
    duration_seconds: Math.min(MAX_SECONDS, Math.max(MIN_SECONDS, seconds)),
    runtime_profile: profile as CreateRenderRequest["runtime_profile"],
    quality_preset: quality as CreateRenderRequest["quality_preset"],
    ...(isFiniteNumber(raw.seed) ? { seed: raw.seed } : {}),
    ...(scenes.length > 0 ? { scenes } : {}),
    ...(advanced ? { advanced } : {}),
  };
}

export function loadLegacyDraft(
  defaults: CreateRenderRequest,
  scope: StorageScope,
  store: Storage | undefined = browserStorage(),
): CreateRenderRequest {
  try {
    return sanitizeLegacyDraft(JSON.parse(readOwn(LEGACY_DRAFT_KEY, scope, store) ?? "null"), defaults);
  } catch {
    return defaults;
  }
}

export function saveLegacyDraft(
  draft: CreateRenderRequest,
  scope: StorageScope,
  store: Storage | undefined = browserStorage(),
): boolean {
  return writeScoped(LEGACY_DRAFT_KEY, scope, JSON.stringify(draft), store);
}
