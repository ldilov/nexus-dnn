# EmotionTTS: long-text memory pressure and emotion continuity

Date: 2026-09-11. Problem solver: Lazar + Codex. Category: inference performance and speech quality.

Investigation only; no application settings, worker processes, or inference code changed. BMAD problem-solving workflow, autonomous checkpoints selected by Lazar. The installed skill's CIS configuration is absent; this report uses the repository research folder. Two independent read-only investigation lanes covered Storyboard/Rust and Python/IndexTTS; integration and live observations were serial.

## Problem definition

**Initial problem:** roughly one A4 page in Storyboard exhausts dedicated VRAM, uses shared GPU memory, and becomes very slow. Long passages also struggle to sustain the intended emotion.

**Refined problem:** keep the peak active synthesis workload within available dedicated GPU memory while preserving the author's complete text, voice, emotion, intensity, and editable Storyboard block. Treat memory pressure and emotional consistency as related objectives requiring separate validation.

**Success criteria:** no workload-driven shared-memory growth beyond the measured warm baseline; complete intelligible output; materially improved seconds of compute per second of audio; no progressive memory growth across repeated runs; acceptable emotion and transitions in listening tests. Numerical budgets must come from measurements on this GPU.

## Diagnosis and root cause analysis

### Boundaries and live evidence

The active local machine has an RTX 5070 Ti. During this investigation:

| Observation | Evidence | Interpretation |
|---|---|---|
| GPU memory: 15,868 / 16,303 MiB | NVIDIA driver query | Almost no dedicated headroom, across all processes. |
| EmotionTTS process PID 46992: dedicated 15,344,779,264 bytes; shared 18,423,480,320 bytes | Windows `GPU Process Memory` counters | Approximately **14.3 GiB dedicated + 17.2 GiB shared**, attributable to this worker. These are snapshot counters, not allocator peaks or proof all shared bytes are actively transferred. |
| 29.42 seconds of audio took 355.2 seconds | Local runtime log, lines 2425–2432 | Real-time factor about 12.07. |
| GPT generation 137.97 s; GPT forward 0.34 s; S2Mel 166.78 s; BigVGAN 48.68 s | Same completed inference | Pressure or other slowness affects more than text decoding. These timings are upstream-reported, not a synchronized GPU profile. |
| `num_beams=10`, `max_mel_tokens=3000`, fp16 enabled; no explicit text cap | Same request's parameter log, line 1427 | Actual settings, rather than UI defaults. |

Log: `C:/Users/lazar/.nexus/logs/nexus-dnn.log.2026-09-10`. File date reflects the log rotation; the relevant entries run past local midnight. Short earlier outputs took 3.1–6.7 seconds for 1.35–2 seconds of audio, but these are different texts and are not a controlled benchmark.

The installed worker is an editable install of this repository. Both inspected IndexTTS installations are byte-identical (SHA256 `60D581C9E6A26C478AF576F0225750B5EFD2B4518F9D3D53D8840A9915DDEB84`), and installation metadata identifies upstream commit `830f6f8f94a51fea23ab1d639027a86200075a4e`.

NVIDIA documents that Windows system-memory fallback permits workloads exceeding VRAM at reduced performance. The user's observation and process counters support spillover as the immediate mechanism. They do not yet identify the largest live tensor or distinguish active tensors from allocator reservations. [NVIDIA explanation](https://nvidia.custhelp.com/app/answers/detail/a_id/5490/~/system-memory-fallback-for-stable-diffusion).

### Current system dynamics

```mermaid
flowchart LR
    A[Selected Storyboard passage] --> B[One job with voice and emotion]
    B --> C[Prebuilt segment bypasses script parser]
    C --> D[IndexTTS token splitting]
    D --> E[Sequential GPT / S2Mel / vocoder]
    E --> F[CPU audio pieces and final file]
```

