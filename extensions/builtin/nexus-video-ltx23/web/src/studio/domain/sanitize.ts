import { validateDelivered } from "./delivered";
import { FRAME_ASPECTS, FRAME_TIERS, validateRatio } from "./frame";
import { ATTENTION_BACKENDS, CONTEXT_TILINGS, JOIN_MODES, REFINE_MODES, snapContextFrames } from "./join";
import { MAX_DURATION_S, MIN_DURATION_S } from "./length";
import { DEFAULT_STUDIO_STATE } from "./profile_d";
import { MAX_SEED, SEED_MODES } from "./seed";
import type { AspectRatio, Ltx25Knobs, SegmentOverride, StudioState } from "./types";

type Rec = Record<string, unknown>;

const SAMPLERS = ["euler", "euler_ancestral"];
const DELIVERED_CLASS_VALUES = ["1080p", "1440p"];
const FIT_MODES = ["trim", "pad"];
const LEGACY_UHD_TARGET = "2160p";
const SEAM_MODES = ["cut", "rife_bridge"];
const OUTPUT_FPS = [48, 60];
const ASPECT_CHOICES = ["auto", ...FRAME_ASPECTS, "custom"];

function inRange(v: unknown, lo: number, hi: number, integer = false): v is number {
  return typeof v === "number" && Number.isFinite(v) && v >= lo && v <= hi && (!integer || Number.isInteger(v));
}

function oneOf<T>(v: unknown, allowed: readonly unknown[], fallback: T): T {
  return allowed.includes(v) ? (v as T) : fallback;
}

function num(v: unknown, lo: number, hi: number, fallback: number, integer = false): number {
  return inRange(v, lo, hi, integer) ? v : fallback;
}

function sanitizeRatio(v: unknown, fallback: AspectRatio): AspectRatio {
  const r = typeof v === "object" && v !== null ? (v as Rec) : {};
  const ok = typeof r.w === "number" && typeof r.h === "number" && validateRatio(r.w, r.h) === null;
  return ok ? { w: r.w as number, h: r.h as number } : fallback;
}

function sanitizeDeliveredClass(v: unknown, fallback: StudioState["upscaleTarget"]): StudioState["upscaleTarget"] {
  return v === LEGACY_UHD_TARGET ? "1440p" : oneOf(v, DELIVERED_CLASS_VALUES, fallback);
}

export function sanitizeOverrides(v: unknown): SegmentOverride[] {
  if (!Array.isArray(v)) return [];
  return v.flatMap((o): SegmentOverride[] => {
    const r = o as Rec | null;
    const ok =
      typeof r === "object" && r !== null && inRange(r.index, 0, Number.MAX_SAFE_INTEGER, true) && typeof r.action === "string";
    return ok ? [{ index: r.index as number, action: r.action as string }] : [];
  });
}

export function sanitizeKnobs(raw: Rec): Ltx25Knobs {
  const d = DEFAULT_STUDIO_STATE.knobs;
  return {
    keyframeStrength: num(raw.keyframeStrength, 0, 1, d.keyframeStrength),
    referenceStrength: num(raw.referenceStrength, 0, 1, d.referenceStrength),
    stillSpanFrames: num(raw.stillSpanFrames, 0, 16, d.stillSpanFrames, true),
    sampler: oneOf(raw.sampler, SAMPLERS, d.sampler),
    stage2Sampler: oneOf(raw.stage2Sampler, SAMPLERS, d.stage2Sampler),
    eta: num(raw.eta, 0, 2, d.eta),
    sNoise: num(raw.sNoise, 0, 2, d.sNoise),
    keepResidentBlocks: num(raw.keepResidentBlocks, -1, 48, d.keepResidentBlocks, true),
    keepResidentBlocksStage2: num(raw.keepResidentBlocksStage2, -1, 48, d.keepResidentBlocksStage2, true),
  };
}

