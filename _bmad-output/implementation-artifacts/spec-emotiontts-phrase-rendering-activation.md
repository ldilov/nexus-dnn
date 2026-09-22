---
title: 'Continue EmotionTTS phrase-rendering activation'
type: chore
created: '2026-09-11'
status: done
baseline_revision: f665167aeb031d6a180e821a49cf9f2a16fab145
review_loop_iteration: 0
followup_review_recommended: false
context:
  - '{project-root}/AGENTS.md'
  - '{project-root}/docs/research/emotiontts-phrase-rendering-implementation.md'
warnings: [oversized]
deferred:
  - summary: >-
      Audible completeness, emotion consistency and phrase joins need listening acceptance.
    evidence: |-
      Real default-engine WAVs and exact retained source were verified. Neither human listening nor independent transcription was performed; input preservation cannot prove spoken completeness.
    location: >-
      docs/research/emotiontts-phrase-rendering-implementation.md
    severity: medium
  - summary: >-
      A controlled comparison against legacy rendering is still needed to quantify memory improvement.
    evidence: |-
      The 5-beam sample has a gap and 5/7/10 runs reused a warm process in ascending order. Their measurements predate the final planner repair; final-version phrase-boundary parity was not established.
    location: >-
      _bmad-output/implementation-artifacts/emotiontts-activation-20260911
    severity: medium
---

<intent-contract>

## Intent

**Problem:** The existing phrase-rendering and experimental model implementation has only static/CPU evidence; its bundled UI is stale and the changed Rust host and locked worker environment have not been activated.

**Approach:** Finish the checkpoint's activation work in the local Windows environment, fix defects exposed by focused verification, and record concrete runtime evidence and remaining measurement limitations.

## Boundaries & Constraints

**Always:** Preserve the existing uncommitted implementation and unrelated work. The user's instruction to continue overrides the clean-tree workflow gate. Keep the host generic, with extension-specific integration only in nexus-builtins. Preserve one passage/output, complete text, sequential phrase rendering, stable voice/emotion/intensity, validated 5–10 beams defaulting to 10, and atomic failure/cancellation semantics. Synchronize dependencies through the host installer. Use the existing local data only after confirming the host is idle; run GPU work serially and keep generated verification artifacts distinguishable from user work. Report actual evidence, including failures.

**Never:** Download or select experimental 2.5 without explicit user selection; run both engines concurrently; claim audible quality acceptance or complete spoken text from mocks; deploy to DGX or publish unrelated changes; change production behavior to satisfy obsolete demo tests.

</intent-contract>

## Code Map

- `extensions/builtin/emotion-tts/web/vite.config.ts` — ES library bundle served from `web/dist/emotion-tts.js` and its sibling CSS.
- `extensions/builtin/emotion-tts/web/tests/unit/{generation_settings_panel,model_family_settings,run_panel_fanout}.test.tsx` — 18 focused controls, opt-in/download, and Generate request regressions.
- `extensions/builtin/emotion-tts/web/src/views/recipe/recipe.view.tsx` — model and generation readiness integration.
- `extensions/builtin/emotion-tts/worker/README.md` — installed environment and synthesis contracts.
- `extensions/builtin/emotion-tts/worker/pyproject.toml` and `uv.lock` — immutable upstream revision and CUDA dependency lock.
- `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/{synthesis,speech_text,indextts_adapter,model_loader}.py` — phrase planning, atomic audio, engine loading.
- `extensions/builtin/emotion-tts/rust/tests/{runtime_family_selection_test,family_http_contract_test,dispatcher_e2e_test}.rs` — host integration regressions.
- `dockerfiles/win64.build.ps1` — native build/start environment; narrow cargo build avoids unrelated toolchain bootstrap.
- `crates/nexus-core/build.rs` — cargo also rebuilds shell web.
- `C:/Users/lazar/.nexus` — established local data; repo `.nexus-data` is old bootstrap data and must not replace it. Worker environment is `extensions/nexus.audio.emotiontts/runtime/packages/.venv/Scripts/python.exe` under this data root. Installed upstream revision is older than the lock. Default-model files are under `host-models/blobs/model-store-downloads/01a05980-de07-7831-b2cc-08bc87c4c65c`.
- Host API `POST /api/v1/extensions/nexus.audio.emotiontts/install/steps/pkgs/retry` — targeted package synchronization; `GET /api/v1/extensions/nexus.audio.emotiontts/dependencies` provides status. Retry validate after package success. Avoid all-step installation that could queue unrelated model downloads.
- `docs/research/emotiontts-phrase-rendering-implementation.md` — checkpoint to update with verified results.

