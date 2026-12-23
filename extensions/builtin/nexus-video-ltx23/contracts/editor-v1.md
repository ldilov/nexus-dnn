# Editor v1 integration contract

## Additive audio support (2026-10-16)

Schema v1 accepts optional `Document.audio_clips` (default `[]`), `Clip.muted` (default `false`) and `Asset.kind` (`video` or `audio`, default `video`). Existing JSON documents and recovery drafts retain their original behavior. Audio assets have zero width/height and FPS 1/1; their media route returns an AAC/M4A browser proxy (`audio/mp4`). The same scoped chunk upload accepts MP3, WAV, M4A, FLAC and Ogg as well as existing video formats. An audio-only asset cannot be used as a video clip.

```typescript
type AudioClip = { id:string; asset_id:string; start_frame:number;
  source_start:Rational; frame_count:number; muted:boolean };
```

Sound clips play at normal speed. Timeline start/count are integer project frames; source time is `source_start + local_frame / fps`. Sound clips use half-open intervals, unique IDs across video/audio and validated source bounds. Up to 32 sound clips may overlap. End positions remain within 60 minutes. Video owns project duration: sounds do not extend it, remain fixed when videos reorder, and are intersected/rebased for preview/export. Reordering or deleting video preserves the sound edits; sounds outside the current video are retained for further editing. Original-video mute and each sound mute affect both playback and export. Snapshots and asset-retention checks include sound references. No SQL schema migration is required.

## Narration and document captions (2026-12-24)

Schema v1 accepts optional `Document.captions: Cue[]` (default `[]`) and `Document.captions_hidden: boolean` (default `false`). These cues use timeline seconds, not source seconds, and stay in place when clips or sounds move. They must be ordered, must not overlap each other, end within 60 minutes and count toward the 10,000-cue limit. They may overlap clip captions: preview, burned video, SRT and VTT show both, ordered by start time. Export crops them at the video end; saved projects keep them. Hidden cues are kept but never rendered.

Completing an upload named `*.zip` runs the ordinary ingest job on a [narration bundle](narration-bundle-v1.md). It produces one audio asset with optional `Asset.narration = { cues: {start:Rational;end:Rational;text:string}[]; passage_count:number; skipped_count:number }`. No SQL schema migration is required.

Frozen 2026-10-15. Root owns contract changes and shared entrypoint wiring. Backend owns `rust/src/editor/` except `captions.rs`; UI owns `web/src/editor/`; ASR owns `rust/src/editor/captions.rs`, `caption-worker/`, and `backends/editor-captions/`. No inference-worker edits. All JSON fields use snake_case. Extension prefix is `/api/v1/extensions/nexus.video.ltx23/editor`.

## Time and project

`Rational = { n: string, d: string }`, reduced decimal integers, at most 20 characters per component, d positive; timestamps represent seconds. Source stream time-base metadata remains on assets. Checked rational arithmetic is canonical; UI uses BigInt. Project frames are nonnegative integers. Source timestamps are relative to the normalized presentation start; ingest records offsets. All intervals are half-open.

```typescript
type Property = 'x'|'y'|'zoom'|'exposure'|'contrast'|'saturation'|'opacity';
type Key = { id:string; time:Rational; value:number; interpolation:'hold'|'linear'|'ease' };
type Cue = { id:string; start:Rational; end:Rational; text:string };
type Clip = { id:string; asset_id:string; source_start:Rational; frame_count:number;
  speed:Rational; fit:'fit'|'fill'; curves:Partial<Record<Property,Key[]>>; captions:Cue[] };
type CaptionStyle = { size:number; color:string; outline:boolean; background:boolean;
  position:'bottom'|'center'|'top' };
type Document = { schema_version:1; canvas:{width:number;height:number;fps:Rational};
  clips:Clip[]; caption_style:CaptionStyle };
type Project = { id:string; title:string; deployment_id:string|null; revision:number;
  document:Document; created_at:string; updated_at:string };
```

Default document: 1280x720, fps 24/1; no clips; caption style size 42, color #ffffff, outline true, background false, position bottom. Defaults x/y=.5, zoom/contrast/saturation/opacity=1, exposure=0. Curves store source time, not clip-local time. Retain keys outside a trimmed window to preserve eased subcurves. New clip frame count is floor(duration * fps / speed). Split into k and N-k using the original exact mapping; never recompute child counts independently. Global timeline starts are prefix sums. Speed constrained 1/4..4; fps positive <=60; canvas even dimensions, <=8,294,400 pixels. Limit 1000 clips, 10000 keys, 10000 cues, 60-minute output. Source bounds checked using registered asset metadata on save/export.

## Assets

```typescript
type Asset = { id:string; name:string; deployment_id:string|null; sha256:string;
  status:'processing'|'ready'|'failed'; duration:Rational; width:number; height:number;
  fps:Rational; has_audio:boolean; audio_stream_index:number|null;
  origin_run_id:string|null; error:string|null; media_url:string };
```

GET /assets returns Asset[]. Metadata/proxy readiness checked before enabling timeline insertion. GET /assets/{id} returns Asset. GET /assets/{id}/media implements ranges and selects a browser-playable proxy when necessary. From-render: POST /assets/from-render body `{run_id,deployment_id}` returns Asset or asynchronous processing asset. Verify completed owned run and copy source independently of generation retention.

