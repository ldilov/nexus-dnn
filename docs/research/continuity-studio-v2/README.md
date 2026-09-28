# Continuity Studio v2 — README

Corrected spec package. Prepared 2026-09-22 against `Lightricks/LTX-2` @ `a95ab85` (v1.3.0) on a verified RTX 5070 Ti / 16 GB / 96 GB RAM / native Windows machine.

**Start with `00-REVIEW-FINDINGS.md`.** It has the verdict, the six blocking defects, and the strategic finding.

## The three-sentence summary

1. The spec's product layer is good; its inference layer is built on sand — the headline NVFP4 runtime cannot start, the Ingredients call as written runs the identity LoRA at a quarter of its trained resolution, and the "final quality" pipeline silently discards the identity conditioning.
2. **You already own most of this app:** `D:\Workspace\repos\nexus-dnn` is a host-authoritative AI platform with the Tauri shell, HTTP+SSE API, run/artifact/provenance/scheduler crates, a 75-table SQLite schema, and a working `nexus.video.ltx23` extension with an `image_to_long_video` recipe, latent-prefix continuation and seam treatment. Its own `followups.md` lists the remaining continuity work as F2/F4/F5 — that is this product.
3. Seams are cheapest to avoid, not repair. The model does native multishot; use 10–20 s windows with internal cuts, continue with a latent prefix, seam-retake the rest. Keep the spec's taxonomy as validation, not machinery.

## Files

| File | Replaces | Why read it |
|---|---|---|
| `00-REVIEW-FINDINGS.md` | — | **the review**: verdict, P0 defects with evidence, strategy, real costs |
| `docs/07-runtime-and-offload.md` | spec 07 | the quant×offload matrix that actually runs; Windows specifics; model list with real sizes |
| `docs/16-ltx-2.5-invocation-reference.md` | spec 15 CLI bits | verified flags, defaults, correct Ingredients call, prompt-format caveat |
| `docs/06-seamless-transitions.md` | spec 06 | continuation, multishot, seam retake; the audio trap |
| `docs/05-generation-pipeline.md` | spec 05 | scene-window unit, resident worker, latent-based final pass, no DFR |
| `docs/04-character-memory.md` | spec 04 | the hard envelope, stage-1-only identity ceiling, sheet build |
| `docs/08-system-architecture.md` | spec 08 | what to reuse from nexus-dnn, what to cut |
| `docs/10-quality-validation.md` | spec 10 | rank don't gate; ArcFace is the core, the rest is theatre |
| `docs/11-implementation-roadmap.md` | spec 11 | day-by-day week 1, falsification experiment first |
| `docs/03-requirements-delta.md` | spec 03 | changed / added / cut requirements only |
| `docs/12-acceptance-criteria.md` | spec 12 | testable acceptance gates |
| `docs/14-decisions-and-risks.md` | spec 14 | corrected ADRs; the risks the spec missed |
| `appendices/review-A.md` | — | inference-level review, per-line evidence, cost model |
| `appendices/review-B.md` | — | scope surgery, roadmap resequencing, quality triage |
| `appendices/RUN-LOG.md` | — | how the review was run, evidence sources, known limits, reviewer commands, disk placement |

Docs **01 (vision), 02 (UX), 09 (domain model/API), 13 (prompts)** were sound and are unchanged — except that `docs/13`'s prompt template should follow the model card's `### Reference Sheet Description` / `### Target Description` form (see `docs/16`).

## Verified environment

```
GPU     RTX 5070 Ti  16,303 MiB  compute 12.0 (sm_120)  driver 616.92
RAM     96 GB          C: 511 GiB free    D: 764 GiB free  <- put models here
OS      Windows 11 native — NO WSL distro installed
Python  3.11.9 native  uv present  CUDA 13.0 toolkit
```

## The two things to do first

1. **Day 0:** start the 72.4 GB model download (`hf auth login` first — repos are gated). Do **not** download the nvfp4 transformer or the dev transformer.
2. **Day 3:** run the identity falsification experiment in `docs/11`. If the character does not hold across shots, a character LoRA changes the plan, and every later decision depends on the answer.

## Evidence conventions

**FACT** = checked in source or the model cards, with `file:line` or a citation. **ESTIMATE** = derived arithmetic. **UNVERIFIED** = reasoned from facts but untested on this machine. Timings and costs are all ESTIMATE and should be replaced by day 1–2 measurements.