export function sanitizeState(raw: Rec): StudioState {
  const d = DEFAULT_STUDIO_STATE;
  const str = (v: unknown, f: string) => (typeof v === "string" ? v : f);
  const bool = (v: unknown, f: boolean) => (typeof v === "boolean" ? v : f);
  const exactOk = typeof raw.exactWidth === "number" && typeof raw.exactHeight === "number" && validateDelivered(raw.exactWidth, raw.exactHeight) === null;
  const knobs = typeof raw.knobs === "object" && raw.knobs !== null ? (raw.knobs as Rec) : {};
  return {
    imageArtifactId: typeof raw.imageArtifactId === "string" ? raw.imageArtifactId : null,
    prompt: str(raw.prompt, d.prompt),
    negativePrompt: str(raw.negativePrompt, d.negativePrompt),
    durationSeconds: num(raw.durationSeconds, MIN_DURATION_S, MAX_DURATION_S, d.durationSeconds),
    aspect: oneOf(raw.aspect, ASPECT_CHOICES, d.aspect),
    customRatio: sanitizeRatio(raw.customRatio, d.customRatio),
    tier: oneOf(raw.tier, FRAME_TIERS, d.tier),
    seed: num(raw.seed, 0, MAX_SEED, d.seed, true),
    seedMode: oneOf(raw.seedMode, SEED_MODES, d.seedMode),
    overrides: sanitizeOverrides(raw.overrides),
    rife: bool(raw.rife, d.rife),
    outputFps: oneOf(raw.outputFps, OUTPUT_FPS, d.outputFps),
    upscale: bool(raw.upscale, d.upscale),
    upscaleTarget: sanitizeDeliveredClass(raw.upscaleTarget, d.upscaleTarget),
    deliveredExact: exactOk && bool(raw.deliveredExact, d.deliveredExact),
    exactWidth: exactOk ? (raw.exactWidth as number) : d.exactWidth,
    exactHeight: exactOk ? (raw.exactHeight as number) : d.exactHeight,
    fitMode: oneOf(raw.fitMode, FIT_MODES, d.fitMode),
    seamMode: oneOf(raw.seamMode, SEAM_MODES, d.seamMode),
    joinMode: oneOf(raw.joinMode, JOIN_MODES, d.joinMode),
    extendContextFrames: snapContextFrames(raw.extendContextFrames, d.extendContextFrames),
    extendContextTiling: oneOf(raw.extendContextTiling, CONTEXT_TILINGS, d.extendContextTiling),
    attentionBackend: oneOf(raw.attentionBackend, ATTENTION_BACKENDS, d.attentionBackend),
    generateAudio: bool(raw.generateAudio, d.generateAudio),
    classicLook: bool(raw.classicLook, d.classicLook),
    refineMode: oneOf(raw.refineMode, REFINE_MODES, d.refineMode),
    colorLock: bool(raw.colorLock, d.colorLock),
    presetId: str(raw.presetId, d.presetId),
    knobs: sanitizeKnobs(knobs),
  };
}

function clamp(v: unknown, lo: number, hi: number, fallback: number, integer = false): number {
  if (typeof v !== "number" || !Number.isFinite(v)) return fallback;
  const c = Math.min(hi, Math.max(lo, v));
  return integer ? Math.round(c) : c;
}

export function clampKnobs(raw: Rec): Ltx25Knobs {
  const d = sanitizeKnobs(raw);
  return {
    ...d,
    keyframeStrength: clamp(raw.keyframeStrength, 0, 1, d.keyframeStrength),
    referenceStrength: clamp(raw.referenceStrength, 0, 1, d.referenceStrength),
    stillSpanFrames: clamp(raw.stillSpanFrames, 0, 16, d.stillSpanFrames, true),
    eta: clamp(raw.eta, 0, 2, d.eta),
    sNoise: clamp(raw.sNoise, 0, 2, d.sNoise),
    keepResidentBlocks: clamp(raw.keepResidentBlocks, -1, 48, d.keepResidentBlocks, true),
    keepResidentBlocksStage2: clamp(raw.keepResidentBlocksStage2, -1, 48, d.keepResidentBlocksStage2, true),
  };
}
