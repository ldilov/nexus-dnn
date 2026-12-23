export const API_BASE = "/api/v1/extensions/nexus.video.ltx23";

export type RuntimeProfilePreference =
  | "auto"
  | "rtx50-ltx25-nvfp4"
  | "rtx50-nvfp4"
  | "rtx50-fp8"
  | "rtx40-fp8";

export type QualityPreset =
  | "draft"
  | "balanced_16gb"
  | "quality_16gb"
  | "high";

/**
 * Diffusers pipeline offload strategy.
 *
 * - `auto`: use the per-profile default chosen by the host runner. NVFP4
 *   defaults to `none`, every other profile defaults to `sequential`.
 * - `none`: pipe.to("cuda"). Fastest; requires 16 GB+ VRAM. Worker
 *   rejects this mode on smaller cards before the load completes.
 * - `model`: enable_model_cpu_offload. Mid-grained, mid-speed.
 * - `sequential`: enable_sequential_cpu_offload. Slowest, lowest VRAM
 *   working set.
 */
export type OffloadMode = "auto" | "none" | "model" | "sequential";

/**
 * Per-component device target. `"auto"` means "follow the resolved
 * offload mode's implied placement for this component". `"cuda"` and
 * `"cpu"` are explicit overrides that pull the worker off the
 * offload-hook path onto direct `.to(device)` placement.
 */
export type DevicePreference = "auto" | "cuda" | "cpu";

export interface ComponentPlacement {
  transformer?: DevicePreference;
  vae?: DevicePreference;
  text_encoder?: DevicePreference;
}

/**
 * Diffusers scheduler / sampler. Only flow-matching schedulers are
 * supported — LTX-2.3 is a flow-matching distilled model and the
 * standard DDIM / DPM++ / UniPC schedulers break on its velocity
 * parametrisation.
 */
export type SchedulerChoice = "flow_match_euler" | "flow_match_heun";

/**
 * On-the-fly weight quantisation applied to BOTH heavy components
 * (LTX-2.3 transformer + Gemma-3 text encoder) at pipeline-load time.
 * The shipped checkpoint is raw bf16 (~83 GB) — `"nf4"` shrinks it to
 * ~22 GB so it runs on a 16 GB GPU under sequential offload without
 * shared-VRAM spill. `"none"` keeps raw weights (80 GB+ card only).
 * Requires `bitsandbytes` in the worker venv.
 */
export type ModelQuant = "none" | "nf4" | "int8";