## Tasks & Acceptance

**Execution:**
- [x] `extensions/builtin/emotion-tts/web/dist/` — regenerate and verify targeted UI tests/type checking; retain full-suite failures as explicit baseline evidence.
- [x] `extensions/builtin/emotion-tts/rust/` and `crates/nexus-builtins/` — run scoped regression checks and build the local `nexus-core` host; fix only attributable failures.
- [x] `extensions/builtin/emotion-tts/worker/` — start the rebuilt local host, synchronize its locked environment using the installer, and verify runtime readiness for default 2.0 where installed artifacts permit.
- [x] `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/main.py`, `handlers.py`, `cancellation.py`, and focused RPC tests — keep health/cancel responsive during long synthesis while serializing model mutations; add actual stdin-dispatch regression coverage. Live inference exposed 30-second control RPC timeouts because the loop awaits synchronous synthesis before reading the next request.
- [x] `extensions/builtin/emotion-tts/rust/src/dispatcher/run_loop.rs` and dispatcher regression tests — send the active batch request identifier in the cancellation RPC, matching the worker contract.
- [x] `docs/research/emotiontts-phrase-rendering-implementation.md` — record all commands/outcomes, host and worker activation, plus GPU measurements when feasible; explicitly record external blockers and unmet quality acceptance.

**Acceptance Criteria:**
- Given existing phrase-rendering UI source, when the extension is built, then its served bundle includes beam controls and explicit 2.5 opt-in/download behavior, and the 18 regression tests pass.
- Given the changed Rust source, when the host builds and starts locally, then its health endpoint and EmotionTTS deployment/settings routes respond successfully with the updated contracts.
- Given an idle local host and installed default-model artifacts, when its dependency installer runs, then the environment matches the locked revision and the default engine can initialize; dependency or artifact failure must be recorded without silent fallback.
- Given an available default engine/reference, when representative phrase rendering is measured at 5, 7, and 10 beams, then elapsed time and dedicated/shared memory observations are recorded alongside completion evidence; unavailable prerequisites remain explicit outstanding acceptance, not inferred success.
- Given a passage is synthesizing, when health or cancellation arrives over the worker's real stdin protocol, then control replies arrive before synthesis finishes, cancellation reaches the active token, and another model mutation cannot run concurrently.

## Spec Change Log

- Live long-passage inference exposed control RPC starvation in the unchanged sequential stdin loop. Added a scoped responsiveness fix to make existing cancellation guarantees observable through the real protocol, keeping one model operation active and preserving all atomic-output semantics.
- End-to-end cancellation preparation found the Rust caller sending `run_id` while the worker requires `request_id`. Reuse the active batch identifier and verify the dispatched cancellation payload, avoiding a false success based only on the persisted run status.
- Review exposed premature queue reuse after cancellation, stale replacement-worker metadata, a misplaced acquisition timer, legacy UI validation regression, missing download retry, normalization divergence and excessive uncancellable planning work. Repair these demonstrated states in place, preserving family/cache identity, one passage/output, actual source text, explicit opt-in, bounded transport deadlines and existing work. Add production-view and experimental-planning regressions.

## Review Triage Log

Review repairs are being applied in place to preserve the user's existing implementation. Reverting the inherited dirty tree or committing unrelated work would violate that instruction. Four review layers ran with bounded concurrency; the fourth started when a slot became available, and triage waited for all results.

### 2026-09-11 — Review pass

