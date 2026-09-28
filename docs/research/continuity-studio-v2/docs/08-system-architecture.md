# System Architecture — CORRECTED (build on nexus-dnn)

Replaces spec `docs/08-system-architecture.md`.

## The finding

`D:\Workspace\repos\nexus-dnn` is already a host-authoritative local AI platform, and the spec's proposed architecture is **mostly a rebuild of it**:

| Spec proposes | `nexus-dnn` already has |
|---|---|
| Tauri desktop shell | `crates/nexus-desktop-shell`, `apps/web/src-tauri` |
| React frontend | `apps/web` (pnpm), extension custom-element UI surfaces |
| Local API + orchestrator | `crates/nexus-api`, host HTTP API under `/api/v1/...` |
| SSE / WebSocket events | `crates/nexus-events`, `docs/backend-events.md`, event fanout |
| SQLite job state | `db/nexus.db`, 75 tables incl. `runs`, `node_executions`, `artifacts`, `lineage_edges`, `deployments` |
| Durable job queue | `crates/nexus-scheduler`, `crates/nexus-run` |
| Content-addressed asset store | `crates/nexus-artifact` (blob store + manifest + lineage) |
| Resumable / idempotent jobs | `external_segments` render mode; artifact existence as the done-marker |
| Pinned model downloads | `crates/nexus-huggingface`, `nexus-models-store`, `download_jobs` |
| Model adapter / capability negotiation | extension registry, `operators`, `runtime_family`, **backend-runtime leases** |
| DB migrations | `extension_storage_migrations` |
| Reproducible manifests | `crates/nexus-provenance`, `deployments`, `deployment_snapshots` |
| Scene planner + long video UI | `nexus.video.ltx23` recipe `image_to_long_video` (image, prompt, duration, runtime profile) |
| Continuity primitives | `ltx2_conditioning`, `ltx2_multiscene`, `seam.py` |

Its `specs/046-ltx23-video-generation/followups.md` still lists, open: **F4** LTX audio-track generation, **F5** IC-LoRA / Phase-B continuity, **F2** native looping sampler. **Those three are Continuity Studio.**

Its own architecture doc states the host/extension boundary: "The host owns lifecycle, routing, storage, installs, runtime leases, and cross-extension policy" and AC6 enforces that **no host code contains LTX-specific logic** (`audit-boundary.sh` in CI). That maps onto the spec's `AGENTS.md:16` ("no UI component may import model-runtime code") — the spec reinvented a rule the host already enforces mechanically.

## Recommendation

Write **spec 047: LTX-2.5 + Ingredients continuity extension**, not a greenfield app. The work becomes:

1. A new/upgraded backend runtime profile in `nexus-video-ltx23` (or a sibling extension) that drives `ltx_pipelines.ic_lora` on LTX-2.5 with the Ingredients IC-LoRA at the correct bucket.
2. A **resident worker** that keeps weights, prompt embeddings and latents warm (the existing worker is already a long-lived JSON-RPC process — reuse it; `ltx2_conditioning` already builds continuation and reference-latent conditions).
3. Continuity: extend `ltx2_multiscene` patterns to Ingredients anchors + latent-prefix continuation + seam retake.
4. Identity evaluation (ArcFace rank) as a worker step feeding a review UI.
5. An LLM planner turning a prompt into scene windows (the host already has a local-LLM extension and RAG/embed operators — use them; keeps NFR-030/031 local-first intact).

## Keep vs drop from the spec's own architecture

| Spec item | Verdict | Reason |
|---|---|---|
| Tauri shell | **keep (reuse)** | already exists |
| FastAPI/Litestar orchestrator | **keep, thin** | the host API is the orchestrator; a worker-internal API is enough |
| Separate Python inference worker | **keep — critical** | CUDA isolation *and* warm weights |
| SQLite durable queue with priorities | **keep (reuse)** | host scheduler |
| SSE/WebSocket | **keep (reuse)** | host events |
| Content-addressed store | **keep (reuse)** | host artifact store |
| Per-take manifest | **keep** | cheap, essential |
| 7 bounded contexts / 15-module tree | **keep loosely** | matches extension layout; don't over-split |
| 4 adapter Protocol interfaces | **trim to 1–2** | only the model adapter and maybe the evaluator protect anything |
| Automatic cast/world *detection* | **defer** | description-driven is enough initially |
| Custom quality ML stack | **trim hard** | see `docs/10` |
| Calibrated thresholds | **cut** | no labelled negatives will exist; rank instead |
| Automatic OOM ladder | **cut** | one measured profile; OOM is a bug |
| Wan2.2/WanGP adapter | **defer** | doubles the model risk surface |
| 4-minute target | **defer** | 4–10 h per video; 2–3 min is the honest first goal |

## Component responsibilities (unchanged where the spec was right)

- **UI**: project creation, prompt, cast review, storyboard, progress, corrections, export. Never imports inference code.
- **Orchestrator**: domain commands, persistence, dependency graph, profile selection, retries, event publication, render coordination.
- **Worker**: owns CUDA; adapter loading, offload, preprocessing, generation, cleanup, progress. **A worker crash must not crash the shell.**
- **Asset store**: content-addressed; DB rows reference artifact IDs, not paths.

## Job/queue semantics

The spec's state machine (`pending → preparing → running → validating → completed`, with `failed`/`retrying`) is fine. Two corrections:

- Because models cannot stay warm across processes on the upstream classes, the queue must feed a **long-lived worker**, not spawn a process per shot.
- "Resume after restart" is genuinely achievable: `external_segments` already renders resumable segments, and a finished artifact file is its own done-marker. Verify idempotency by artifact existence rather than trusting the queue row alone.

## Observability (keep, add two)

Keep the spec's list (per-phase duration, peak VRAM/RAM, load time, s/frame, retry reason, quality components, boundary repair method, encode duration). Add:

- **seconds-per-step time series**, because Windows sysmem fallback turns an OOM into silent spilling and a step-time cliff;
- **weight-load time per generation**, because it is ~50% of per-shot wall-clock and the thing that motivates a resident worker.

## Failure isolation (keep — the spec was right)

FFmpeg via argument arrays, never shell strings. Per-generation workspace dir. Atomic artifact promotion after validation. Process timeouts and cancellation. Attach the last worker log to failed jobs.

## Missing from the spec, and required

1. **A named planner LLM** and its VRAM/scheduling (use the local-LLM extension).
2. **A plan for the image-model dependency** for anchors/turnaround views (`docs/04`), including its VRAM on the single GPU lane.
3. **Evaluator runtime placement** — face embedding on CPU/ONNX so it never competes for VRAM.
4. **A resident-worker design** (§ above) — absent from the spec, and load-bearing for wall-clock.
5. **Gated-weight auth** (`hf auth login`) in setup, with resumable downloads.