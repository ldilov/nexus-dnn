import { DEFAULT_CUSTOM_RATIO } from "./frame";
import { DEFAULT_ATTENTION_BACKEND, DEFAULT_CONTEXT_FRAMES, DEFAULT_CONTEXT_TILING, DEFAULT_JOIN_MODE, DEFAULT_REFINE_MODE } from "./join";
import type { Ltx25Knobs, StudioState } from "./types";

export const PROFILE_D_ID = "ltx25-i2v-official";

export const PROFILE_D_KNOBS: Ltx25Knobs = {
  keyframeStrength: 1.0,
  referenceStrength: 0,
  stillSpanFrames: 0,
  sampler: "euler_ancestral",
  stage2Sampler: "euler",
  eta: 1,
  sNoise: 1,
  keepResidentBlocks: 32,
  keepResidentBlocksStage2: -1,
};

export const DEFAULT_STUDIO_STATE: StudioState = {
  imageArtifactId: null,
  prompt: "",
  negativePrompt: "",
  durationSeconds: 10,
  aspect: "auto",
  customRatio: DEFAULT_CUSTOM_RATIO,
  tier: "standard",
  seed: 42,
  seedMode: "keep",
  overrides: [],
  rife: true,
  outputFps: 48,
  upscale: false,
  upscaleTarget: "1080p",
  deliveredExact: false,
  exactWidth: 1920,
  exactHeight: 1080,
  fitMode: "trim",
  seamMode: "cut",
  joinMode: DEFAULT_JOIN_MODE,
  extendContextFrames: DEFAULT_CONTEXT_FRAMES,
  extendContextTiling: DEFAULT_CONTEXT_TILING,
  attentionBackend: DEFAULT_ATTENTION_BACKEND,
  generateAudio: false,
  classicLook: false,
  refineMode: DEFAULT_REFINE_MODE,
  colorLock: false,
  presetId: PROFILE_D_ID,
  knobs: PROFILE_D_KNOBS,
};