export interface AdvancedSettings {
  /** Classifier-Free Guidance scale ("temperature"). 1.0–7.0. Default 4.0. */
  guidance_scale?: number;
  /** Denoising steps. 4–30. Default 8 (distilled model). */
  num_inference_steps?: number;
  segment_seconds?: number;
  overlap_seconds?: number;
  output_fps?: number;
  /** Diffusers offload strategy. Omitted → backend defaults to "auto". */
  offload_mode?: OffloadMode;
  /** Per-component device override; each field defaults to "auto". */
  component_placement?: ComponentPlacement;
  /** Flow-matching scheduler. Defaults to flow_match_euler. */
  scheduler?: SchedulerChoice;
  /** Weight quantisation (transformer + text encoder). Omitted →
   * backend resolves the per-profile default (nvfp4 → nf4). */
  quantization?: ModelQuant;
  /** Hard GPU VRAM ceiling (GiB) for the device-map dispatch under
   * model/sequential offload. 4–128. Omitted → no cap (accelerate's
   * default heuristic; spills past the line by a small margin on
   * nvfp4). Set just below the card's physical VRAM to keep the
   * transformer out of shared GPU memory. */
  max_gpu_vram_gib?: number;
  /** Flow-matching trajectory decode point. 0.0–1.0. */
  decode_timestep?: number;
  /** Noise injected into image-conditioning latent. 0.0–0.3. */
  image_cond_noise_scale?: number;
  /** CFG-rescale (controls over-saturation at high guidance). 0.0–1.0. */
  guidance_rescale?: number;
  /** Scene-boundary interpolation method (LTX-Video 0.9.7 path).
   * Omitted → worker default (overlap_blend). */
  interpolation?: InterpolationMethod;
  /** Opt-in two-pass 720p spatial upscale. Omitted → single-pass. */
  upscale?: boolean;
  upscale_mode?: "two_pass" | "decoupled";
  model_id?: string;
  vae_tiling?: "default" | "aggressive" | "off";
  /** VAE-decode noise scale. 0.0–0.5. Default 0.025. */
  decode_noise_scale?: number;
  /** Scene-continuation condition strength. 0.0–1.0. Default 0.7. */
  condition_strength?: number;
  /** Trailing frames fed as the next scene's video condition.
   * 1–120. Default 24. */
  condition_tail_frames?: number;
  /** Seam: frames trimmed from the re-rendered overlap. 0–48.
   * Default 8. */
  seam_overlap_frames?: number;
  /** Seam: transition-bridge length. 0–24. Default 0
   * (overlap_blend) / 6 (model bridges). */
  seam_blend_frames?: number;
  /** Seam: Reinhard colour match across the boundary. Default true. */
  seam_color_match?: boolean;
  keyframe_strength?: number;
  reference_strength?: number;
  still_span_frames?: number;
  still_span_strength?: number;
  sampler?: "euler" | "euler_ancestral";
  stage2_sampler?: "euler" | "euler_ancestral";
  eta?: number;
  s_noise?: number;
  stage2_start_sigma?: number;
  keep_resident_blocks?: number;
  keep_resident_blocks_stage2?: number;
  upscale_engine?: "off" | "realesrgan";
  upscale_target?: "1080p" | "1440p" | "2160p";
  /** Delivered file size; omitted means Native (the render size). Even, 256..2560, short side up to 1440. */
  output_width?: number;
  output_height?: number;
  /** How the render fits the delivered shape: centre-crop or black bars. Default trim. */
  fit_mode?: "trim" | "pad";
  seam_mode?: "cut" | "rife_bridge";
  /** Segment join: extend continues the previous latent tail; handoff restarts from its last frame. Default extend. */
  join_mode?: "extend" | "handoff";
  /** Extend context frames: 9–97 with (C-1)%8==0. Default 73. */
  extend_context_frames?: number;
  /** Extend context VAE tiling: temporal is X1t (default), width is X1 (lower VRAM). */
  extend_context_tiling?: "temporal" | "width";
  /** Video self-attention backend; omitted means native. */
  attention_backend?: "native" | "sage" | "sage_refine" | "sol_refine";
  /** Opt-in refinement block compilation; unavailable compilers fall back to eager. */
  refine_compile?: boolean;
  color_lock?: boolean;
}

/** Scene-boundary interpolation methods (matches the Rust
 * `InterpolationMethod` serde snake_case wire values). */
export type InterpolationMethod =
  | "overlap_blend"
  | "film"
  | "rife2x"
  | "none";

export interface SceneSpec {
  /** What happens in this scene. Composed with character + style anchors. */
  prompt: string;
  /** Defaults to duration_seconds / scenes.length when omitted. */
  duration_seconds?: number;
  /** Per-scene seed override; otherwise derived from the master seed. */
  seed?: number;
}

export interface CreateRenderRequest {
  deployment_id?: string;
  prompt: string;
  negative_prompt?: string;
  /** Visual-style anchor appended to every scene. e.g. "moody noir,
   * deep teal shadows, neon highlights, 35mm film grain". */
  style_prompt?: string;
  /** Character anchor prepended to every scene. e.g. "a woman in a red
   * coat, short black hair, brown eyes". Strongest tool combined with
   * image conditioning for character preservation. */
  character_prompt?: string;
  /** Optional per-scene script. When empty, global `prompt` drives
   * every segment. */
  scenes?: SceneSpec[];
  duration_seconds: number;
  runtime_profile: RuntimeProfilePreference;
  quality_preset: QualityPreset;
  seed?: number;
  advanced?: AdvancedSettings;
  /** Server-issued id from `POST /input-images`. When set, the worker
   * conditions segment 0 on the uploaded image. Subsequent segments
   * still chain off the prior segment's last frame; the image only
   * anchors the very first frame's identity/style. */
  input_image_artifact_id?: string;
}

/** Wire response from `POST /input-images`. */
export interface UploadedInputImage {
  artifact_id: string;
  mime: "image/png" | "image/jpeg" | "image/webp";
  byte_length: number;
  sha256: string;
}

/** Client-side limits. Mirror the host's INPUT_IMAGE_BODY_LIMIT_BYTES +
 * ACCEPTED_INPUT_MIMES — keeping them in sync as constants so the UI
 * can fail before the network round-trip on obvious violations. */
export const INPUT_IMAGE_MAX_BYTES = 8 * 1024 * 1024;
export const INPUT_IMAGE_ACCEPTED_MIMES: readonly string[] = [
  "image/png",
  "image/jpeg",
  "image/webp",
];

