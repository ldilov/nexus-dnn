# EmotionTTS implementation checkpoint — 2026-09-11

Status: local Windows host and locked worker activated; 2.0 phrase/cancellation checks
and later user-authorized real 2.5 EN/ZH functional checks completed. Default 2.0 runtime
has been restored; the separate 2.5 verification deployment remains selectable.
Listening acceptance remains open.

## Implemented

- Explicit beams 5–10, default 10, rejected if invalid rather than clamped.
- One Storyboard passage remains one job/output; normalized phrases render sequentially.
- Same voice, emotion and intensity throughout; Qwen text guidance evaluated once.
- Fixed Storyboard intensity loss on the actual fanout request path.
- Prose dashes become pauses in a synthesis copy; source text, numeric ranges,
  negative numbers, hyphenated words and pronunciation annotations are preserved.
- Cancellation or truncation cannot publish a partial passage or emit false completion.
- Explicit experimental IndexTTS-2.5 UI selector and download button; default 2.0.
- Real engine/weight selection, handshake validation, family-isolated cache identity,
  busy-switch rejection and a single model-store job containing the required files.
- Updated and locked upstream runtime dependencies; local environment synchronized through the host installer.
- Activation review fixed dash/spacing normalization inside pronunciation annotations;
  complete annotation spans now remain byte-identical, including beside prose dashes.

See [worker behavior and installation](../../extensions/builtin/emotion-tts/worker/README.md).

## Earlier verification (before activation)

- 70 targeted Python tests passed after the initial worker changes, including phrase synthesis,
  punctuation preservation, canonical handshake, cancellation and audio encoding paths.
- Earlier broader worker run: 233 passed, 13 failed. Eight failures came from temporary
  directory permissions and passed when rerun with a writable temporary directory.
  Five remaining failures are in unchanged reference-audio VAD paths (unsupported
  sample rates); this was not treated as a green full-suite run.
- Rust agent recorded 280 passing scoped tests covering library behavior, family
  selection, installation/settings HTTP contracts, dispatcher, cache isolation and pools.
  `cargo check -p nexus-builtins` passed for the sanctioned model-store bridge.
- TypeScript compilation passed. New Python modules and new UI client/component lint passed.
- Independent static review resolved model-handshake ID mismatch and obsolete default-model
  artifact descriptors; no unresolved correctness findings remained in the reviewed paths.
- At that stage, Web Vitest and Vite build could not start their esbuild child process
  in the Windows sandbox (`spawn EPERM`), leaving the previous committed bundle in place.
  The local activation below resolved this limitation, rebuilt `web/dist`, ran the focused
  web tests, and verified the served bundle.
- Full web lint has existing failures (110 errors, 3 warnings), so no whole-surface
  lint pass is claimed.

## Local activation — 2026-09-11

All existing uncommitted implementation and unrelated work was preserved. The initial
activation issued no explicit experimental 2.5 install/selection, DGX deployment, commit,
or external publication. A pre-existing 2.5 snapshot was later found on disk; its creator
was not established. The later user-authorized 2.5 verification is recorded separately.
Raw evidence, requests, sample CSVs and the local measurement harness are in
`_bmad-output/implementation-artifacts/emotiontts-activation-20260911/`.

### Build and focused verification

- From `extensions/builtin/emotion-tts/web`, `node node_modules/typescript/bin/tsc --noEmit`
  and `node node_modules/vite/bin/vite.js build` passed. The served committed JS
  bundle was regenerated; CSS was unchanged. Vite retained its known runtime CSS-URL warning.
- `node node_modules/vitest/vitest.mjs run tests/unit/generation_settings_panel.test.tsx
  tests/unit/model_family_settings.test.tsx tests/unit/run_panel_fanout.test.tsx`:
  **18 passed**. Parent independently confirmed the HTTP-served JS contains beam
  validation, `phrases-v1`, and the explicit experimental selector.
- Full web suite: **214 passed, 10 failed**. Parent confirmed failing Storyboard
  demo-fixture and QuickVoicePicker interaction tests/components have no diff against
  HEAD. These baseline failures were not changed or described as a green suite.