- **Storyboard has no bounded rendering plan.** A whole selected passage becomes one prebuilt segment. Its `chunkJobs` helper distributes existing jobs among workers by count; it does not split their text. See `web/src/views/recipe/components/storyboard/storyboard.tsx:332`, `web/src/services/runs_client.ts:47`, and `rust/src/dispatcher/prepare.rs:106,561` under the EmotionTTS extension.
- **IndexTTS already splits internally.** The installed model defaults to 120 text tokens, processes those pieces sequentially, and moves completed waveforms to CPU. It would be incorrect to blame an entirely unsegmented A4-page GPU tensor or all completed audio accumulating on GPU. Installed `indextts/infer_v2.py:361,504,535,668`.
- **Displayed and effective defaults disagree.** The UI displays chunk size 600, and permits 100–800; the observed request omitted that setting, leaving upstream's 120. The adapter's setting value 600 is not automatically forwarded. Explicit generation overrides do reach inference. See `generation_settings_panel.tsx:44,106,232` and `worker/src/emotion_tts_worker/indextts_adapter.py:500`.
- **The adapter increases decoding work.** It supplies 10 beams and a 3000 audio-token ceiling, compared with installed upstream defaults of 3 and 1500. Beams multiply active decoding paths; reducing 10 to 3 does not imply a proportional reduction in total pipeline memory. The audio-token ceiling is a maximum, not a fixed allocation. Adapter line 33; installed upstream lines 524–526.
- **fp16 is partial.** GPT uses half precision, but S2Mel and BigVGAN run outside that autocast path. Therefore fp16 being enabled does not establish that the full pipeline has a small memory footprint. Installed upstream lines 90,551,619,634–659.
- **Several resource controls are not active.** Production constructs `AdapterSettings(model_dir_abs=...)`; `build_settings` is not called by that path. The adapter does not implement its `low_vram` or `gpt_batch_size` controls. Avoid assuming these switches reduce current memory usage. Worker `__main__.py:168`, `synthesis.py`, `indextts_adapter.py`.
- **Qwen emotion analysis is eagerly loaded upstream.** Adapter helpers described as lazy loading do not match upstream's actual `qwen_emo` field. This can add residency even when a numeric emotion vector is used. Installed upstream lines 83,723–726; adapter `_force_qwen_load`.
- **More workers replicate models.** The pool does not share one model, and the warmup route lacks memory-based admission. Multiple workers also disable synthesis-cache reads in the current run loop. This is a risk factor, not a claim that this observed request had multiple workers. `rust/src/dispatcher/pool.rs:3`, `router/runtime.rs:177`, `dispatcher/run_loop.rs:201`.

### Emotion defect, separately confirmed

Storyboard builds raw vector segments without intensity. The recipe adds `emotionAlpha`, but the launcher replaces that decorated segment array with the raw jobs. Rust then defaults missing alpha to 1.0. This can make the intensity control ineffective; it does **not** prove the cause of emotion drifting over time.

Evidence: `web/src/views/recipe/recipe.view.tsx:582`, `components/run_panel.tsx:181`, `components/storyboard/storyboard.tsx:344`, `rust/src/dispatcher/prepare.rs:583`, `rust/src/domain/emotion.rs:230`.

### Strong hypotheses requiring measurement

1. Long speech pieces increase live GPT state and downstream acoustic intermediates enough to trigger fallback. Shorter bounded pieces should reduce peak demand in several stages.
2. Reference conditioning retains unnecessary autograd graphs: upstream inference is not globally under `no_grad`; CAMPPlus and the length regulator run before the inner synthesis guard and their outputs are cached. Verify tensor `requires_grad`/`grad_fn` and residency, then test guarding the complete synchronous inference call. This is not yet a measured leak.
3. Residency from auxiliary models, allocator reservations, and other GPU applications leaves insufficient headroom even at the current 120-token cap. A smaller chunk alone may therefore be insufficient.

## Forces, constraints, and insights

**Driving forces:** a reproducible user workload, existing token segmentation, existing voice/emotion controls, stage timing logs, and a local measurable GPU.

**Restraining forces:** speech continuity can suffer from overly short pieces; concurrency duplicates weights; adaptive changes affect reproducibility/cache identity; live memory is already heavily pressured.

**Constraints:** retain original text and casting; preserve one Storyboard job's output/progress semantics; keep domain-specific changes inside EmotionTTS; avoid silent truncation or emotion changes. No new hardware is required to test the leading solutions.