- verdicts: 19 findings — high 2, medium 12, low 2, false 3, maybe-false 0
- findings:
  - `[medium]` `[patch]` Verification: fan-out fixture bypasses production Storyboard activation — added production RecipeView integration exercising editing, casting and outgoing HTTP requests.
  - `[medium]` `[patch]` Verification: experimental phrase planner was unexecuted — added five-language synthesis/planning tests with exact prefix/trailing-token boundaries and normalization controls.
  - `[high]` `[patch]` Blind: cancellation releases queue ownership before inference exits — retain and drain the original batch future; a queued successor must wait for terminal completion.
  - `[false]` `[reject]` Blind: new unconditional model acquisition breaks fully cached replay — HEAD already unconditionally acquired a lease before its empty-batch check. Stop also already cleared handshake identity. Earlier acquisition now avoids constructing cache keys from stale metadata; no new offline-cache guarantee was lost.
  - `[low]` `[patch]` Blind: acquisition timer measures subscription instead — moved timing around spawn_for_family, including slow failed acquisitions.
  - `[medium]` `[patch]` Blind: phrase limits reject legacy chunk sizes — validation and panel bounds now follow the effective phrases-v1 policy; production-view tests preserve legacy 600 and reject Storyboard 600.
  - `[medium]` `[patch]` Blind: queued download disables retry indefinitely — expose an explicit retry action. The existing store reuses active duplicate jobs and permits new requests after terminal failure; no automatic requests added.
  - `[medium]` `[patch]` Blind: experimental planner ignores text_normalization=False — mirror installed upstream preprocessing order and conditional normalization, verified against infer_v2_5.py lines 700–726 and deterministic tests.
  - `[medium]` `[patch]` Blind: planning repeatedly tokenizes all remaining prefixes — lazy boundary scanning stops at the first measured overflow; deterministic work-count coverage bounds candidate size and total work for long unpunctuated input.
  - `[medium]` `[patch]` Blind: planning cannot observe cancellation — cancellation checks surround candidate tokenization; cancellation-in-planning test requires no inference or output.
  - `[low]` `[reject]` Blind: waveform assembly retains whole-passage CPU buffers — true, but an A4-scale mono 22,050 Hz float waveform is about 12 MiB in the measured case. Streaming output would add codec/state complexity; GPU phrase bounds do not claim constant CPU/output memory. No everyday failure was demonstrated.
  - `[medium]` `[patch]` Blind: experimental normalization/tokenization lacks coverage — same coverage gap as verification layer; language, annotation, normalization and overhead regressions now execute the branch.
  - `[high]` `[patch]` Edge: next run reaches occupied worker after cancel acknowledgement — same queue-ownership defect as blind layer; retain batch through terminal response and test the immediate successor.
  - `[medium]` `[patch]` Edge: replacement handshake failure retains previous identity — clear metadata before new acquisition and verify same-family failed replacement uses unknown metadata.
  - `[medium]` `[defer]` Intent: audible quality/completeness is not established by input retention — recorded separately from valid WAV/source evidence; requires listening or independent transcript comparison.
  - `[medium]` `[defer]` Intent: operational memory samples do not establish an improvement — preserve sampling-gap, warm-order and planner-revision caveats; controlled legacy comparison remains outstanding.
  - `[medium]` `[patch]` Intent: activation tests bypass production view — same production RecipeView gap as verification layer, now covered. Full browser playback remains outside this component integration evidence.
  - `[false]` `[reject]` Intent: real experimental-engine execution remains unproved — true as a disclosed limitation, but conditional on explicit user opt-in; the user has not selected or authorized downloading 2.5, so automatic execution would violate the constraint.
  - `[false]` `[reject]` Intent: final control fix has no fresh-worker evidence — review snapshot was older than checkpoint. Live run 01M26QHN0A519FW8ZK6B3QCVAR recorded responsive health, actual worker cancellation and a delayed zero-file check.

### 2026-09-11 — Focused follow-up review

- verdicts: 1 finding — high 1, medium 0, low 0, false 0, maybe-false 0
- findings:
  - `[high]` `[patch]` Concurrent cancellation drain can poll the cancel sender before the pending batch enqueue — changed to biased batch-first join polling. Two cancellation regressions pass, including a full bounded sender, ordered wire dispatch and a queued successor; independent review found no remaining issue.
