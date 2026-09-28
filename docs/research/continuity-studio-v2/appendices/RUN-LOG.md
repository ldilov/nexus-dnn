# Review Run Log — provenance and reproducibility

So this review can be re-run or audited later.

## What was done

| Step | Detail |
|---|---|
| Spec | `continuity-video-studio-spec.zip` (17 files, 2,258 lines) unpacked and read in full |
| Upstream cloned | `https://github.com/Lightricks/LTX-2` @ `a95ab85` (v1.3.0, 2026-08-26) — shallow clone |
| Machine profile | measured live: RTX 5070 Ti 16,303 MiB, sm_120, driver 616.92, 96 GB RAM, CUDA 13.0, no WSL distro |
| File sizes | Hugging Face tree API (authoritative, not estimated) |
| Model cards | LTX-2.5, LTX-2.5-22b-IC-LoRA-Ingredients, LTX-2.3-22b-IC-LoRA-Ingredients |
| Reviews | 2 × Claude Opus 5.5 (1M), high effort, high turn budget, full tool access |
| Product context | `D:\Workspace\repos\nexus-dnn` (48 GB) inspected: architecture docs, crates, extension registry, spec 046 |

## Reviewer invocations

Both ran non-interactively and wrote their own report files:

```bash
export ANTHROPIC_CUSTOM_HEADERS="x-litellm-api-key: <litellm key>"
claude -p "$(cat prompt-X.md)" \
  --model 'claude-opus-5-5[1m]' \
  --effort high --max-turns 80 \
  --allowedTools "Read,Write,Edit,Bash,Grep,Glob,WebFetch,WebSearch" \
  --output-format text > out/review-X.log 2>&1
```

Reviewer A (inference correctness) got the seed finding about the streaming guard and was told to verify it. Reviewer B (scope/roadmap/quality) got the seed facts about `--video-conditioning` and the NVFP4 conflict.

Both exited 0. Their reports are `review-A.md` and `review-B.md`, unedited.

## Claude Code environment notes (cost a few minutes to diagnose)

Two real bugs worth knowing about:

1. **Stale LiteLLM key in the environment.** `ANTHROPIC_CUSTOM_HEADERS` held an old key while `.claude/.credentials.json` held another; the proxy rejected both the credential and the header value, returning a 401 that looked like an auth failure. The working value had to be supplied explicitly. Set the header to the same key the proxy expects:
   `ANTHROPIC_CUSTOM_HEADERS="x-litellm-api-key: sk-..."`
2. **The model alias is not the display name.** `--model 'opus-5-5'` → "Invalid model name"; `--model 'claude-opus-5-5[1m]'` works. Discover valid ids with
   `curl -s $ANTHROPIC_BASE_URL/v1/models -H "$ANTHROPIC_CUSTOM_HEADERS"`.

Also: `--model deepseek[1m]` works on the same endpoint and is the cheaper lane — used here for the mechanical probing (greps, file reads, size verification) while Opus did the review. The `[1m]` suffix is required for the 1M context window; without it Claude Code assumes 200k and auto-compacts early.

## Method notes and known limits

- The reviewers had tool access and read the cloned repo, so their `file:line` citations are checkable — spot-verified independently before shipping (the streaming guard, the NVFP4 fuse rules, the `ICLoraPipeline` signature, the HF file sizes, the prompt-format strings).
- **All timings and wall-clock figures are ESTIMATEs** derived from FLOP/token arithmetic and are labelled as such. They must be replaced by day-1/2 measurements; the spec's own Phase 0 exists for exactly this.
- One review finding — that fp8-cast may weaken the identity LoRA via e4m3 rounding — is marked **Likely, not proven**. The correctness of the rounding code path is verified in source; the *magnitude* of the effect on output quality is not measured.
- The `nexus-dnn` discovery was made during the review, not by the reviewers. It changes the spec's Phase 1 substantially and is the single biggest strategic finding.
- Nothing in the spec was taken on trust: its model file names were checked against the HF tree API, and its CLI claims against the actual `--help` surfaces and argument parsers in source (which are the source of the four blocking defects).

## Disk placement note

The 72.4 GB model set needs somewhere to live:

| Volume | Size | Free | Note |
|---|---|---|---|
| C: | 3.27 TiB | 511 GiB | 85 % used — the Hermes/HF cache default |
| D: | 1.86 TiB | **764 GiB** | 60 % used — holds `nexus-dnn` (48 GB) |

**Put the models on D:** via `--local-dir` / `HF_HOME`, both for headroom and to keep them beside the app. Either volume fits, but D: has 50 % more free space.