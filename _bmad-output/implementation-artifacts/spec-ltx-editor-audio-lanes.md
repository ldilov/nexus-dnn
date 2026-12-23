---
title: 'Audio lanes in the LTX video editor'
type: 'feature'
created: '2026-10-16'
status: 'done'
route: 'dispatch'
review_loop_iteration: 0
baseline_commit: '962c603517e595ed0966be082cdea8fe52357b81'
context: []
---

<frozen-after-approval reason="human-owned intent">

## Intent

The editor currently keeps only each video's original audio. Add independent sound clips so users can import, place, trim, split and mute sounds and hear them in playback and exported MP4s. The user approved this design and continuing in the existing dirty checkout while preserving every surviving edit on 2026-10-16.

## Boundaries & Constraints

Preserve current video editing, captions, exact rational timing, undo/recovery, immutable job snapshots and deployment scoping. Keep all implementation inside the LTX extension. Video defines output duration; audio does not extend it. Audio can overlap and remains at a fixed project position when videos reorder. Clip originals and imported sounds are immutable. No generation conditioning, inference, install, deployment, commit or push. No host changes. Comments at most two lines; docstrings at most five.

## I/O & Edge-Case Matrix

| Scenario | Input/state | Expected behavior | Error handling |
|---|---|---|---|
| Import | MP3/WAV/M4A/FLAC/Ogg | Prepared audio asset, resumable upload, playable proxy | Existing recoverable media-job errors |
| Place/cut | Video timeline and ready audio | Add at playhead; trim source and position; split preserves source continuity | Reject empty/out-of-source trim and invalid frames |
| Mix | Overlapping sounds and original video audio | Preview/export mix aligned sounds; clip mute silences only that clip | Playback failure pauses and explains |
| Old project | No audio fields | Same original video/audio behavior, editable and saveable | Missing audio fields default empty/unmuted |
| Bounds/scope | Invalid source interval or another deployment's asset | Save/export rejected without overwriting draft | Existing validation/error envelope |

</frozen-after-approval>

## Code Map

Paths below are under `extensions/builtin/nexus-video-ltx23/` unless marked otherwise. `web/src/editor/{useProject,session}.ts` already retain whole documents, histories and guarded drafts. Reuse these without changing lifecycle. `rust/src/editor/{store,jobs,uploads}.rs` provide scoped assets, CAS saves, bounded jobs, immutable snapshots and resumable uploads. Extend them rather than creating parallel persistence. `media.rs` currently requires video; `export.rs` renders attached audio, concatenates video and crops previews. `Timeline.tsx` has minimum widths/gaps: use its piecewise frame/pixel mapping for audio alignment. Do not assume frame times scale equals screen pixels.

## Tasks & Acceptance

All lanes share the contract below. Root owns contract/types/docs and integration. Independent mutable sets: backend owns `rust/src/editor/` and `rust/tests/editor_api_test.rs`; sound model/UI lane owns new `web/src/editor/{audio.ts,AudioEditor.tsx}` and `web/tests/unit/editor-audio.test.ts`; playback lane owns new `AudioPlayback.tsx` and related focused tests. Root owns existing editor TSX, shortcuts/model wiring, schema/OpenAPI and dist. No lane may restore others' edits. Root serializes shared contracts, builds and final verification.

- [x] `web/src/editor/types.ts`, `contracts/editor-v1.md`, `contracts/editor-project.schema.json`, `openapi/editor.openapi.yaml` — additive audio contract, backward defaults and docs.
- [x] `rust/src/editor/{types,media,api,store,export}.rs`, `rust/tests/editor_api_test.rs` — audio ingest, MIME/ranges, asset validation, reference retention, mute, bounded mixing and cropped preview; synthetic signal tests.
- [x] `web/src/editor/{audio.ts,AudioEditor.tsx}`, `web/tests/unit/editor-audio.test.ts` — pure placement/cut helpers, sound inspector and source bounds tests.
- [x] `web/src/editor/{AudioPlayback,Preview}.tsx` — synchronize audio against project frames; pause/seek/unmount/error cleanup and original mute.
- [x] `web/src/editor/{EditorApp,Timeline,Inspector}.tsx`, `shortcuts.ts` — audio imports/library, lanes, selection, split/delete/duplicate, original mute and shared history.
- [x] `docs/editor-guide.md`, `web/dist/` — guide, scoped validation, independent Rust/TypeScript reviews and rebuild.

