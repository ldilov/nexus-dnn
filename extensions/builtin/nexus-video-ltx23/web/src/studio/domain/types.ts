export type Sampler = "euler" | "euler_ancestral";
export type UpscaleTarget = "1080p" | "1440p" | "2160p";
export type DeliveredClass = "1080p" | "1440p";
export type FitMode = "trim" | "pad";
export type SeamMode = "cut" | "rife_bridge";
export type JoinMode = "extend" | "handoff";
export type ContextTiling = "temporal" | "width";
export type RefineMode = "standard" | "dfr";
export type AttentionBackend = "native" | "sage" | "sage_refine" | "sol_refine";
export type OutputFps = 48 | 60;
export type FrameAspect = "16:9" | "9:16" | "1:1" | "4:3" | "3:4" | "21:9";
export type AspectChoice = "auto" | "custom" | FrameAspect;
export type FrameTier = "standard" | "draft";
export type SeedMode = "keep" | "new";

export interface FrameDims {
  width: number;
  height: number;
}

export interface AspectRatio {
  w: number;
  h: number;
}

export interface ResolvedFrame extends FrameDims {
  aspect: FrameAspect | "custom";
  tier: FrameTier;
  auto: boolean;
}

export interface Ltx25Knobs {
  keyframeStrength: number;
  referenceStrength: number;
  stillSpanFrames: number;
  sampler: Sampler;
  stage2Sampler: Sampler;
  eta: number;
  sNoise: number;
  keepResidentBlocks: number;
  keepResidentBlocksStage2: number;
}

export interface SegmentOverride {
  index: number;
  action: string;
}

export interface StudioState {
  imageArtifactId: string | null;
  prompt: string;
  negativePrompt: string;
  durationSeconds: number;
  aspect: AspectChoice;
  customRatio: AspectRatio;
  tier: FrameTier;
  seed: number;
  seedMode: SeedMode;
  overrides: SegmentOverride[];
  rife: boolean;
  outputFps: OutputFps;
  /** True when a delivered size other than Native is chosen (class or Exact). */
  upscale: boolean;
  upscaleTarget: DeliveredClass;
  deliveredExact: boolean;
  exactWidth: number;
  exactHeight: number;
  fitMode: FitMode;
  seamMode: SeamMode;
  joinMode: JoinMode;
  extendContextFrames: number;
  extendContextTiling: ContextTiling;
  attentionBackend: AttentionBackend;
  generateAudio: boolean;
  classicLook: boolean;
  refineMode: RefineMode;
  colorLock: boolean;
  presetId: string;
  knobs: Ltx25Knobs;
}

export interface OutputSpec {
  width: number;
  height: number;
  fps: number;
  label: string;
  render: FrameDims;
  upscaled: boolean;
  fit: FitMismatch | null;
}

export interface FitMismatch {
  axis: "sides" | "top-bottom";
  fraction: number;
}

export interface SegmentPlan {
  segmentCount: number;
  totalFrames: number;
  actualSeconds: number;
}