- `cargo test -p emotion-tts-extension --lib --test runtime_family_selection_test
  --test family_http_contract_test --test dispatcher_e2e_test`: initially **260 passed**;
  final cancellation-fix rerun **261 passed** (240 library, 4 runtime-family,
  7 HTTP, 10 dispatcher tests).
- `cargo check -p nexus-builtins` and `cargo build -p nexus-core --bin nexus-dnn` passed.
  Cargo also rebuilt the shell via its build script. `NEXUS_BUILD_ID` was unset,
  retaining the `dev` default; reload the existing browser tab to load this bundle.
- From the worker directory, `.venv/Scripts/python.exe -m pytest
  tests/test_speech_text.py tests/test_phrase_synthesis.py -q
  --basetemp=.test-tmp/activation-20260911`: **57 passed**, including four new
  annotation-preservation regressions. The installed production environment has no
  pytest; that first test-launch failure was corrected by using the repository test venv.
  Parent's independent reviewer also passed 28 text tests, Ruff, and 256 extra
  preservation/idempotence cases.
- Parent's final combined Python suite passed **98 tests** covering RPC responsiveness,
  phrase synthesis, text rendering, parsing, framing, and memory release. The new
  Rust cancellation regression passed independently and in the 261-test run.
  Independent Python/Rust reviews found no remaining actionable defect in these fixes.
  Rust review's Clippy `-D warnings` stopped at 247 existing crate lint errors;
  neither that command nor existing full-surface web lint is claimed green.

### Host and dependency activation

Before startup there was no Nexus host/worker and port 3000 was free. The RTX 5070 Ti
reported 16,303 MiB dedicated capacity, 2,921 MiB used by desktop/background processes.
The rebuilt debug host was started hidden, PID 52108, with:

```powershell
$env:NEXUS_DATA_DIR = 'C:/Users/lazar/.nexus'
$env:NEXUS_BUILTIN_EXTENSIONS_DIR = 'D:/Workspace/repos/nexus-dnn/extensions/builtin'
$env:NEXUS_PORT = '3000'
$env:EMOTIONTTS_MAX_WORKERS = '1'
Start-Process -FilePath 'D:/Workspace/repos/nexus-dnn/target/debug/nexus-dnn.exe' -WindowStyle Hidden
```

Actual startup also set the working directory to the repository and redirected
stdout/stderr into the evidence directory. The stale repository `.nexus-data` was not used.
`GET /api/v1/health` returned 200 JSON with `healthy` and all five subsystems `ok`;
`GET /api/v1/system/info` confirmed the established data root and Windows platform.
The spec's `/api/host/info` and `/api/v1/host/info` returned the SPA HTML fallback,
so their HTTP 200s were not treated as health evidence. Deployment and engine-settings
routes returned 200 JSON; the existing deployment retained `modelFamily: indextts-2`.

Targeted installer POSTs were used, with no all-step install:

- `/api/v1/extensions/nexus.audio.emotiontts/install/steps/pkgs/retry`:
  run `55a94d51-ba4c-45bc-9590-b93c4ce40348`, completed successfully.
- `/api/v1/extensions/nexus.audio.emotiontts/install/steps/validate/retry`:
  run `77b146c4-17b7-462e-a82d-9b82ccba2f20`, completed successfully;
  marker `validated_at=2026-09-10T22:14:38.521892100+00:00`.
- Dependencies returned all five steps satisfied, with no active install.
  Installed `direct_url.json` changed from `830f6f8f94a51fea23ab1d639027a86200075a4e`
  to locked `ee40fa7d6c6b8a2c7f06105f9f1e65775b74868c`.
  Python 3.11.13; NumPy 2.2.6; OpenCV 4.10.0.84; Torch/Torchaudio
  2.11.0+cu130; TorchCodec 0.14.0+cu130.
- `POST .../runtime/start` with `{"numWorkers":1,"warmup":true}` initialized default
  2.0. Health reported `modelLoaded=true`, one warm worker, ceiling one. Handshake
  reported `indextts-2`, `cuda:0`, CUDA available, and Torch 2.11.0+cu130.

Startup's automatic generic dependency reconciliation also attempted the existing
FaceAvatar and Trellis2 environments; both rejected their Linux/aarch64-only locks.
Those unrelated failures were left untouched. The local-LLM manifest was skipped for
an existing unsupported `config_schema` property. Validation retry warned about
missing upstream Python metadata and used its existing interpreter-path convention.