**Key insight:** a single artistic passage does not need to be a single long inference context. Preserve the passage and its direction as the parent, and bound the work used to render it.

## Solution generation

Methods: Systems Thinking and Five Whys for diagnosis; TRIZ segmentation and separation, Assumption Busting, and Morphological Analysis for solutions. The core contradiction is retaining expressive continuity while reducing simultaneous GPU state.

| # | Option | Benefit | Trade-off / decision |
|---|---|---|---|
| 1 | Configurable 5–10 beams | Trades decoder work/state against auditioned quality | User constraint: retain this range; compare 5, 7, and 10. |
| 2 | Lower model text cap explicitly | Bounds internal synthesis pieces | Token count is language-dependent; do not raise the observed 120 to the UI's displayed 600. |
| 3 | Hidden sentence/phrase rendering under one card | Bounds all stages without fragmenting authoring | Needs assembly, progress aggregation, and stable child identity; recommended core. |
| 4 | Resolve emotion once per directed passage | Reuses intended vector, alpha, voice reference | Same conditioning cannot guarantee identical perceived delivery; recommended core. |
| 5 | GPU headroom admission | Avoids entering shared-memory fallback | Requires calibrated per-stage estimates and external-memory awareness; recommended core. |
| 6 | One model worker per constrained GPU | Avoids duplicated residency | Less job concurrency; keep CPU preparation/export separate. |
| 7 | Whole-call inference guard and detached conditioning cache | Can eliminate unnecessary graph retention | Measure first and verify compatibility/audio; priority audit. |
| 8 | Truly lazy or CPU Qwen emotion analysis | Frees GPU space for speech | Adds analysis latency; useful when emotion is precomputed. |
| 9 | Phase-based model residency | Keep only needed components on GPU | Transfers can reintroduce slowness; test only after simpler measures. |
| 10 | Validated lower precision / quantization for selected components | Reduces residency and acoustic workspace | Numerical/voice-quality risk; not a blanket half-precision conversion. |
| 11 | Phrase cache and localized retries | Regenerates only changed or failed pieces | Cache includes text, direction, references, model, settings, seed, and planner version. |
| 12 | Stream completed pieces for early playback | Faster first audible result | Perceived latency improvement alone does not fix peak memory. |
| 13 | Auditioned delivery anchor per passage | Reuse a short approved emotional reference | Experimental; avoid recursively using each generated piece as the next reference, which can accumulate drift. |
| 14 | Alternate optimized backend / larger-memory host | Potentially larger performance improvement | Compatibility, transfer and operational complexity; compare after the current path is bounded. |

Creative alternative: treat a passage like a performance score. Store one voice and emotional intention, plan short breath groups, and render them independently with the same approved conditioning. Add intentional emotion changes only when the author asks for them. This separates artistic continuity from GPU context length.

## Evaluation and recommendation

Criteria, in order: complete/correct speech, dedicated-memory fit, natural emotion, simplicity, speed, reproducibility.

Recommended combination: **correct settings and intensity propagation + measured memory baseline + bounded phrase rendering with shared direction + one memory-admitted GPU worker**. Add conditioning cleanup/lazy auxiliary loading where measurement demonstrates benefit. Following the newer-model investigation below, add an isolated IndexTTS-2.5 comparison as a high-priority pilot. Quantization and more complex serving backends remain later experiments.

**User decision: beams must be configurable from 5 to 10.** Preserve the existing value of 10 unless the user chooses another value; do not silently lower beams during memory recovery. Expose and validate integer values 5–10, persist the selection, forward it to inference, and include it in cache identity.

Compare 5, 7, and 10 beams with explicit 100–120 text tokens and one worker. Then test 50–80 tokens and approximately 8–15 seconds of predicted speech per piece through an experiment path; the current UI cannot select below 100. These are candidate experiment budgets, not established safe limits. Do not lower the audio-token ceiling as a substitute for splitting: reaching it can truncate speech.

