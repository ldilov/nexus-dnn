import type { Take } from "../../../services/takes_client";
import type { GlobalEmotion, PrebuiltSegment } from "../../../services/types";
import type { VoiceAsset } from "../../../services/voice_assets_client";
import type { StoryboardJob } from "../components/run_panel_items";
import { newSeed, placedLines, type Line } from "./lines";

const INPUTS_VERSION = 1;
const SEED_KEY = "seed";

/** Everything outside a line that changes how it sounds. */
export interface RenderSettings {
  generation: Record<string, unknown>;
  speedFactor: number;
  outputFormat: string;
  modelFamily: string | null;
  /** Used by lines without an emotion of their own. */
  globalEmotion: GlobalEmotion;
}

export type TakeState = "new" | "changed" | "ready";

/** A placed line together with its audio. */
export interface LineTakes {
  lineId: string;
  /** What to send to render it; null while its voice is missing. */
  job: StoryboardJob | null;
  /** Newest first. */
  takes: readonly Take[];
  currentIds: ReadonlySet<string>;
  /** The take that plays and is exported. */
  chosen: Take | null;
  state: TakeState;
}

export interface LineTakesSource {
  lines: readonly Line[];
  /** One job per line that can be spoken, with its final text and emotion. */
  jobs: readonly StoryboardJob[];
  takes: readonly Take[];
  voiceAssets: readonly VoiceAsset[];
  settings: RenderSettings;
}

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortKeys);
  }
  if (typeof value === "object" && value !== null) {
    const entries = Object.entries(value).sort(([a], [b]) => a.localeCompare(b));
    return Object.fromEntries(entries.map(([key, entry]) => [key, sortKeys(entry)]));
  }
  return value;
}

/** The recording the dispatcher hands to the engine: the edited one if there is one. */
function voiceSound(voiceAssets: readonly VoiceAsset[], voiceId: string): unknown {
  const asset = voiceAssets.find((candidate) => candidate.voiceAssetId === voiceId);
  return [voiceId, asset?.derivedArtifactRef ?? asset?.audioArtifactRef ?? null];
}

/** The emotion that is heard. Fields of the modes not in use are left out. */
function spokenEmotion(
  segment: PrebuiltSegment,
  globalEmotion: GlobalEmotion,
  voiceAssets: readonly VoiceAsset[],
): unknown {
  if (segment.emotion) {
    return segment.emotion;
  }
  const { mode, vector, qwenTemplate, audioRefVoiceAssetId, emotionAlpha } = globalEmotion;
  if (mode === "emotion_vector" && vector) {
    return { mode, vector, emotionAlpha };
  }
  if (mode === "qwen_template" && qwenTemplate) {
    return { mode, qwenTemplate, emotionAlpha };
  }
  if (mode === "audio_ref" && audioRefVoiceAssetId) {
    return { mode, sound: voiceSound(voiceAssets, audioRefVoiceAssetId), emotionAlpha };
  }
  return null;
}

/** Describes everything but the words and the seed that shapes a line's audio.
 * Two renders with the same words and inputs are interchangeable. */
export function lineInputs(
  segment: PrebuiltSegment,
  voiceAssets: readonly VoiceAsset[],
  settings: RenderSettings,
): string {
  const { [SEED_KEY]: _seed, ...generation } = settings.generation;
  const inputs = {
    version: INPUTS_VERSION,
    voice: voiceSound(voiceAssets, segment.voice_asset_id),
    emotion: spokenEmotion(segment, settings.globalEmotion, voiceAssets),
    generation,
    speedFactor: settings.speedFactor,
    outputFormat: settings.outputFormat,
    modelFamily: settings.modelFamily,
  };
  return JSON.stringify(sortKeys(inputs));
}

function groupByLine(takes: readonly Take[]): Map<string, Take[]> {
  const byLine = new Map<string, Take[]>();
  for (const take of takes) {
    const group = byLine.get(take.lineId);
    if (group) {
      group.push(take);
    } else {
      byLine.set(take.lineId, [take]);
    }
  }
  return byLine;
}

/** The kept take while it is current, else the newest current one, else the newest. */
function chooseTake(
  takes: readonly Take[],
  currentIds: ReadonlySet<string>,
  keptTakeId: string | null,
): Take | null {
  const current = takes.filter((take) => currentIds.has(take.utteranceId));
  const kept = current.find((take) => take.utteranceId === keptTakeId);
  return kept ?? current[0] ?? takes[0] ?? null;
}

function takeState(takes: readonly Take[], currentIds: ReadonlySet<string>): TakeState {
  if (takes.length === 0) {
    return "new";
  }
  if (currentIds.size === 0) {
    return "changed";
  }
  return "ready";
}

function currentTakeIds(takes: readonly Take[], segment: PrebuiltSegment | undefined): Set<string> {
  const current = takes.filter(
    (take) => segment !== undefined && take.text === segment.text && take.inputs === segment.inputs,
  );
  return new Set(current.map((take) => take.utteranceId));
}

/** Matches every placed line, in script order, with its takes. */
export function describeLines({
  lines,
  jobs,
  takes,
  voiceAssets,
  settings,
}: LineTakesSource): LineTakes[] {
  const jobsByLine = new Map(jobs.map((job) => [job.lineId, job]));
  const takesByLine = groupByLine(takes);
  return placedLines(lines).map((line) => {
    const plain = jobsByLine.get(line.id);
    let job: StoryboardJob | null = null;
    if (plain) {
      const inputs = lineInputs(plain.segment, voiceAssets, settings);
      job = { ...plain, segment: { ...plain.segment, line_id: line.id, seed: line.seed, inputs } };
    }
    const ownTakes = takesByLine.get(line.id) ?? [];
    const currentIds = currentTakeIds(ownTakes, job?.segment);
    return {
      lineId: line.id,
      job,
      takes: ownTakes,
      currentIds,
      chosen: chooseTake(ownTakes, currentIds, line.keptTakeId),
      state: takeState(ownTakes, currentIds),
    };
  });
}

function isSpeakable(job: StoryboardJob | null): job is StoryboardJob {
  return job !== null;
}

/** Jobs for the lines whose audio is missing or out of date. */
export function pendingJobs(described: readonly LineTakes[]): StoryboardJob[] {
  return described
    .filter((entry) => entry.state !== "ready")
    .map((entry) => entry.job)
    .filter(isSpeakable);
}

/** Fresh readings of the given lines, each with a seed of its own. */
export function retakeJobs(described: readonly LineTakes[], readings: number): StoryboardJob[] {
  return described
    .map((entry) => entry.job)
    .filter(isSpeakable)
    .flatMap((job) =>
      Array.from({ length: readings }, (_, index) => ({
        ...job,
        jobId: `${job.lineId}~${index + 1}`,
        label: retakeLabel(job.label, index + 1, readings),
        segment: { ...job.segment, seed: newSeed() },
      })),
    );
}

export function generateLabel(pending: readonly StoryboardJob[]): string {
  if (pending.length === 1) {
    return "Generate 1 line";
  }
  return `Generate ${pending.length} lines`;
}

/** Why the storyboard has nothing to generate; undefined when it has. */
export function idleReason(described: readonly LineTakes[], isKnown: boolean): string | undefined {
  if (described.length === 0) {
    return "Cast a line to generate";
  }
  if (!isKnown) {
    return "Checking finished lines";
  }
  if (described.every((entry) => entry.state === "ready")) {
    return "Every line is up to date";
  }
  return undefined;
}

function retakeLabel(label: string, reading: number, readings: number): string {
  if (readings === 1) {
    return label;
  }
  return `${label} · ${reading}/${readings}`;
}
