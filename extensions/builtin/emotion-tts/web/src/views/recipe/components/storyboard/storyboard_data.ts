import type { VoiceAsset } from "../../../../services/voice_assets_client";
import type { VectorPreset } from "../../../../services/presets_client";

export type AccentName = "primary" | "secondary" | "tertiary";

export type JobStatus = "queued" | "rendering" | "ready" | "failed";

/** Live per-item generation state derived from a run's SSE stream. One job maps
 * to exactly one prebuilt segment inside one run; `runId` is null until the run
 * the job belongs to has been created. */
export interface RunProgress {
  jobId: string;
  runId: string | null;
  status: "queued" | "generating" | "done" | "failed" | "cancelled";
  queuePosition?: number | undefined;
  queueTotal?: number | undefined;
  etaMs?: number | undefined;
  durationMs?: number | undefined;
  failureCategory?: string | undefined;
  // The completed utterance's id, present once `status === "done"`. Lets the
  // carousel preview the rendered audio via `/artifacts/{utteranceId}/download`.
  utteranceId?: string | undefined;
}

/** Project a live `RunProgress` onto the carousel's `JobStatus` palette. The
 * carousel has no "cancelled" surface, so cancelled falls back to queued. */
export function runProgressToJobStatus(rp: RunProgress): JobStatus {
  switch (rp.status) {
    case "generating":
      return "rendering";
    case "done":
      return "ready";
    case "failed":
      return "failed";
    default:
      return "queued";
  }
}

export interface Voice {
  id: string;
  name: string;
  role: string;
  icon: string;
  color: string;
  rgb: string;
  onColor: string;
  initial: string;
  lib: string;
}

export interface EmotionOption {
  id: string;
  label: string;
}

export interface StatusMeta {
  label: string;
  color: string;
  glow: string;
  pulse: boolean;
}

export const STATUS_META: Record<JobStatus, StatusMeta> = {
  queued: { label: "Queued", color: "var(--outline, #747578)", glow: "rgba(116,117,120,0)", pulse: false },
  rendering: { label: "Rendering", color: "var(--primary, #ba9eff)", glow: "rgba(186,158,255,0.6)", pulse: true },
  ready: { label: "Ready", color: "var(--acid-green, #22c55e)", glow: "rgba(34,197,94,0.6)", pulse: false },
  failed: { label: "Failed", color: "var(--error, #ff6e84)", glow: "rgba(255,110,132,0.5)", pulse: false },
};

interface Swatch {
  color: string;
  rgb: string;
  onColor: string;
}

/** Voice colours are drawn from the Spectral Graphite triad + modality hues so
 * the palette stays inside the design system (AC-5.1). */
const VOICE_SWATCHES: readonly Swatch[] = [
  { color: "#ba9eff", rgb: "186,158,255", onColor: "#2b006e" },
  { color: "#9093ff", rgb: "144,147,255", onColor: "#080079" },
  { color: "#ff8439", rgb: "255,132,57", onColor: "#471a00" },
  { color: "#21c7d9", rgb: "33,199,217", onColor: "#00363c" },
  { color: "#34d399", rgb: "52,211,153", onColor: "#003824" },
  { color: "#e879f9", rgb: "232,121,249", onColor: "#3b0a45" },
];

const VOICE_ICONS: readonly string[] = [
  "record_voice_over",
  "graphic_eq",
  "mic_external_on",
  "interpreter_mode",
  "voice_chat",
  "spatial_audio",
];

function roleForIndex(i: number): string {
  if (i === 0) return "Lead";
  if (i === 1) return "Support";
  return "Voice";
}

function initialOf(name: string): string {
  const c = name.trim().charAt(0);
  return c ? c.toUpperCase() : "?";
}

function byCreation(a: VoiceAsset, b: VoiceAsset): number {
  return a.createdAt - b.createdAt || a.voiceAssetId.localeCompare(b.voiceAssetId);
}

/** Build the casting palette from the deployment's voice library, without
 * pure-emotion assets. Colours follow creation order, so an upload does not
 * recolour the voices that were already there. */
export function buildVoices(assets: readonly VoiceAsset[]): readonly Voice[] {
  const usable = assets.filter((a) => a.isActive && (a.kind === "speaker" || a.kind === "mixed"));
  const oldestFirst = [...usable].sort(byCreation);
  const rankById = new Map(oldestFirst.map((asset, rank) => [asset.voiceAssetId, rank]));
  return usable.map((a) => {
    const i = rankById.get(a.voiceAssetId) ?? 0;
    const sw = VOICE_SWATCHES[i % VOICE_SWATCHES.length] as Swatch;
    const icon = VOICE_ICONS[i % VOICE_ICONS.length] as string;
    return {
      id: a.voiceAssetId,
      name: a.displayName || `Voice ${i + 1}`,
      role: roleForIndex(i),
      icon,
      color: sw.color,
      rgb: sw.rgb,
      onColor: sw.onColor,
      initial: initialOf(a.displayName || "V"),
      lib: a.displayName || a.voiceAssetId,
    };
  });
}

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "preset";
}

/** Emotion options from the deployment's vector presets, deduped by name. */
export function buildEmotions(presets: readonly VectorPreset[]): readonly EmotionOption[] {
  const seen = new Set<string>();
  const out: EmotionOption[] = [];
  for (const p of presets) {
    const id = slug(p.presetName);
    if (seen.has(id)) continue;
    seen.add(id);
    out.push({ id, label: p.presetName });
  }
  return out;
}

export function presetVectorForEmotionId(
  presets: readonly VectorPreset[],
  emotionId: string,
): number[] | null {
  const match = presets.find((p) => slug(p.presetName) === emotionId);
  if (!match) return null;
  const vector = match.vector;
  return Array.isArray(vector) && vector.length === 8 ? vector : null;
}

const SUMMARY_ORDER: readonly JobStatus[] = ["queued", "rendering", "ready", "failed"];

/** "2 queued · 1 ready", from the state each card shows. */
export function statusSummary(statuses: readonly JobStatus[]): string {
  const parts: string[] = [];
  for (const status of SUMMARY_ORDER) {
    const count = statuses.filter((candidate) => candidate === status).length;
    if (count > 0) {
      parts.push(`${count} ${status}`);
    }
  }
  return parts.join("  ·  ");
}

/** Stands in for a line whose voice was removed or has not loaded yet. */
export const FALLBACK_VOICE: Voice = {
  id: "",
  name: "Unassigned",
  role: "",
  icon: "graphic_eq",
  color: "var(--on-surface-variant, #c4c7c5)",
  rgb: "120,124,128",
  onColor: "#15171a",
  initial: "—",
  lib: "",
};

export function voiceById(voices: readonly Voice[], id: string): Voice {
  return voices.find((v) => v.id === id) ?? FALLBACK_VOICE;
}

export function emotionLabel(emotions: readonly EmotionOption[], id: string): string {
  return emotions.find((e) => e.id === id)?.label ?? id;
}