For emotion, first preserve the user's actual intensity. Then carry the same resolved vector/alpha/reference across the passage's pieces; avoid asking a text-emotion model to reinterpret each fragment independently. Sentence boundaries and punctuation-aware pauses preserve more natural continuity than arbitrary word cuts. Crossfades must be limited to suitable silence edges so consonants are not erased.

## Implementation plan

No implementation performed in this investigation.

1. **Contract milestone — extension owner:** make beams configurable at 5–10; unify displayed/effective settings; fix Storyboard intensity propagation; establish stable parent/child output and cache contracts.
2. **Measurement milestone — worker owner:** record text/audio tokens, per-stage allocated/reserved peaks, baseline residency, stage latency and shared-memory change. Audit cached conditioning graphs and eager auxiliary loading.
3. **Pilot milestone — worker and quality owners:** compare one-variable changes in beams and chunk budgets using the same script/reference/emotion; test full-call inference guarding separately.
4. **Bounded rendering milestone — extension owner:** build sentence-first phrase planning with token and estimated-duration ceilings; render sequentially, save completed child artifacts, aggregate parent progress, assemble one output.
5. **Resource milestone — scheduler owner:** admit work against calibrated residency plus transient headroom. Recheck between pieces; bounded retry may split only the affected piece. Never retry an unchanged oversized request indefinitely.
6. **Acceptance milestone — Lazar + verifier:** listen to emotion and joins, verify complete text and memory behavior, then select defaults.

Dependencies: contract → planner/cache integration; measurements → admission policy. Read-only diagnosis lanes can run concurrently; shared contracts, live GPU experiments, and final validation are serial. Preserve the generic host/extension boundary.

Required resources: the existing RTX 5070 Ti, representative script and voice reference, process memory counters, PyTorch stage instrumentation, and listening review. Milestones are evidence-based; no duration estimates are assigned.

## Monitoring and validation

- Use the same representative A4 text plus a short sentence, an unusually long sentence, and two pages. Include the user's actual language, punctuation and emotional style.
- Baseline and candidates: current 10-beam settings; 5 and 7 beams with the same cap; then smaller caps while holding the selected beam count constant. Use a fixed seed for reproducibility and additional seeds for quality robustness. Disable synthesis-result cache during timing, but warm the model consistently.
- Measure warm baseline, peak allocated/reserved memory, dedicated/shared process counters, first-audio latency, wall time/audio duration, generated-token counts and termination reason. Separate cold load from inference. Use repeated runs to find cumulative growth.
- A free-memory query from a different Python process cannot inspect the running worker's PyTorch allocator. Instrument that worker for allocator evidence. [PyTorch memory guidance](https://docs.pytorch.org/docs/stable/notes/cuda.html#memory-management).
- Compare transcription against original text; manually review suspected omissions/repetitions and listen for emotion drift, intensity, speaker consistency, joins and pauses. An automated transcript is supporting evidence, not final acceptance.
- Verify cancellation/retry leaves the parent job and casting intact; unchanged pieces survive retries; text order and punctuation are preserved; two competing runs cannot bypass the GPU budget.
- Accept only measured dedicated-memory fit with margin, no workload-induced shared-memory growth, improved throughput, complete speech and approved delivery. If smaller pieces still spill, investigate baseline residency/graphs before reducing them further.

Risks and mitigations: too-short pieces sound choppy → phrase packing/listening; silent truncation → termination checks; adaptive retries alter output → record child plan/settings; changed environment invalidates estimates → recalibrate with current headroom; stale cache reuses incompatible audio → versioned synthesis identity.