### GPU measurement protocol and failures

Verification deployment `01M26P9PCYPFR9VBW3W11Y7FNM` is named
`Verification — phrase rendering 2026-09-11`. A separately registered copy of the
existing Danielle reference is voice `01M26P9Q9VHZ7ZQSFJB1SD8VFS`; audio remains local
and content-addressed. Its background preprocessing failed with the existing
`missing field succeeded` response mismatch; the original reference remains available.

The harness submits the same 403-word passage as one explicit Storyboard segment,
`phrases-v1`, 80-token budget, seed 42, fixed vector
`[0,0,0.2,0,0,0.3,0,0.5]`, alpha 0.65, speed 1, WAV, and force-regenerate.
Beams are measured serially at 5, 7 and 10 with one worker. WDDM GPU Process Memory
dedicated/shared counters are keyed by the actual Python worker PID; aggregate GPU
Adapter Memory counters are also retained and include unrelated desktop usage.
CSV timestamps are UTC; nominal sample interval is one second plus polling overhead.

Initial invalid request used snake_case outer fields and returned HTTP 422 without
creating a run. First accepted run `01M26PC07FWV6CJVRFHPGD00D3` failed after 7.64 s:
the harness supplied the incorrect `phrase_max_text_tokens` key, which upstream
rejected. The key was corrected to `max_text_tokens_per_segment`; failure artifacts
are retained with `invalid-budget-key` names. The failed run exposed no audio artifact.

Corrected 5-beam run `01M26PDFCSNTJP06GGJTKHYDB3` experienced 190 seconds of queue/cold
startup time with worker replacement. A worker PID
change invalidated the initial performance counter binding and interrupted sampling;
sampling resumed for the same run with dynamic PID resolution. Its CSV therefore has
a gap and a reset observation stopwatch; use UTC timestamps for the combined timeline.
The replacement workers were launched after package synchronization. Logs recorded
Hugging Face download/cache activity and repeated 30-second control RPC timeouts;
the exact contribution of cache activity to the cold delay was not established.
No audible quality, complete spoken-text coverage, or VRAM improvement is inferred
from a successful handshake or mocked tests.

Completed 5-, 7- and 10-beam runs each retained exactly one utterance and an exact match
between passage, script snapshot, and utterance text. `ffprobe` confirmed one mono
22,050 Hz `pcm_f32le` WAV for each; output SHA256 hashes and stream metadata are saved.
This verifies complete input retention and valid output files, not complete spoken content.

| Beams | Run | Queue s | Synthesis s | Audio s | Observed worker dedicated MiB | Observed worker shared MiB |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 5 | `01M26PDFCSNTJP06GGJTKHYDB3` | 190 | 216 | 142.138 | 7,871.6 | 82.0 |
| 7 | `01M26PT4QP9XW7H2JZN1E2N2KY` | 0 | 218 | 139.491 | 8,453.6 | 82.0 |
| 10 | `01M26Q0TTG7NK8EG9A4SJP0B8X` | 0 | 221 | 137.424 | 9,065.6 | 82.0 |

Times above use second-resolution server timestamps. The 7/10-beam request-to-observed-
completion stopwatches were 219.24/221.93 s. The 5-beam total was 406 s, but its initial sampler
stopped at 22:21:23Z and resumed at 22:22:19Z, missing the first 34 s of synthesis.
Its active-process maximum is therefore only the maximum observed after the gap.
The 5/7/10 active process was PID 25076. Whole-adapter observed dedicated maxima were
13,234.3/14,100.0/14,421.0 MiB; shared maxima were 432.0/500.9/481.3 MiB, including desktop applications.
All three settings reuse a warm process in increasing beam order, so allocator/cache
history and background GPU use confound strict comparisons. These are operational
observations, not isolated beam benchmarks or a measured improvement over legacy rendering.

These completed 403-word benchmarks **predate the final exact-token phrase-planner
repair**. Their audio, timings and memory measurements describe that earlier implementation;
they do not establish performance, audio parity or complete spoken-text coverage for the
final planner. The original benchmark artifacts have been preserved unchanged.

### Live health and cancellation repair