Given a ready sound and video, when added, then a separately selectable sound appears at the playhead. Given a fractional FPS, when split, then both parts conserve exact source time and output frames. Given a selected sound, when keyboard split/delete/duplicate runs, then video clips remain unchanged. Given saved or recovered documents, when reopened, then sound placement/trim/mute persist. Given a cropped preview, when rendered, then audio intersects/rebases into that interval. Given a failed save/playback, then draft/audio remain recoverable.

## Implementation Notes

Approved scope has no unresolved intent gaps or irreversible operations. Existing dirty editor sources copied to `scratch/audio-lanes-20261016/before` before implementation, for incremental review beyond Git HEAD. Reuse current checkout as explicitly authorized.

## Design Notes

Add optional `Document.audio_clips: AudioClip[]` (default empty), optional `Clip.muted: boolean` (default false), optional `Asset.kind: 'video'|'audio'` (default video). `AudioClip={id,asset_id,start_frame,source_start:Rational,frame_count,muted:boolean}`. Audio plays at normal speed. Start/count are integer project frames, source mapping is source_start + local/fps. At most 32 sound clips, unique IDs across video/audio; each end within the 60-minute project bound. Sounds may exceed the current video endpoint and are intersected for playback/export. Inserting sounds requires video. Audio assets have width/height zero and fps 1/1. Existing stored video metadata remains valid. Each sound gets a row; simultaneous rows mix. No new dependencies. Missing fields must retain legacy behavior in Rust and browser recovery.

Final implementation uses native video playing/waiting/seek/pause events as the sound clock gate. Sound and original-video mute preserve pending trim fields. FFmpeg 8 reproduced a padding/video backpressure hang; separate bounded AAC normalization before muxing fixes it without an extra AAC generation. Temporary media remains inside existing managed cleanup paths.

Final proof: root ran 524 web tests, TypeScript, scoped Biome and Vite; 26 Rust editor library and 12 editor API tests passed. Independent TypeScript, Rust and general reviews passed after repairs. JSON/OpenAPI references resolve and scoped diff whitespace checks passed. Existing App lint findings outside the one-line active prop are baseline, not claimed clean.

The isolated browser imported API-prepared synthetic sources, placed/trimmed/split sounds, exercised keyboard duplicate/delete/undo, mute draft retention, save/reload, hidden workspace pause, actual sound/video playback and an intentionally held video metadata request. Sound stayed paused while video readyState was zero and resumed at the correct source time after release. Final revision 14 export job 01M52XSSG79V27KGCPF7DG7T18 downloaded through the UI: H.264/AAC, 120 frames, 5.000s. Decoded audio is silent before 1s and after 3s; each cut sound interval has RMS 0.08834. Download/server SHA256 matches. Evidence: scratch/audio-lanes-20261016/verification.json and editor-audio-lanes.jpg. Test server stopped and temporary example removed. No live runtime restart, deployment, commit or push.

## Spec Change Log

## Review Triage Log

| Finding | Verdict | Resolution |
|---|---|---|
| Mute replaced clip objects and reset pending trim fields | medium | Both inspectors depend only on scalar timing values; browser retained typed fields through mute. |
| Audio used play intent while video metadata/buffering was pending | medium | Native running-clip gate pauses/resynchronizes audio; held media request browser regression passed. |
| Long equal-channel adelay might allocate unbounded buffers | false | Reviewer sampled 1/60/600-second synthetic delays at roughly 16.6 MiB; claim not substantiated. |
| Existing App lint outside feature | false for this change | Only active prop line changed; unrelated baseline findings preserved. |

## Verification

Run extension web TypeScript, focused Biome, Vitest and Vite directly via local Node binaries. Run Rust editor library/API tests with synthetic FFmpeg fixtures; assert real silence/signal windows, not only filter strings. Check fractional splits, old defaults, source/scope validation and preview rebasing. Use isolated synthetic browser project for interaction/playback, leaving user drafts untouched. No GPU inference. Review only changes against the pre-edit copy plus Git. Rebuild committed LTX dist after checks.