Do not use repeated `empty_cache()` calls as the primary fix: they release unused cached blocks, not live tensors. [PyTorch explanation](https://docs.pytorch.org/docs/stable/generated/torch.cuda.memory.empty_cache.html). Disabling Windows fallback alone substitutes allocation failure for the slowdown; consider it only as an explicitly chosen fail-fast behavior after bounded generation works.

## Lessons captured

- Trace actual request parameters: the UI's displayed 600-token default was not the observed model's 120-token default.
- Distinguish job distribution, tokenizer segmentation, and an application rendering plan.
- Shared-memory spill is confirmed; the exact tensor responsible remains unprofiled.
- Emotion intensity propagation is a concrete independent defect; long-form emotional quality still needs listening evidence.
- Prior planning notes about emotion arcs do not establish their implementation in this checkout.

## Newer model: verified upstream availability

**IndexTTS-2.5 was released on August 10, 2026.** The official repository identifies it as the current release. [Release announcement](https://github.com/index-tts/index-tts#-news).

Its technical report describes halving semantic sequence rate from 50 to 25 Hz and replacing the speech-to-mel backbone with a more efficient Zipformer design. The authors report a 2.28x improvement in real-time factor in their evaluation; this is not a measured speedup for Nexus or this RTX 5070 Ti. These changes directly address two expensive stages in the observed run. [Technical report](https://arxiv.org/abs/2601.03888).

**Publication versus implementation qualification:** the public 2.5 configuration inspected still names a DiT, and its inference path constructs `MyModel → CFM → DiT`. The paper's Zipformer claim must therefore not be treated as a verified property of the downloadable implementation. Validate the exact source/weights pair before crediting a specific S2Mel architectural improvement. [Released configuration](https://huggingface.co/IndexTeam/IndexTTS-2.5/raw/main/config.yaml), [CFM implementation](https://raw.githubusercontent.com/index-tts/index-tts/main/indextts/s2mel/modules/flow_matching.py).

The model card describes roughly 6 GB VRAM for inference, but does not establish a peak for our text/settings. It also explicitly notes that prosody is not modeled across segment boundaries. Therefore upgrading alone is not proof of stable long-form emotion or memory safety. [Official model card](https://huggingface.co/IndexTeam/IndexTTS-2.5).

Current Nexus is not already upgraded:

- The adapter imports `indextts.infer_v2.IndexTTS2` and the actual running model uses the older BPE configuration.
- `recipes/families/indextts-2-5.yaml:3-10` explicitly says speculative/not yet released, with a guessed artifact list that still expects `bpe.model`.
- The new upstream entrypoint is `indextts.infer_v2_5`, with BF16, language input, and optional Qwen loading. Integration must handle these contracts rather than just substitute weights. [Current upstream implementation](https://raw.githubusercontent.com/index-tts/index-tts/main/indextts/infer_v2_5.py).

Upgrade pilot: pin a reviewed newer source revision and exact 2.5 artifacts in a separate runtime; adapt constructor/inference and language/pronunciation controls; verify vector/intensity semantics; run the same phrase/memory/quality suite against 2.0 and 2.5; preserve 2.0 for comparison. Do not load both models simultaneously on this constrained GPU. No model downloaded or upgraded during this investigation.

## Dashes being spoken

The user reports that dashes are sometimes read aloud. A CPU-only check of the installed normalizer class and WeText produced:

| Original text | Normalized text |
|---|---|
| `Wait - I can explain.` | Unchanged |
| `Wait — I can explain.` | `Wait - I can explain.` |
| `Wait – I can explain.` | En dash remains |
| `Wait—I can explain.` | `Wait-I can explain.` |
| `- Hello there.` | Leading hyphen remains |
| `well-known` | Unchanged |
| `-5 degrees` | `negative five degrees` |
| `Pages 10-20` | `Pages ten to twenty` |
| `Pages 10–20` | `Pages ten–twenty` |

Installed `indextts/utils/front.py:46` maps em dash to hyphen. WeText runs before these replacements (`:175,181`); compounds are protected/restored (`:249,267`); tokenization consumes the normalized result (`:490`). Nexus `_indextts_compat.py:27-42` selects WeText without adding a prose-dash policy.

**Conclusion:** punctuation survives into model input, but the tested normalization does not expand a prose dash to the word “dash.” The model vocalizing surviving punctuation is plausible; the user's exact audio failure has not been reproduced. This is primarily a text-rendering/model-behavior investigation, not an established temperature or beam defect.

Recommended addition to phrase planning: keep the original Storyboard unchanged and make a separate synthesis-text representation. Convert clearly identified narrative dashes to pause punctuation or phrase boundaries; strip recognized list/dialogue markers from spoken content; protect negative numbers, ranges, compounds, identifiers and mathematics. Ambiguous ASCII hyphens need contextual handling. A blanket dash replacement would damage valid text. Preserve source-to-rendered offsets for highlighting and include the policy version in cache identity.

Validation: audition the user's actual failing sentence and a compact punctuation matrix across fixed seeds, comparing original/rendered inputs on 2.0 and the proposed 2.5 pilot. An upgrade is not yet proven to fix dash pronunciation. Beam range remains 5–10 throughout.

## Stage-by-stage upgrade options

“Sequential” describes execution ordering, not a versioned model component. GPT here is the trained speech-token generator; replacing it with an arbitrary newer text LLM would break the learned speech/conditioning contract.

| Stage | Current verified runtime | Newer or faster candidate | Decision |
|---|---|---|---|
| Text → speech tokens | IndexTTS-2 trained GPT, existing tokenizer/codec | Matched IndexTTS-2.5 GPT + multilingual tokenizer + EnhancedCodec | High-priority whole-pipeline pilot; do not swap only GPT weights. |
| Speech tokens → mel | IndexTTS-2 S2Mel, 25 diffusion steps in installed inference | Matched 2.5 acoustic weights/conditioning; TensorRT acceleration of 2.0 | Profile this first: it consumed 166.78 of 355.2 seconds. Distinguish paper claims from released architecture as above. |
| Mel → waveform | `nvidia/bigvgan_v2_22khz_80band_256x`; fused CUDA kernel disabled | Compatible fused kernel or TensorRT BigVGAN | We already use BigVGAN-v2. A newer model name alone is unlikely to be the immediate win. |
| Entire pipeline | PyTorch, one stage after another | Faster IndexTTS-2 backend | More integration work; retain as a measured acceleration experiment. |

The current 2.5 auxiliary downloader still selects the same NVIDIA BigVGAN-v2 model ID as our runtime. NVIDIA's official release page lists v2.4 as the latest release of the BigVGAN-v2 checkpoints; no official v3 upgrade was found there. [2.5 auxiliary model selection](https://raw.githubusercontent.com/index-tts/index-tts/main/indextts/utils/model_download.py), [BigVGAN releases](https://github.com/NVIDIA/BigVGAN/releases).

BigVGAN's optimized kernel requires build and numerical compatibility checks. Our adapter deliberately disables its current kernel on unsupported GPU architectures. A kernel update/port for the actual GPU is a candidate, not justification to force the flag on. Other vocoders require matching sample rate, mel bands, hop size, frequency limits and normalization; a 24/44 kHz model is not a drop-in upgrade for this 22.05 kHz, 80-band pipeline. [NVIDIA implementation and compatibility guidance](https://github.com/NVIDIA/BigVGAN).

**Faster IndexTTS-2** accelerates GPT, acoustic decoding and vocoding with TensorRT/TensorRT-LLM. Its paper reports up to 3.6x end-to-end acceleration; those benchmark results are not predictions for this system. [Acceleration paper](https://arxiv.org/abs/2607.21042).

The backend now appears in the official IndexTTS repository. Its documented tested GPUs include RTX 4090 24 GB, A6000 48 GB and A100 80 GB; its verified environment uses a separate runtime with OpenMPI and conflicting dependency pins. Beams cannot exceed the engine's compiled `max_beam_width`. To honor the requested 5–10 range, validate engines built for at least 10 and measure their reservation at each selected beam count. The inspected README says 2.5 has no TensorRT engines yet. [Backend documentation](https://github.com/index-tts/index-tts/blob/main/backends/trt/README.md).

**vLLM-Omni is not currently an equivalent option under the beam requirement:** its documented IndexTTS-2.5 path uses plain sampling instead of upstream beam search. Do not present it as retaining 5–10 beams or silently substitute it. [vLLM-Omni behavior](https://docs.vllm.ai/projects/vllm-omni/en/stable/user_guide/examples/online_serving/text_to_speech/#indextts-2-and-indextts-25).

Final experiment ordering: correct settings/intensity/text rendering and bound memory; compare the matched 2.5 pipeline; then evaluate compatible vocoder/whole-pipeline acceleration. Keep user-selected beams fixed during memory adaptation. No backend or model was installed or benchmarked in this investigation.