- Independent follow-up review found no defect in the web repairs or metadata reset. Parent's combined Python suite passed 119 tests and preprocessing order was checked directly against the installed pinned upstream.

### 2026-09-11 — Measured planning follow-up

- verdicts: 1 finding — high 0, medium 1, low 0, false 0, maybe-false 0
- findings:
  - `[medium]` `[patch]` Greedy per-prefix normalization took 17.229 seconds on the warm 403-word passage — added a bounded 256-character whole-sentence probe, accepting it only after an actual fitting token count. Overflow still uses lazy bounded planning. Independent review found no defect; 122 combined Python tests pass, including work bounds, exact fit, overflow and cancellation.
- This optimization preserves all token-budget and source-retention constraints. The threshold chooses when to probe, never estimates token count.

## Design Notes

Dependency DAG: web build/tests and read-only runtime reconnaissance are independent; Rust build precedes local host activation, which precedes installer and serial GPU measurements. The implementation agent owns scoped runtime fixes, host/worker operations and checkpoint updates. The parent owns review and test-baseline analysis. Agents are not alone in the checkout and must preserve each other's edits. No implicit commits/staging of unrelated files.

Initial evidence: TypeScript, Vite build, and 18 focused tests pass in this environment. Full web suite: 214 passed, 10 failed in unchanged Storyboard demo fixture expectations and QuickVoicePicker interaction assumptions. Failing component/test paths have no diff against HEAD. No existing nexus-dnn process; local port 3000 is free. RTX 5070 Ti has 16 GB VRAM. These observations must be rechecked before activation.

## Verification

- In `extensions/builtin/emotion-tts/web`: `node node_modules/typescript/bin/tsc --noEmit`; `node node_modules/vite/bin/vite.js build`; `node node_modules/vitest/vitest.mjs run tests/unit/generation_settings_panel.test.tsx tests/unit/model_family_settings.test.tsx tests/unit/run_panel_fanout.test.tsx tests/unit/recipe_generation_policy.test.tsx` — build/type checking and all 24 tests pass. Focused lint on changed tests and ModelFamilySettings also passes.
- `cargo test -p emotion-tts-extension --lib --test runtime_family_selection_test --test family_http_contract_test --test dispatcher_e2e_test` — 263 passed. Additional changed-registry check `cargo test -p emotion-tts-extension --test family_registry_test` — 8 passed, totaling 271.
- `cargo build -p nexus-core --bin nexus-dnn` — rebuilt executable available.
- In `extensions/builtin/emotion-tts/worker`: `.venv/Scripts/python.exe -m pytest tests/test_rpc_responsiveness.py tests/test_phrase_synthesis.py tests/test_speech_text.py tests/test_synthesis_parse.py tests/test_rpc_framing.py tests/test_release_memory.py -q` — 122 passed on the final Python files.
- Runtime: inspect `GET /api/v1/health`, deployment and engine-settings HTTP responses, installer completion/status, and default engine readiness. `/api/host/info` falls through to SPA HTML and is not a valid health check. Capture exact failures and avoid repeating immutable infrastructure blockers.


## Auto Run Result

Status: done — implementation delivered in the existing working tree.

Activated the rebuilt local application and locked default-engine environment. Fixed annotation preservation, responsive control handling, cancellation request identity and queue ownership, failed-replacement metadata, mode-specific UI validation, download retry, and exact bounded phrase planning. Final host 64068 on port 3000 uses build ID `emotiontts-final-review-20260911`; fresh worker 38384 loads the final editable Python source with one-worker capacity and default IndexTTS-2.

Review: first pass applied 10 grouped repairs (1 high, 8 medium, 1 low), deferred 2 verification items, and rejected 4 claims: cache acquisition was pre-existing; streaming CPU assembly lacked a demonstrated everyday failure and required disproportionate complexity; real 2.5 execution requires absent user opt-in; missing live-cancellation evidence was an outdated snapshot. Follow-up applied 1 high transport-ordering repair and 1 medium measured-planning repair. Every finding and refutation is logged above.

