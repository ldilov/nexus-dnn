# LTX editor audio lanes implementation plan

> For agentic workers: use subagent-driven-development with explicit disjoint ownership. Preserve existing edits and do not commit.

**Goal:** Import, place, trim, split and mute independent sounds in video edits, with matching preview and MP4 export.

**Architecture:** Additive optional document fields preserve old drafts. Fixed project-frame sound positions map to exact source seconds; the video lane owns duration. Existing scoped assets, history, snapshots and media jobs provide lifecycle and persistence.

**Tech stack:** Existing React/TypeScript/vanilla-extract/Vitest and Rust/Axum/FFmpeg. No new packages.

Contract -> backend + sound-model/UI + playback lanes -> root integration -> spec review -> quality review -> serialized checks/build/browser proof.

## 1. Shared contract

- [x] Capture the dirty-tree baseline and approved scope in `_bmad-output/implementation-artifacts/spec-ltx-editor-audio-lanes.md`.
- [x] Add optional `audio_clips`, `Clip.muted` and `Asset.kind` to editor types. Keep schema v1 with compatible defaults.
- [x] Synchronize JSON schema, contract and OpenAPI after implementation.

## 2. Backend lane

- [x] Add regression tests for old documents, WAV ingest/MIME/ranges, bounds/scope and delayed/split/muted sound export.
- [x] Extend `rust/src/editor/{types,media,api,store,export}.rs`. Reuse bounded subprocesses, verified assets and snapshots. Limit sounds to 32. Validate source bounds and reject audio assets in video clips.
- [x] Intersect/rebase sounds for preview and limit final mix to video duration. Test PCM windows with synthetic tones.

## 3. Sound model and inspector lane

- [x] Write focused `editor-audio.test.ts` tests before new helpers: fractional split continuity, invalid/empty trim, add cap, source bounds, mute and persistence.
- [x] Implement `audio.ts` and `AudioEditor.tsx`: add at playhead, timeline start/source trim, mute, split, duplicate/delete via root integration.

## 4. Playback lane

- [x] Implement `AudioPlayback.tsx` with project-frame synchronization, no playback while paused/outside half-open range/muted; pause/unmount and media errors clean up.
- [x] Reuse media URL scoping, synchronize source offsets, and add focused behavior tests.

## 5. Root integration and proof

- [x] Extend library uploads and insertion, selection/actions/shortcuts, audio lane placement through existing piecewise frame/pixel map, and original-video mute.
- [x] Integrate sound playback in Preview without restarting playback on each frame.
- [x] Run spec compliance then Rust/TypeScript/general quality review; repair material findings.
- [x] Run web tsc/Biome/Vitest and Rust editor tests, then build LTX web dist once stable.
- [x] Validate isolated synthetic browser workflow; update guide and specification with actual proof/limits.