The GPU runs exposed repeated control RPC timeouts: the worker awaited a synchronous
synthesis handler on its RPC read loop. Parent's scoped worker fix dispatches one
tracked mutating operation at a time, moves blocking model work to a thread, and keeps
health/cancel responsive; conflicting mutating work receives `worker_busy`. Cancellation
reservations close the interval before synthesis binds its request token, and protocol
output writes remain serialized. Relevant files are `main.py`, `handlers.py`, and
`cancellation.py`, with stdin-loop RPC regressions in `test_rpc_responsiveness.py`.

Preparing the live probe also found that Rust sent `cancel` with `run_id`, while the
worker contract requires `request_id`. `dispatcher/run_loop.rs` now passes the exact
active `batch_input.request_id`. The dispatcher regression holds synthesis pending,
cancels through the real queue, verifies the wire request matches the active batch,
and requires a cancelled utterance with no audio artifact.

After all three measurements completed, the idle runtime was stopped, the owned host
was stopped, scoped Rust tests and the host build were rerun, and the rebuilt host
started with the same data/port/one-worker environment. Final host PID is **45692**;
fresh worker PID is **4756** (launcher PID 5068). The installed worker package is
editable against the repository, so the new worker imported the updated Python files.
Final host health and default-family handshake remain successful.

Probe run `01M26QHN0A519FW8ZK6B3QCVAR` submitted the same passage/reference at five beams
under the label `Verification_health_cancel`. After ten seconds of active synthesis:

- Runtime health returned in **5.78 ms**, with the model loaded.
- Cancel HTTP returned `cancelling` in **14.40 ms** at `22:38:31.519Z`.
- The host marked the run and sole utterance cancelled, with no audio artifact.
- At `22:38:38.459Z`, the worker itself logged the matching
  `01M26QHN0A519FW8ZK6B3QCVAR-batch` request as
  `FAILED (cancelled): CancelledError: cancelled by client`. This proves cooperative
  worker exit about **6.94 s after cancellation**, beyond merely accepting the HTTP request.
- A recheck at `22:39:16.205Z` found **zero files**, including temporary files, in its
  output directory. The worker remained ready, model loaded, one warm worker.

These measurements demonstrate responsive control and cancellation at an inference
boundary; they do not promise instantaneous GPU preemption. Benchmark artifacts remain
unchanged and the UI default remains ten beams. Verification artifacts and labels remain
separate from user work. The live host is left running on port 3000 with the default engine.

An optional extra restart solely to enable more detailed logs was rejected by automatic
approval review with `blocked by policy` and no further reason. That command did not run.
Verification completed on the already rebuilt host instead. Its inherited `RUST_LOG=warn`
overrides `NEXUS_LOG_LEVEL=info`; existing warning/error checkpoints supplied the cancellation evidence.

## Final review repairs and activation

Review corrections preserve pronunciation annotations, count actual candidate phrase spans,
check cancellation during planning, and repair the reviewed Python/web boundary cases.
Rust now clears stale handshake metadata when replacing a failed same-family worker and
times actual `spawn_for_family` acquisition, including slow acquisition failures.
Cancellation retains the original batch future and its transport deadline. A biased
batch-first `join!` polls both batch and cancel while holding the queue slot until batch
termination; a delayed-enqueue/full-bounded-sender regression verifies synthesis cannot be
overtaken by cancellation and the successor waits until the predecessor exits.

Final verification: **263 scoped Rust tests passed** (240 library, 11 dispatcher,
7 family HTTP, 5 runtime-family), plus the parent's **8 family-registry tests**, for
**271 Rust tests**. Parent verified **122 Python tests**, **24 focused web tests**,
TypeScript and Vite build. Previously documented full-web baseline failures and Clippy
lint failures remain limitations; those wider commands are not claimed green.
The served final JS returned HTTP 200, 994,352 bytes, with `phrases-v1` and the 2.5 retry UI.

The final necessary activation stopped only the owned idle host 45692 after runtime/stop
reported no cancelled runs. `cargo build -p nexus-core --bin nexus-dnn` passed in 28.64 s
with `NEXUS_BUILD_ID=emotiontts-final-review-20260911`. New host **64068** uses the same
data directory, port 3000, and one-worker ceiling. Fresh Python worker **64420** (launcher
64580) loaded the final editable repository sources. The launch command was:

```powershell
$env:NEXUS_BUILD_ID = 'emotiontts-final-review-20260911'
$env:NEXUS_DATA_DIR = 'C:/Users/lazar/.nexus'
$env:NEXUS_BUILTIN_EXTENSIONS_DIR = 'D:/Workspace/repos/nexus-dnn/extensions/builtin'
$env:NEXUS_PORT = '3000'
$env:EMOTIONTTS_MAX_WORKERS = '1'
$env:RUST_LOG = 'info'
Start-Process -FilePath 'D:/Workspace/repos/nexus-dnn/target/debug/nexus-dnn.exe' -WorkingDirectory 'D:/Workspace/repos/nexus-dnn' -WindowStyle Hidden -RedirectStandardOutput 'D:/Workspace/repos/nexus-dnn/_bmad-output/implementation-artifacts/emotiontts-activation-20260911/final-review-host.stdout.log' -RedirectStandardError 'D:/Workspace/repos/nexus-dnn/_bmad-output/implementation-artifacts/emotiontts-activation-20260911/final-review-host.stderr.log'
```

The first final probe cancelled during phrase planning; predecessor
`01M26RH3216YZ774T4XVXQ8D0W` left zero files, and queued successor
`01M26RHDY3JGHD0DZAP78H90HV` completed a valid WAV. This is planning-control evidence.
The second probe explicitly waited for the predecessor's `phrase 1/31` and inference log:

- Predecessor `01M26RK04Y6BSCFPSAXC5SXDJ0` used the original 403-word passage/reference,
  five beams, seed 42, 80-token budget and the same emotion vector on default 2.0.
  Warm-worker planning took **17.229 s** (01:56:34.017 to 01:56:51.246 local), before GPU
  inference began. Exact prefix normalization/tokenization adds noticeable planning cost;
  no performance parity with the earlier planner is claimed.
- During GPU inference, runtime health responded in **5.455 ms**. Successor
  `01M26RKMTHSCA1HSCM8RG38CZ0` was submitted and observed queued before cancellation.
  Cancel HTTP returned in **7.610 ms** at `2026-09-10T22:56:55.129Z`.
- The status timeline still showed the successor queued after HTTP cancellation.
  Worker logs reported the predecessor's cooperative `CancelledError` at 01:56:55.512
  local, approximately **0.383 s** after the request. The same worker entered the successor
  at 01:56:55.517. Separate stderr/RPC readers can reorder adjacent log lines by milliseconds;
  the retained RPC future and deterministic regression establish the queue-drain boundary.
- The successor completed at 01:57:02.643: one mono 22,050 Hz `pcm_f32le` WAV,
  **4.272472 s**, SHA256 `36BF7A4E9F1537EA48722B7CB379B15D199F48581E587331B3C5ADD51869C717`.
  No `worker_busy` appeared. The cancelled predecessor published no audio reference and
  left **zero files**, including temporary output, on completion and delayed recheck.

Unique `final-review-*` and `final-review-inference-*` evidence contains requests, responses,
status CSV, active health timings, source/binary hashes, process identities, WAV metadata,
and log excerpts. Voice content stayed local. Final host health is healthy; default 2.0
runtime was ready with one warm worker. This milestone issued no explicit 2.5 install
or selection. The UI retains
ten beams by default; verification requests used five without changing deployment defaults.

### Final bounded planning fast path

The measured 17.229-second planning cost justified a focused follow-up: sentences at most
256 characters receive one exact whole-span token count, with cancellation checks, before
falling back to greedy prefix planning when oversized. The fast path does not estimate or
sum tokens. Parent reviewed the change and reran the combined 122-test Python suite.
Only the idle worker was restarted; host **64068** and its Rust build remained unchanged.
Final worker **38384** (launcher **63680**) loaded this final code.

The final inference-gated probe used predecessor `01M26RT0HAYM126JT5NE7AAZ7S` and queued
successor `01M26RT5GDYH6XZSAA6QQ9MQNK`, with the same verification inputs. Planning from
request entry at 02:00:23.787 to phrase 1/31 at 02:00:26.522 took **2.735 s** on the first
request after warmup, compared with 17.229 s on the earlier warm worker. This is an observed
planning comparison, not a controlled full-render benchmark or audio-parity result.