Every resource request carries `?deployment_id=<id>` when mounted; omission is null scope. Bodies with deployment_id must match the query. Resource ownership must match; legacy unassigned render import follows existing generation policy. Never accept filesystem paths/URLs from browser. Error body `{error:{code:string,message:string}}`, status 400/404/409/413/422/503 as appropriate.

## Uploads

POST /uploads body `{name,byte_length,deployment_id}` returns `{id,chunk_bytes:4194304,byte_length,status,received:number[]}`. PUT /uploads/{id}/chunks/{index} raw bytes with optional `X-Chunk-SHA256` returns same upload summary. GET /uploads/{id} returns summary. POST /uploads/{id}/complete returns `{id:<upload>,job_id,asset_id:string|null}`; repeats return the same active/completed finalization; a failed/cancelled finalization may retry using the retained verified chunks and a new job. DELETE aborts only accepting/failed uploads. States accepting/finalizing/completed/failed/aborted. Source limit2GiB;4 unfinished;8GiB staged;24h expiry. Stream chunks/assembly, exclusive finalization and shared job budget.

## Projects and jobs

GET /projects returns Project[] (summaries may retain document for v1). POST /projects body `{title,deployment_id,document,create_key?}` returns Project revision1; repeating a `create_key` returns the project it created first. GET /projects/{id} returns Project. PUT body `{expected_revision,title,document}` returns updated Project; conflict409 never overwrites.

```typescript
type JobOutput = { id:string; name:string; mime:string; url:string };
type TranscriptSegment = {start:Rational;end:Rational;text:string;
  words:{start:Rational;end:Rational;text:string;probability:number}[]};
type Transcript = {target:{asset_id:string;asset_sha256:string;clip_id:string;
  project_revision:number;source_start:Rational;source_end:Rational};
  language:string;model:string;segments:TranscriptSegment[]};
type Job = {id:string;project_id:string|null;revision:number|null;
  kind:'ingest'|'export'|'preview'|'transcribe';
  status:'queued'|'running'|'cancelling'|'completed'|'failed'|'cancelled';
  phase:string;progress:number;error:string|null;outputs:JobOutput[];
  transcript:Transcript|null};
```

POST /projects/{id}/jobs body `{revision,kind:'export'|'preview'|'transcribe',idempotency_key,clip_id?:string,language?:string,burn_captions?:boolean,preview_start_frame?:number,preview_frame_count?:number}` returns Job202. Snapshot revision/assets/captions; no implicit applying transcript to draft. GET /jobs returns recent Job[]; GET /jobs/{id}, POST /jobs/{id}/cancel return Job. GET /jobs/{id}/outputs/{output_id} streams/downloads immutable output. One heavy job, queue8, max4 threads. Restart reconciles running/cancelling to failed/interrupted. Same idempotency key and request returns same job; changed body conflicts.

Transcription output source timestamps add extraction source offset. UI applies after reviewing original clip id/asset hash/source range/revision; conflicting newer cues or split/deleted/replaced clips require explicit destination/replace choices.

## Capabilities and ASR service seam

GET /capabilities returns `{media:{ready:boolean,missing:string[]},captions:CaptionStatus,limits:{chunk_bytes,max_source_bytes}}`. POST /captions/install starts explicit independent installation; GET /captions/install returns CaptionStatus. `CaptionStatus = {state:'not_installed'|'installing'|'ready'|'failed',error:string|null,model:string}`.

Rust ASR implementation module exports:

```rust
#[derive(Clone)]
pub struct CaptionService; // Actual fields private.
impl CaptionService {
  pub fn new(extension_dir:PathBuf, editor_root:PathBuf) -> Self;
  pub async fn status(&self) -> CaptionStatus;
  pub async fn start_install(&self) -> CaptionStatus;
  pub async fn transcribe(&self, wav:&Path, language:Option<&str>,
    cancel:tokio_util::sync::CancellationToken) -> Result<RawTranscript,String>;
}
// CaptionStatus derives Serialize, Clone. Raw ASR times are WAV-relative seconds.
pub struct RawTranscript {pub language:String,pub model:String,pub segments:Vec<RawSegment>}
pub struct RawSegment {pub start:f64,pub end:f64,pub text:String,pub words:Vec<RawWord>}
pub struct RawWord {pub start:f64,pub end:f64,pub text:String,pub probability:f64}
```

ASR agent owns all these concrete types. Independent venv/model paths; never install anything in worker/ or LTX's runtime. Only user-triggered install downloads pinned artifacts. No real-model inference during development without explicit permission. Worker supports start/status/cancel promptly, no blocking30s full transcription RPC.

## Router seam owned by root

Backend exposes `pub fn router(service:EditorService)->axum::Router`, `pub fn http_routes()->Vec<String>`, and `EditorService::new(pool:SqlitePool, root:PathBuf, runs_dir:PathBuf, captions:CaptionService)->Self`. Backend owns editor/migrations.sql and applies it idempotently via `service.initialize().await`. Root declares editor module, builds CaptionService using extension dir + data_root/editor, constructs/initializes service, merges routers, appends declared routes. No ApiState field additions needed. Backend may use submodules types/storage/ingest/jobs/export to keep ownership explicit. Root adds tokio-util rt feature if needed. UI API owns encoding deployment query on every request and uses these same response envelopes (plain typed data, not an extra data wrapper).
