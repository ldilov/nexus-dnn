# LTX editing workspace implementation plan

> **For agentic workers:** Use subagent-driven-development with disjoint files; root serializes shared contract and integration changes.

**Goal:** Deliver the approved timeline, keyframed finishing, automatic/editable/imported captions in a separate Edit tab within LTX.
**Architecture:** Extension-owned editor projects and CPU media jobs; separate CPU transcription package/service. The existing inference worker, model weights, and generation environment remain untouched.
**Tech Stack:** Rust/Axum/SQLite/Tokio, React/vanilla-extract/BigInt, FFmpeg/ffprobe/libass, isolated faster-whisper CPU worker.

## Frozen contracts and ownership

Wire/time/service contract: `extensions/builtin/nexus-video-ltx23/contracts/editor-v1.md`. Root owns changes. Existing dirty source is preserved; all workers accommodate it. Contract -> independent backend/UI/ASR lanes -> serial integration/review/verification. Root owns manifest/register/lib/http_routes/App navigation/generated-clip callback wiring and lock/dist/checkpoint reconciliation.

## 1. Editor domain and UI lane

Files: new `web/src/editor/` plus `web/tests/unit/editor*.test.ts`; no existing App/ViewSwitch modifications by worker.

- [x] Write behavior tests for exact rational mapping, duration conservation, source-timed eased curves, caption trim/split/speed rules, 100-entry undo and subtitle round-trips.
- [x] Implement the contract types and pure reducer with BigInt rational helpers. Use `source_at(frame) = source_start + frame / fps * speed` without intermediate rounding; split retains k and N-k counts.
- [x] Build a dedicated EditorApp receiving `{deploymentId,embedded,viewSwitch,importRunId,onImportedRun}`. API scopes every request and follows contract responses.
- [x] Implement library/import, saved projects, revision-safe autosave, preview/transport, timeline pointer/numeric/keyboard operations, finishing keys/interpolation, caption import/edit/ASR preview/apply, job monitoring/export/download, and errors/empty states.
- [x] Use existing Spectral Graphite tokens; one horizontal timeline scroller; preserve mounted editor/generator state when tab switches.
- [x] Run direct local TypeScript/Vitest/Biome commands for editor scope. Browser evidence is separate from Node tests.

## 2. Media backend lane

Files: new `rust/src/editor/` except `captions.rs`; new `rust/tests/editor_api_test.rs` and focused unit tests. Own local migration SQL and route declaration, no shared lib/register/api edits.

- [x] Test project validation/CAS/scope, range playback, bounded upload/idempotent finalization, and immutable generation imports before completing service methods.
- [x] Implement EditorService/router contract and dedicated editor tables; use existing SqlitePool and editor data directory, never generation output mutation.
- [x] Implement chunk ingestion and durable single-owner jobs, queue bounds, reconciliation, cancellation/process cleanup and scoped outputs.
- [x] Probe actual media; reject HDR, normalize unsupported browser codecs to proxy, preserve offsets and constant-speed audio sync. Export sequential clips with typed keyframe expressions, captions and sidecars; verify outputs before publication.
- [x] Implement capabilities and separate CaptionService bridge, keeping ASR raw results separate from project edits. Use fake ASR for tests.
- [x] Run `cargo test --locked -p nexus-video-ltx23-extension --test editor_api_test` and scoped units, including actual synthetic FFmpeg export proof where binaries are present. No model inference.

## 3. ASR lane

Files: new `caption-worker/`, `backends/editor-captions/`, `rust/src/editor/captions.rs`; separate dependency lock. No existing LTX worker/dependency edits or live installation.

- [x] Implement/test start/status/cancel stdio protocol with mocked recognizer and bounded events.
- [x] Pin faster-whisper/model revision, CPU INT8/four threads, local-only job load, VAD/word timing. Provision into independent editor runtime path only when setup is requested.
- [x] Implement CaptionService seam with real setup status, timeout/cancel/process lifecycle and plain errors. Record service metadata; provision through the editor-owned setup route.
- [x] Test missing/installing/failed setup and transcript parsing without models. Explicitly label accuracy/performance unverified pending authorized real-ASR fixture.

## 4. Root integration and verification

- [x] Register editor module/router and independent ASR service; update extension OpenAPI with contract methods and bounds, without domain logic in host.
- [x] Add accessible Generate/Edit/Legacy tabs and persistent workspace state. Generated final MP4 gets Edit clip action. Support editor shadow-root/document sizing.
- [x] Run scoped code/security reviews, fix actionable findings, then run affected Rust/web/ASR suites and builds. Broader existing LTX tests must be mocked/non-inference.
- [x] Exercise browser import -> trim/split/reorder -> keys -> captions -> save/reload -> rendered preview/export using synthetic media; inspect final video frames and metadata. Real ASR inference requires explicit permission.
- [x] Rebuild extension dist with local binaries, preserve other dirty dist, update README/design/checkpoint with implemented/tested/unverified boundaries. No commit/push/deploy/restart unless requested.

Stop when the three approved pillars are implemented and focused checks/reviews are green; report real-model ASR and any platform/tool availability limits honestly.


## Completion evidence

Completed locally on main at 962c6035, retaining all pre-existing uncommitted work. Root checks: 380 web tests/28 files, TypeScript, Biome 125 files, 26 Rust editor/origin/isolation units, 8 editor API tests, 12 Python caption fake tests, OpenAPI refs/18 route templates; final extension dist rebuilt. Independent Rust, TypeScript, Python and generic integration reviews approved after corrections.

Final isolated browser proof imported real synthetic footage, exercised timeline/keyframes/subtitle review+edit, preserved Generate/Edit drafts, saved/reloaded, exported/downloaded a 1280x720, 24 fps, 60-frame MP4 with AAC and Unicode SRT/VTT. Strict decoding passed; downloaded/output hashes matched, original-source hash remained unchanged. Actual Vite development proxy: same-origin project POST 201, foreign read/write 403. Desktop and 390 px layouts inspected; no console errors observed.

Evidence: scratch/editor-20261015/verification.md, editor-desktop.jpg, editor-narrow.jpg, dev-proxy-proof.json; final export job 01M50P9Z77MPRJE5BN7Y9YDF8P.

On 2026-10-16, the user approved local activation after gracefully closing Nexus. The editor is active in the normal app at http://127.0.0.1:3000/#/extensions/ltx23-video.layout.main; no further rebuild/restart is needed. The isolated preview at port 39145 remains separate. Activation evidence: scratch/editor-20261016-activation/README.md.

The user then authorized caption setup only. The isolated CPU environment and pinned Whisper small model are installed; all model hashes, lock marker, dependency readiness and generation-environment isolation checks passed. The installer configuration fix passed 14 setup/mocked-worker tests, Ruff and independent Python/general reviews. Setup evidence: scratch/editor-captions-20261016/README.md and setup-proof.json. No real transcription/model inference ran in this delivery. Accuracy, CPU latency, silence handling with a real model, 2 GiB stress transfer and non-Windows execution remain unverified. No commit, push or DGX deployment.

First-edit handoff: extensions/builtin/nexus-video-ltx23/docs/editor-guide.md. Approved implementation and setup work are complete; further model tests require explicit permission.