export interface RenderPlanSegment {
  index: number;
  start_time_seconds: number;
  duration_seconds: number;
  frame_count: number;
  seed: number;
}

export interface RenderPlan {
  mode: string;
  width: number;
  height: number;
  base_fps: number;
  output_fps: number;
  requested_duration_seconds: number;
  planned_duration_seconds: number;
  segment_count: number;
  segments: RenderPlanSegment[];
  runtime_profile: string;
  gpu_memory_budget_mb: number;
  interpolation: string;
  vram_risk: "safe" | "moderate" | "risky" | "likely_to_fail" | "unsupported";
  warnings: Array<{ code: string; message: string }>;
}

export interface RuntimeProfileSummary {
  runtime_id: string;
  display_name: string;
  installed: boolean;
  healthy: boolean;
  experimental: boolean;
  status_message: string;
}

export interface ModelOption {
  basename: string;
  label: string;
  fits_16gb: boolean | null;
}

export const LTXV_GGUF_REPO = "wsbagnsv1/ltxv-13b-0.9.7-dev-GGUF";
export const FOUNDRY_HREF = "/models";

const LTXV_QUANTS: ReadonlyArray<ModelOption> = [
  {
    basename: "ltxv-13b-0.9.7-dev-Q5_K_S.gguf",
    label: "Default · balanced · fits 16 GB",
    fits_16gb: true,
  },
  {
    basename: "ltxv-13b-0.9.7-dev-Q4_K_M.gguf",
    label: "Light fallback · fits 16 GB",
    fits_16gb: true,
  },
  {
    basename: "ltxv-13b-0.9.7-dev-Q6_K.gguf",
    label: "High fidelity · unconditioned-only @16 GB",
    fits_16gb: false,
  },
  {
    basename: "ltxv-13b-0.9.7-dev-Q8_0.gguf",
    label: "Max quality · needs >16 GB",
    fits_16gb: false,
  },
];

interface HostModelInstall {
  install_id: string;
  family: string;
  source_url: string | null;
}

export interface RenderRunSegment {
  index: number;
  status: string;
  duration_seconds: number;
  started_at?: string | null;
  completed_at?: string | null;
  tail_frame_url?: string | null;
}

export interface RenderRun {
  id: string;
  project_id: string;
  status: string;
  runtime_profile?: string | null;
  progress_percent: number;
  segment_count: number;
  completed_segments: number;
  requested_duration_seconds: number;
  planned_duration_seconds?: number | null;
  width: number;
  height: number;
  base_fps: number;
  output_fps: number;
  final_artifact_id?: string | null;
  error_code?: string | null;
  error_message?: string | null;
  created_at: string;
  started_at?: string | null;
  completed_at?: string | null;
  segments: RenderRunSegment[];
  current_step?: number | null;
  total_steps?: number | null;
  post_fallbacks?: string[];
  /** GPU memory was short when the current attempt started. */
  gpu_memory_low?: boolean;
  /** Rung 7L observability: number of transparent VRAM-supervisor
   * restarts that have happened so far on this run. 0 for clean runs. */
  restart_count: number;
  /** Cap this run is running under (snapshot of
   * `NEXUS_VIDEO_LTX23_VRAM_MAX_RESTARTS` at insert time). */
  max_restart_count: number;
  /** Human-readable description of the most recent VRAM-supervisor
   * breach (e.g. `frag_ratio=0.42 exceeded max=0.30`). Null/undefined
   * for runs that never tripped the supervisor. UI renders this as
   * the restart badge's tooltip. */
  last_breach_reason?: string | null;
  /** Contract C8: the original request (plus the frame width/height); null for runs stored before C8. */
  request?: (CreateRenderRequest & { width?: number; height?: number }) | null;
}

/** Contract C8: one row of `GET /renders?limit=N&before=<next_before>`, newest first. */
export interface RenderRunSummary {
  id: string;
  status: string;
  runtime_profile: string | null;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
  cancelled_at: string | null;
  requested_duration_seconds: number;
  width: number;
  height: number;
  output_fps: number;
  segment_count: number;
  completed_segments: number;
  prompt_excerpt: string;
  input_image_artifact_id: string | null;
  final_artifact_id: string | null;
  error_code: string | null;
}

/** Contract C8: page of run summaries; pass `next_before` back as `before` for the next page. */
export interface RenderRunList {
  runs: RenderRunSummary[];
  next_before: string | null;
}