Health during GPU inference returned in **5.313 ms**; cancellation HTTP returned in
**7.340 ms** at `23:00:28.822Z`. The status CSV shows the successor stayed queued through
`23:00:32.468Z`. The worker logged cooperative cancellation at `23:00:32.820Z`, about
**3.998 s** after the request; dispatcher terminal followed at `.823`, successor dispatch
at `.824`, and successor worker entry at `.831`. The successor completed at `23:00:40.009Z`
with one valid WAV; no `worker_busy` occurred. Its SHA256 is
`275018756ED578B368B443F28D462C9353D89E0C8689659167FD303A26C4C59D`.
The cancelled predecessor retained no audio reference or output files, including on delayed
recheck. `final-review-fastpath-*` holds source hash, fresh process identity, requests,
status timeline, logs, audio metadata and final health. Earlier evidence remains unchanged.

## Remaining quality evaluation after the 2.0 milestone

1. At this milestone, real 2.5 validation still awaited explicit user selection; the
   subsequent authorized validation is recorded below.
2. Listen to the representative A4 Storyboard passage at 5, 7 and 10 beams for complete
   spoken text, emotion consistency and audible joins. The files and hardware observations
   are available, but no human listening acceptance or independent transcript comparison was performed.

No claim of measured VRAM reduction or audio-quality acceptance is made by the CPU/mock
tests. Real 2.5 functional evidence comes from the subsequent live runs, not those tests.

## User-authorized real IndexTTS-2.5 validation

The user subsequently explicitly authorized downloading and functionally validating 2.5.
The host model-store download job `01a08d91-0978-71f0-a6f7-06663d557d31` completed with
**8/8 targets, 4,283,151,003 bytes and no errors**. Parent independently hashed all eight
files and matched every reported SHA256. This new verified snapshot was selected for
actual inference; the older snapshot `01a08d63-010d-7201-a788-637102352405`, already on disk
with a 22:14:30 timestamp and unknown creator, was not used as proof of this download.

Evidence is under `_bmad-output/implementation-artifacts/emotiontts-2-5-validation-20260911/`.
New deployment **`01M26S5SAEPXJPN73E6FKZVQXM`** is named
`Verification - IndexTTS 2.5 - 2026-09-11`; reference
**`01M26S5SFH3GR8G02Q95N0AJPG`** is a separately registered local Danielle copy with the
same content SHA256 and 9.038-second source. Reference preprocessing hit the known
`missing field succeeded` response mismatch; explicit verification settings used the
valid original reference. Voice content never left the local host.

Historical database rows marked queued/running predated the current host and were left
untouched. Engine-settings PATCH passed the authoritative in-memory idle-queue guard.
The requested host restart was rejected by automatic approval review with only
`blocked by policy`, before any action in that command ran. It was not retried.
The approved safer API-only path stopped 2.0 with an empty active queue, selected 2.5
on only the new deployment, and dispatched real synthesis to a fresh worker.
Host **64068** remained on the existing build `emotiontts-final-review-20260911`.

Worker **13040** (launcher 27920) reported `modelFamilyId=indextts-2-5`, `cuda:0`, and
CUDA available. Logs explicitly recorded **`indextts.infer_v2_5.IndexTTS2`**, config/GPT/
codec/s2mel paths within the new verified snapshot, and successful construction in
**56.7 s**. Acquisition took **65.545 s**. First startup also fetched the upstream
w2v-BERT, CAMPPlus, BigVGAN and MaskGCT cache assets outside the eight primary targets;
those paths and file sizes are preserved. The 2.0 and 2.5 speech engines were never loaded together.

All runs below completed with exactly one output utterance, byte-identical source text
and script snapshot, valid mono 22,050 Hz WAV, finite nonzero peak and RMS, and a true
2.5 handshake observed during synthesis. Requests used `phrases-v1`, budget 80, seed 42,
speed 1 and force-regenerate. Vector/Qwen/audio-reference tests used alpha 0.65.