Follow-up review recommended: false. Independent focused reviews verified the final biased sender ordering and the bounded exact-count fast path. Their regressions and final live probe close the demonstrated risks; no specific unverified risk remains in those repairs. Deferred audio-quality and controlled-memory acceptance are separate from this calculation.

Verification: 271 Rust, 122 Python and 24 web tests passed; TypeScript, Vite, final host build and scoped diff checks passed. HTTP serves the regenerated bundle. Earlier full web/worker suites and broad lint/Clippy checks had documented baseline failures; no whole-repository green claim is made.

Final live probe: predecessor `01M26RT0HAYM126JT5NE7AAZ7S` entered actual GPU inference, received cancellation, and retained its queue slot until cooperative worker exit. Successor `01M26RT5GDYH6XZSAA6QQ9MQNK` then completed a mono 22,050 Hz WAV lasting 4.272472 seconds. No worker_busy occurred. Delayed verification at 2026-09-10T23:01:34.389Z found zero files in the cancelled run directory. Health during inference took 5.313 ms; final host and worker remained ready.

Measured planning follow-up: the same 403-word passage took 2.735 seconds to reach phrase 1/31 with the final fast path, versus the earlier observed 17.229 seconds. These are operational observations, not isolated benchmarks. The original 5/7/10-beam complete-output measurements predate the final planner repair and retain their sampling and ordering caveats.

Residual acceptance: human listening or independent transcript verification, a controlled legacy-memory comparison, and explicitly opted-in real 2.5 evaluation. Verification artifacts stayed local under `_bmad-output/implementation-artifacts/emotiontts-activation-20260911`; the main checkpoint links their interpretation.

Finalization: preserved the user's inherited dirty tree and unrelated work. No real-index staging, commit, push or DGX deployment occurred; this continuation uses working-tree delivery rather than the skill's clean-tree finalization gate. An earlier optional logging-only restart was automatically rejected as “blocked by policy”; required final activation later succeeded, and the rejection did not block the work.

### Reviewed files