const KEEPALIVE_MAX_BYTES = 60_000;

/** Lets a small write finish when the page is refreshed or closed mid-request. */
function survivesUnload(body: string): boolean {
  return new TextEncoder().encode(body).length <= KEEPALIVE_MAX_BYTES;
}

function createRenderInit(body: string, idempotencyKey: string | undefined): RequestInit {
  const init: RequestInit = { method: "POST", body, keepalive: survivesUnload(body) };
  if (idempotencyKey === undefined) {
    return init;
  }
  return { ...init, headers: { "Idempotency-Key": idempotencyKey } };
}

async function jsonRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${body}`);
  }
  const text = await res.text();
  if (res.status === 204 || text.trim() === "") return undefined as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    return undefined as T;
  }
}

export const ltxApi = {
  health: () => jsonRequest<{ status: string; version: string }>("/health"),
  listProfiles: () => jsonRequest<RuntimeProfileSummary[]>("/runtime-profiles"),
  listModels: async (): Promise<ModelOption[]> => {
    const { installs } = await hostJson<{ installs: HostModelInstall[] }>(
      `/host-models?repo=${encodeURIComponent(LTXV_GGUF_REPO)}`,
    );
    return installs.length > 0 ? [...LTXV_QUANTS] : [];
  },
  plan: (req: CreateRenderRequest) =>
    jsonRequest<RenderPlan>("/recipe/plan", {
      method: "POST",
      body: JSON.stringify(req),
    }),
  createRender: (req: CreateRenderRequest, deploymentId?: string | null, idempotencyKey?: string) => {
    const owned = deploymentId == null ? req : { ...req, deployment_id: deploymentId };
    return jsonRequest<{ id: string; status: string; runtime_profile: string }>(
      "/renders",
      createRenderInit(JSON.stringify(owned), idempotencyKey),
    );
  },
  getRender: (runId: string, signal?: AbortSignal) =>
    jsonRequest<RenderRun>(`/renders/${encodeURIComponent(runId)}`, signal ? { signal } : undefined),
  listRenders: (limit: number, before?: string | null, deploymentId?: string | null) => {
    const query = new URLSearchParams({ limit: String(limit) });
    if (before) {
      query.set("before", before);
    }
    if (deploymentId) {
      query.set("deployment_id", deploymentId);
    }
    return jsonRequest<RenderRunList>(`/renders?${query}`);
  },
  cancel: (runId: string) =>
    jsonRequest<void>(`/renders/${runId}/cancel`, { method: "POST", keepalive: true }),
  retrySegment: (runId: string, segmentIndex: number) =>
    jsonRequest<void>(`/renders/${runId}/retry-segment`, {
      method: "POST",
      keepalive: true,
      body: JSON.stringify({ segment_index: segmentIndex }),
    }),
  uploadInputImage: async (file: File): Promise<UploadedInputImage> => {
    const fd = new FormData();
    fd.append("image", file, file.name);
    // Multipart upload — Content-Type is set by the browser including
    // the boundary, so we deliberately DON'T pass a `Content-Type`
    // header. Setting it manually breaks the boundary parameter and
    // multer fails with a generic "multipart" error.
    const res = await fetch(`${API_BASE}/input-images`, {
      method: "POST",
      body: fd,
    });
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`${res.status} ${res.statusText}: ${body}`);
    }
    return (await res.json()) as UploadedInputImage;
  },
};

export function artifactUrl(artifactId: string): string {
  return `${API_BASE}/artifacts/${artifactId}`;
}

/** Contract C8: the uploaded source image behind `input_image_artifact_id`. */
export function inputImageUrl(artifactId: string): string {
  return `${API_BASE}/input-images/${encodeURIComponent(artifactId)}`;
}

const HOST_BASE = "/api/v1";

async function hostJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${HOST_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${res.status}: ${body}`);
  }
  const wire = (await res.json()) as { data: T };
  return wire.data;
}

export interface ProfileInstallStatus {
  profile: string;
  installed: boolean;
  repo: string | null;
  dest: string | null;
  in_flight: boolean;
  last_error: string | null;
  phase: string | null;
  recent_progress: string[];
}

export const profileInstallApi = {
  status: (profileId: string) =>
    jsonRequest<ProfileInstallStatus>(`/profiles/${profileId}/install`),
  start: (profileId: string) =>
    jsonRequest<ProfileInstallStatus>(`/profiles/${profileId}/install`, {
      method: "POST",
    }),
};