| Test | Run ID | Beams | Render s | Audio s | Peak / RMS |
| --- | --- | ---: | ---: | ---: | --- |
| EN vector, 25 words / 3 phrases | `01M26SEGS285MPCFZX3T86QTT7` | 5 | 83 | 9.571 | 0.6212 / 0.0547 |
| EN vector, 159 words / 11 phrases | `01M26SKTKHDMT90V71XVKX7DVS` | 10 | 500 | 60.065 | 0.5626 / 0.0564 |
| EN neutral | `01M26T3RE41SB7EMKCBD74DDPA` | 5 | 5 | 3.506 | 0.3146 / 0.0500 |
| EN Qwen emotion guidance | `01M26T3YZWRGZRMDJNDVXKZSM6` | 5 | 9 | 3.866 | 0.5655 / 0.0805 |
| ZH neutral | `01M26T49A8HPPKEXFH9BNG4TGW` | 5 | 3 | 4.191 | 0.3087 / 0.0457 |
| EN audio-reference emotion | `01M26T4ZN9DPX49Q9DX1SZTGA7` | 5 | 5 | 4.783 | 0.3827 / 0.0564 |

Render times use second-resolution server timestamps; the first run additionally spent
66 seconds in cold acquisition. Qwen guidance used the configured existing local Qwen
weights and produced a distinct inferred emotion vector, observed in the worker log.
The Chinese request retained its original source while upstream logged Chinese normalization.
These establish functional EN/ZH and neutral/vector/Qwen/audio-reference execution, not
subjective voice identity, emotion quality, transcript completeness, or JA/ES speech quality.
JA and ES were not live speech-tested. Optional Spanish NeMo number/date normalization
is absent from the installed stack; the documented upstream fallback remains a limitation.

These were operational checks under substantial unrelated GPU load, not controlled
performance comparisons. One 5-beam worker snapshot measured **5,846 MiB dedicated /
302 MiB shared**; one 10-beam snapshot measured **6,174 MiB dedicated / 302 MiB shared**.
The roughly 15.2 GiB whole-adapter reading includes other workloads and is not this
model's memory usage. No unrelated processes were stopped. No VRAM improvement or
audio parity with 2.0 is claimed.

The source/worker/served UI now advertise **EN, ZH, JA, ES**; unsupported ZHEN was removed.
Parent verified 121 targeted Python tests, 25 focused web tests, TypeScript/Vite, and
8 family-registry tests; prior 271 scoped Rust checks remain applicable to the unchanged
Rust code. Served JS was HTTP 200, 994,285 bytes, SHA256
`9920E4359E5AD62FD0DE183AB4E5269A52E97E6AECCE190E80396457FBF3A642`, matching local dist.
The live host's cached registry still lists obsolete ZHEN until a normal host restart;
this metadata limitation was retained because the process restart was blocked. No hot-reload
API or unrelated workaround was introduced.

### Restored default runtime

After all six 2.5 runs passed, the API stopped its idle worker and dispatched a short
run through the existing 2.0 verification deployment. Run **`01M26T68R6CN0HMNY7ZJBYK10P`**
completed with a valid **3.785-second** WAV (peak 0.4822, RMS 0.0657), and its handshake
confirmed **`indextts-2`**. Final worker **37408** (launcher **23684**) is ready on host
**64068**, one worker, port 3000; final host health is healthy. Historical engine settings
matched their before snapshot exactly. The separate verification deployment remains
`modelFamily=indextts-2-5`, ready for explicit selection. Per-run JSON, hashes, signal
measurements, source-preservation checks, process identities and restoration evidence
are retained; no inference failures or additional runtime source fixes were needed.

### Installed-model button correction

The user's screenshot exposed an unconditional Download button whenever 2.5 was selected.
The UI now reads `/families/indextts-2-5`: `available` displays "IndexTTS-2.5 installed."
and hides Download, independently of the worker's stopped/ready badge. Unknown status
offers a status recheck; missing/partial installs offer an explicit download or retry.
Started jobs use the host download status with sequential bounded polling, request
timeouts, and stale-response cancellation. Focus refresh detects installations completed
elsewhere. The help text now spans the intended column instead of creating an implicit
offscreen grid column; the existing Spectral Graphite tokens are retained.

