- source_spec: `_bmad-output/implementation-artifacts/spec-ltx25-sageattention-backend.md`
  summary: Run the GPU A/B (native vs SageAttention, same seed, 2-part X1t 1536x896, no ESRGAN) and confirm effective=sage plus quality.
  evidence: AC 2 of the spec was not run; user asked to be consulted before real pipeline tests and chose "Not now".
- source_spec: `_bmad-output/implementation-artifacts/spec-ltx25-sageattention-backend.md`
  summary: User observed unnaturally fast motion/pacing with SageAttention; run the 4-variant same-seed test (native / sage / sage refine-only / sage fp32-accum per-thread) before recommending sage.
  evidence: Wrapper matches native SDPA semantics (default scale, same head view), so the change is quantisation or a confounder (RIFE default, seed mode); user deferred the test 2026-09-30.
