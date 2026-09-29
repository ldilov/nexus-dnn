export type Sampler = "euler" | "euler_ancestral";
export type UpscaleTarget = "1080p" | "1440p" | "2160p";
export type SeamMode = "cut" | "rife_bridge";
export type JoinMode = "extend" | "handoff";
export type ContextTiling = "temporal" | "width";
export type OutputFps = 48 | 60;
export type FrameAspect = "16:9" | "9:16" | "1:1" | "4:3" | "3:4" | "21:9";
export type AspectChoice = "auto" | FrameAspect;
export type FrameTier = "standard" | "draft";
export type SeedMode = "keep" | "new";

export interface FrameDims {
  width: number;
  height: number;
}

export interface ResolvedFrame extends FrameDims {
  aspect: FrameAspect;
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
  tier: FrameTier;
  seed: number;
  seedMode: SeedMode;
  overrides: SegmentOverride[];
  rife: boolean;
  outputFps: OutputFps;
  upscale: boolean;
  upscaleTarget: UpscaleTarget;
  seamMode: SeamMode;
  joinMode: JoinMode;
  extendContextFrames: number;
  extendContextTiling: ContextTiling;
  colorLock: boolean;
  presetId: string;
  knobs: Ltx25Knobs;
}

export interface OutputSpec {
  width: number;
  height: number;
  fps: number;
  label: string;
}

export interface SegmentPlan {
  segmentCount: number;
  totalFrames: number;
  actualSeconds: number;
}