All 35 focused web tests, TypeScript, scoped Biome lint, Vite and diff checks passed.
Independent review verified retry recovery and request cleanup. The local host reports
the family `available` and serves the rebuilt JS (998,075 bytes) and CSS (153,736 bytes),
both matching local dist with changed ETags. Refresh the page to load the correction.
Browser automation encountered CDP timeouts and a local navigation error, so no visual
browser acceptance is claimed. `installed-button-fix-verification.json` records the
live API and served-asset checks. No model download or runtime restart was issued.

### Checkbox theme consistency

All five raw EmotionTTS checkbox usages now use the shared Spectral Graphite Checkbox:
model selection, preload, silence trim and both loudness-normalization editors. Native
input semantics, accessible names, controlled values and disabled states remain intact.
The primitive follows the design reference's 18px box, small-radius corners, recessed
surface, accent fill, Material Symbols check, focus outline and disabled opacity. Spacing
uses density tokens. Obsolete per-control checkbox styles were removed.

The 45 focused tests, TypeScript, Vite and diff checks passed. Scoped migration lint
retains seven pre-existing findings in surrounding code. HTTP-served JS and CSS match
the rebuilt files; `checkbox-theme-served-assets.json` records the check. The previous
browser-automation limitation remains; no visual browser acceptance is claimed.

### Review remediation — 2026-09-11

Implemented the confirmed IndexTTS 2.0/2.5 review fixes in source and rebuilt the
extension web distribution. The running host and worker were not restarted or patched.

- Start resolves the selected deployment family and reserves pool ownership, so it
  cannot replace a worker already serving a generation request.
- Startup cancellation owns cleanup; batch timeout releases or quarantines its worker.
  Failed startup cleanup retains the process handle for a later cleanup attempt.
- Worker cancellation and file publication share a commit boundary. Terminal batch
  replies reconcile completed artifact metadata after notification cancellation;
  duplicate completion events and timestamp rewrites are suppressed. Guarded HTTP
  cancellation cannot overwrite an already completed run and checks deployment ownership.
- Snapshot-root lookup fixes nested Qwen paths. Both engines load Qwen only for text
  emotion guidance; speech-only worker presence checks do not require Qwen files.
- Bounded 2.5 rendering uses the verified non-streaming generator contract, bypassing
  its low-VRAM character splitter without splitting pronunciation annotations.
- Audio assembly writes phrase PCM incrementally to temporary storage. Bounded
  multi-phrase renders use 5 ms boundary fades. Normal WAV output retains RIFF/FLOAT;
  RF64 is retained only when needed for large files. Compressed encoding is cancellable.
- Model identity hashes the loaded core, auxiliary and available Qwen assets after
  upstream construction, includes upstream/render revisions, and resets on unload.
  Host acquisition refreshes identity, reloads unloaded workers, and rejects missing
  identity from workers advertising the modern contract. Hashing adds cold-start disk I/O.
- Temperature must be finite and positive. Empty/invalid drafts block button and event
  submission paths. Actual RecipeView tests verify intensity reaches emotionAlpha.
- Math-leading minus signs and dotted initialisms are preserved. Sentence scanning
  avoids repeated full-text/prefix work and checks cancellation before tokenization.
  A CPU-only 2,000-sentence planner probe improved from about 1.71 s to 0.0083 s;
  10,000 sentences took about 0.030 s. These are planner timings, not synthesis timings.
- Family descriptors explicitly preserve legacy defaults outside Storyboard.

Final combined verification: **182 Python tests, 76 web tests, 306 Rust tests passed**.
TypeScript, Vite build, targeted Rust formatting, `cargo check -p nexus-builtins`, and
scoped diff whitespace checks passed. Independent code, TypeScript, Python and Rust
reviews identified additional event-validation, commit-reconciliation, ownership and
identity-lifecycle issues; those fixes are covered above. Full lint is not clean:
Biome reports existing source-wide debt (110 errors, 3 warnings), and strict Clippy
reports existing lint debt. The worker venv lacks Ruff.

Deferred: entirely cached reruns still start a worker because immutable model identity
is not independently persisted for cold cache lookup. Cancellation still waits for an
active upstream phrase when that engine exposes no cancellation hook. This pass used
CPU fixtures and real CPU codecs; GPU synthesis, browser playback and listening quality
were not revalidated. New Rust/worker behavior requires normal backend activation after
the current session finishes; no active generation was interrupted.
