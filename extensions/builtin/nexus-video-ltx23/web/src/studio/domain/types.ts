export type Sampler = "euler" | "euler_ancestral";
export type UpscaleTarget = "1080p" | "1440p" | "2160p";
export type SeamMode = "cut" | "rife_bridge";
export type OutputFps = 48 | 60;

export interface Ltx25Knobs {
  keyframeStrength: number;
  referenceStrength: number;
  stillSpanFrames: number;
  sampler: Sampler;
  stage2Sampler: Sampler;
  eta: number;
  sNoise: number;
  keepResidentBlocks: number;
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
  seed: number;
  overrides: SegmentOverride[];
  rife: boolean;
  outputFps: OutputFps;
  upscale: boolean;
  upscaleTarget: UpscaleTarget;
  seamMode: SeamMode;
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
