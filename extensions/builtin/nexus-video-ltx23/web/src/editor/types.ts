export type Rational = { n: string; d: string };
export type Property = "x" | "y" | "zoom" | "exposure" | "contrast" | "saturation" | "opacity";
export type Interpolation = "hold" | "linear" | "ease";
export type Key = { id: string; time: Rational; value: number; interpolation: Interpolation };
export type Cue = { id: string; start: Rational; end: Rational; text: string };
export type Clip = {
  id: string;
  asset_id: string;
  source_start: Rational;
  frame_count: number;
  speed: Rational;
  fit: "fit" | "fill";
  curves: Partial<Record<Property, Key[]>>;
  captions: Cue[];
  muted?: boolean;
};
export type AudioClip = {
  id: string;
  asset_id: string;
  start_frame: number;
  source_start: Rational;
  frame_count: number;
  muted: boolean;
};
export type CaptionStyle = {
  size: number;
  color: string;
  outline: boolean;
  background: boolean;
  position: "bottom" | "center" | "top";
};
export type EditorDocument = {
  schema_version: 1;
  canvas: { width: number; height: number; fps: Rational };
  clips: Clip[];
  audio_clips?: AudioClip[];
  captions?: Cue[];
  captions_hidden?: boolean;
  caption_style: CaptionStyle;
};
export type Project = {
  id: string;
  title: string;
  deployment_id: string | null;
  revision: number;
  document: EditorDocument;
  created_at: string;
  updated_at: string;
};
export type NarrationCue = { start: Rational; end: Rational; text: string };
export type Narration = { cues: NarrationCue[]; passage_count: number; skipped_count: number };
export type Asset = {
  id: string;
  name: string;
  kind?: "video" | "audio";
  deployment_id: string | null;
  sha256: string;
  status: "processing" | "ready" | "failed";
  duration: Rational;
  width: number;
  height: number;
  fps: Rational;
  has_audio: boolean;
  audio_stream_index: number | null;
  origin_run_id: string | null;
  error: string | null;
  media_url: string;
  narration?: Narration;
};
export type Transcript = {
  target: {
    asset_id: string;
    asset_sha256: string;
    clip_id: string;
    project_revision: number;
    source_start: Rational;
    source_end: Rational;
  };
  language: string;
  model: string;
  segments: {
    start: Rational;
    end: Rational;
    text: string;
    words: { start: Rational; end: Rational; text: string; probability: number }[];
  }[];
};
export type Job = {
  id: string;
  project_id: string | null;
  revision: number | null;
  kind: "ingest" | "export" | "preview" | "transcribe";
  status: "queued" | "running" | "cancelling" | "completed" | "failed" | "cancelled";
  phase: string;
  progress: number;
  error: string | null;
  outputs: { id: string; name: string; mime: string; url: string }[];
  transcript: Transcript | null;
};
export type CaptionStatus = {
  state: "not_installed" | "installing" | "ready" | "failed";
  error: string | null;
  model: string;
};
export type Capabilities = {
  media: { ready: boolean; missing: string[] };
  captions: CaptionStatus;
  limits: { chunk_bytes: number; max_source_bytes: number };
};