- `crates/nexus-builtins/src/lib.rs` — Sanctioned generic host/model-store bridge for family installation.
- `docs/research/emotiontts-phrase-rendering-implementation.md` — Implementation checkpoint, runtime evidence and explicit remaining acceptance.
- `extensions/builtin/emotion-tts/recipes/families/indextts-2-5.yaml` — Explicit family model artifacts and matching install descriptors.
- `extensions/builtin/emotion-tts/recipes/families/indextts-2.yaml` — Explicit family model artifacts and matching install descriptors.
- `extensions/builtin/emotion-tts/rust/src/backend_client/mod.rs` — Family-aware leases and replacement-handshake cache invalidation.
- `extensions/builtin/emotion-tts/rust/src/dispatcher/prepare.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/dispatcher/run_loop.rs` — Family-aware dispatch, accurate acquisition timing and cancellation drain ordering.
- `extensions/builtin/emotion-tts/rust/src/families/mod.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/host_adapter.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/host_contract.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/queue/mod.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/register.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/router/deployments.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/router/engine_settings.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/router/families.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/router/mod.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/src/router/runs.rs` — Family selection, cache identity, installation and request contract integration.
- `extensions/builtin/emotion-tts/rust/tests/dispatcher_e2e_test.rs` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/rust/tests/family_http_contract_test.rs` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/rust/tests/family_registry_test.rs` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/rust/tests/runtime_family_selection_test.rs` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/web/dist/emotion-tts.js` — Regenerated HTTP-served extension bundle.
- `extensions/builtin/emotion-tts/web/src/services/engine_settings_client.ts` — Model selection, generation policy, intensity or validated controls.
- `extensions/builtin/emotion-tts/web/src/views/recipe/components/generation_settings_panel.tsx` — Model selection, generation policy, intensity or validated controls.
- `extensions/builtin/emotion-tts/web/src/views/recipe/components/model_family_settings.tsx` — Model selection, generation policy, intensity or validated controls.
- `extensions/builtin/emotion-tts/web/src/views/recipe/components/run_panel_items.ts` — Model selection, generation policy, intensity or validated controls.
- `extensions/builtin/emotion-tts/web/src/views/recipe/recipe.view.tsx` — Model selection, generation policy, intensity or validated controls.
- `extensions/builtin/emotion-tts/web/tests/unit/generation_settings_panel.test.tsx` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/web/tests/unit/model_family_settings.test.tsx` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/web/tests/unit/recipe_generation_policy.test.tsx` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/web/tests/unit/run_panel_fanout.test.tsx` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/worker/README.md` — Locked runtime installation, model requirements or worker behavior documentation.
- `extensions/builtin/emotion-tts/worker/pyproject.toml` — Locked runtime installation, model requirements or worker behavior documentation.
- `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/__main__.py` — Locked runtime installation, model requirements or worker behavior documentation.
- `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/cancellation.py` — Thread-safe request reservation and cooperative cancellation.
- `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/handlers.py` — Nonblocking handlers and cancellation contract integration.
- `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/indextts_adapter.py` — Family-specific engine/tokenization, sequential synthesis and atomic output.
- `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/main.py` — Responsive control RPC dispatch with one tracked model operation.
- `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/model_loader.py` — Locked runtime installation, model requirements or worker behavior documentation.
- `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/speech_text.py` — Annotation-safe normalization and bounded cancellable phrase planning with short-sentence fast path.
- `extensions/builtin/emotion-tts/worker/src/emotion_tts_worker/synthesis.py` — Cancellation outcomes and request-generation handling.
- `extensions/builtin/emotion-tts/worker/tests/test_phrase_synthesis.py` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/worker/tests/test_rpc_responsiveness.py` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/worker/tests/test_speech_text.py` — Behavioral regression coverage for the changed contracts and edge cases.
- `extensions/builtin/emotion-tts/worker/uv.lock` — Locked runtime installation, model requirements or worker behavior documentation.

Final unified review diff: `C:/Users/lazar/AppData/Local/Temp/emotiontts-activation-final-review.diff` (1820368 bytes, SHA256 `5355a7690354940b19d110eb9ff2bb3834682a51bbb55a5ffb074a3f19bce912`).

## Subsequent authorized IndexTTS-2.5 validation

The user subsequently requested downloadable, functional 2.5 after 2.0. This supersedes
the earlier lack of opt-in; the preceding result and review diff remain historical.
The normal family-install endpoint downloaded all eight files (4,283,151,003 bytes),
with every file independently matching its reported SHA-256. A fresh worker loaded
`indextts.infer_v2_5.IndexTTS2` from that snapshot, with no fallback to 2.0.

Six real 2.5 runs passed: English vector emotion at five beams, a 159-word passage at
ten beams (11 phrases, one 60.065-second WAV), English without emotion, Qwen text emotion,
audio-reference emotion, and Chinese without emotion. All outputs were finite, non-silent
mono WAVs and preserved the submitted source text. A subsequent real 2.0 run completed
after switching back. These operational checks do not establish listening acceptance,
Japanese/Spanish speech quality, or controlled speed/memory comparisons.

Follow-up repairs removed unsupported ZHEN from the descriptor/UI/worker, corrected the
selected import-module log, and documented first-start auxiliary downloads. Current
focused checks passed: 121 Python tests, 25 web tests, eight Rust family-registry tests,
TypeScript, Vite, and diff checks. Prior unchanged Rust implementation passed 271 tests.
The served bundle matches the rebuilt file byte-for-byte. Independent review found no
actionable issue in the language-contract or logging changes.

Automatic approval rejected a combined host restart as "blocked by policy" before
execution. Verification used normal runtime APIs with the existing host; no restart
retry was attempted. The corrected UI and fresh worker are active, while cached host
language metadata retains ZHEN until the next normal host restart.

The main implementation checkpoint records run IDs, output measurements, final runtime
state, and limitations. Evidence is under
`_bmad-output/implementation-artifacts/emotiontts-2-5-validation-20260911`.
