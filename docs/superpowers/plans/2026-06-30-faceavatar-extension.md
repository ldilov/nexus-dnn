# FaceAvatar Extension Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build `nexus.3d.faceavatar` — a boundary-clean, first-party builtin extension that turns one photo of a real person into an identity-faithful 3D head (Arc2Avatar), and grafts that identity face onto an existing TRELLIS GLB — shipped this pass as a torch-free scaffold with a deterministic fake backend (GPU model + graft R&D deferred).

**Architecture:** Mirrors `nexus.3d.trellis2` exactly — Python stdio JSON-RPC worker, thin Rust axum router shim (lease → dispatcher → worker), vanilla-extract React web app, SQLite migration, manifest catalog. Two operators (`generate_head`, `graft_head`) surfaced as two deploy-time recipes (`faceavatar_generate`, `faceavatar_head_refine`). Sole host coupling is one provider registration in `crates/nexus-builtins`. faceavatar never imports or names trellis — the "combination" is the user feeding the head-refine recipe a GLB they made in trellis (opaque input artifact).

**Tech Stack:** Rust (axum, sqlx/SQLite, tokio, thiserror), Python 3.12 (stdio JSON-RPC, pytest; torch + Arc2Avatar/FLAME/insightface deferred to GPU spike), TypeScript/React + vanilla-extract + vitest, uv, manifest YAML.

**Spec:** [`docs/superpowers/specs/2026-06-30-faceavatar-extension-design.md`](../specs/2026-06-30-faceavatar-extension-design.md)

---

## How to execute

Phases are: **P1 worker**, **P2 rust**, **P3 web**, **P4 manifest+builtins wiring**, **P5 review**, **P6/P7 deferred GPU**. P1–P3 are parallelizable after reading the frozen contract below; **P4's nexus-builtins edit (T7/T8) must run after P2 lands a compiling `faceavatar-extension` crate**. Commit after each coherent task. Branch is `feature/faceavatar-extension` (already created). Commit identity `Lazar Dilov <ldilov@yahoo.com>`, conventional messages, no AI traces, don't push until asked.

---

## P0.5 — Frozen wire contract (AUTHORITATIVE — overrides any contradicting literal in the phase sections below)

These literals were verified against the live trellis2 source (`worker/src/trellis2_worker/rpc.py`, `rust/src/router/render.rs`). faceavatar mirrors trellis2's scheme with two verbs: **`generate`** (the `generate_head` op) and **`graft`** (the `graft_head` op). The phase sections were drafted before this was pinned — **where they disagree, THIS section wins.** See "Cross-phase reconciliation" right after.

### RPC method names (worker `Methods` class; rust `dispatcher`/`backend_client::methods`; web never calls these directly)
```
faceavatar.runtime.health
faceavatar.generate.start      faceavatar.generate.cancel        # generate_head op
faceavatar.graft.start         faceavatar.graft.cancel           # graft_head op
```

### Notification names (worker → rust SSE bridge)
```
faceavatar.generate.progress
faceavatar.generate.artifact.created
faceavatar.generate.done
faceavatar.generate.error
runtime.memory_stats
```
(Single `generate.*` notification namespace covers BOTH ops, exactly as trellis2's single `trellis2.generate.*` namespace covers generate/refine/project.)

### HTTP routes (rust router, mounted by the host under `/api/v1/extensions/nexus.3d.faceavatar/`)
```
POST   /generate/start                      body: { image, params }            -> { jobId }
POST   /graft/start                         body: { base_mesh, image, params } -> { jobId }
GET    /generate/jobs?limit=N                                                  -> { jobs: [...] }
GET    /generate/jobs/{job_id}                                                 -> job DTO
DELETE /generate/jobs/{job_id}                                                 -> { status: "deleted" }
POST   /generate/jobs/{job_id}/cancel                                          -> { status: "cancelled" }
GET    /generate/jobs/{job_id}/events                                          -> SSE
```
The graft body's `base_mesh` is a workspace-relative ref resolved to ABSOLUTE through the media guard (`resolve_under_root`), exactly like trellis2 refine's `mesh`. `params` is the op's knobs object (validated worker-side).

### Operator params (worker validates; rust strips client path-aliases then injects host abs paths)
- **generate_head**: `image` (required), `seed?`, `expression` ∈ {neutral, source} = neutral, `texture?` = true, `crop` ∈ {bust, head} = bust, `arc_iters?`, `residency?`
- **graft_head**: `base_mesh` (required), `image` (required), `seed?`, `seam` ∈ {neck, hairline} = neck, `keep_hair?` = true, `blend_ring?` ∈ [0,1], `align` ∈ {landmark, manual} = landmark, `texture_blend?` = true, `arc_iters?`, `residency?`

### Outputs / done payload
Operator-catalog outputs: `mesh_glb` (string path) + `metadata_json` (object). The worker `done` notification mirrors trellis2's shape: `{ "glbRef": <workspace-rel glb>, "metadata": {...} }`. The rust terminal-frame replay and web both read `glbRef` + `metadata`.

### Job DTO `kind` field
The jobs table has an `operation TEXT NOT NULL` column with value `'generate'` or `'graft'`. The job DTO serializes it as JSON key **`kind`** (serde `rename = "kind"`). Web reads `job.kind`.

---

## Cross-phase reconciliation (apply these corrections to the phase sections)

The four phase sections were authored in parallel and guessed some names. Apply these before/while executing:

1. **RPC method names (P1 worker + P2 rust):** use the verb scheme from P0.5 — `faceavatar.generate.start/.cancel` and `faceavatar.graft.start/.cancel` and `faceavatar.runtime.health`. **Do NOT** use `faceavatar.generate_head.start` / `faceavatar.graft_head.*` (P1 draft used these — wrong; the verb segment is `generate`/`graft`, matching trellis2's `generate`/`refine`/`project`).
2. **Notifications (P1 + P2):** single namespace `faceavatar.generate.progress/.artifact.created/.done/.error` for both ops (P0.5).
3. **HTTP routes (P2 rust + P3 web):** canonical routes are `/generate/start` and `/graft/start` (NOT `/generate_head/start` / `/graft_head/start`). P3 web already assumed `/graft/start` + `/generate/jobs` — correct, keep it. P2 must name its routes to match.
4. **Job kind column (P2 rust + P3 web):** storage column is `operation` (`'generate'`|`'graft'`); the DTO exposes it as JSON `kind` via serde rename. P3 web reads `job.kind`; P2 must add the serde rename so they align.
5. **graft body field (P2 + P3):** the graft request body field is `base_mesh` (snake_case, matching trellis2 refine's `mesh`). P3 web's `baseMeshRef` maps to body key `base_mesh`.
6. **Base-mesh source in the UI (P3):** primary source is **upload** (the user uploads their TRELLIS GLB) — boundary-clean, no host artifact-list dependency. Picking from faceavatar's own succeeded `generate` jobs is a secondary convenience. faceavatar never names trellis.
7. **Backends profile dir (P1 + P4):** `backends/fake/versions.yaml` + `backends/gb10/versions.yaml` (profile `gb10`, not `gb10-flash`).
8. **DAG view (P3):** dropping the copied `views/dag` + guidance machinery as dead code for this scaffold is fine; not required to keep.

---


---

## Phase P1 — Python worker (faceavatar_worker)

> **Scope:** the stdio JSON-RPC Python worker for `nexus.3d.faceavatar`. Mirrors
> `extensions/builtin/trellis2/worker/` in shape. This pass is **torch-free + fake-backend
> only** — the real Arc2Avatar GPU path is a stub (`TODO(gpu-spike)`).
>
> **Shared naming contract (other sections depend on these exact strings):**
> - Extension id: `nexus.3d.faceavatar`
> - Worker python package: `faceavatar_worker`; entrypoint `worker/src/faceavatar_worker/__main__.py`
> - Vendored method dir (GPU-deferred, gitignored placeholder): `worker/src/arc2avatar/`
> - RPC methods: `generate_head`, `graft_head`, `health`, `cancel`
> - Notifications: `generate.progress` / `generate.done` / `generate.error`
> - Backends: profiles `"fake"` and `"gb10"` (`backends/fake/versions.yaml`, `backends/gb10/versions.yaml`)
> - uv extras: `arc2avatar`, `rasterizer` (base deps cover the fake backend)
> - Outputs of both ops: `mesh_glb` (string path) + `metadata_json` (object)
> - Storage table the rust side owns: `ext_faceavatar__jobs` (not created here)
>
> **Frozen wire-method spelling (decision, recorded once, used everywhere):** the RPC method
> *constants* spell out the contract methods as `faceavatar.generate_head.start`,
> `faceavatar.generate_head.cancel`, `faceavatar.graft_head.start`, `faceavatar.graft_head.cancel`,
> `faceavatar.runtime.health`. This mirrors trellis2's `trellis2.generate.start` /
> `trellis2.generate.cancel` two-method-per-op shape exactly (the spec lists `generate_head`,
> `graft_head`, `health`, `cancel` as the logical methods; each op gets a `.start` + `.cancel`
> pair, and `cancel` is per-op). Notification constants are
> `faceavatar.generate.progress` / `.artifact.created` / `.done` / `.error` + `runtime.memory_stats`.
> The rust shim (other section) and any `versions.yaml` consumer must match these literals.
>
> **Run-everything command (used at the end of every task below):**
> ```bash
> cd extensions/builtin/faceavatar/worker && PYTHONPATH=src python -m pytest -q
> ```
> Expected at the end of P1: all tests PASS (green), zero `torch` import on the CI box.

---

### Task P1.0 — Mechanical copy + rename trellis2_worker → faceavatar_worker

This is a **purely mechanical 1:1 copy** of the skeleton modules that do NOT diverge in logic
(only identifier renames). The *divergent* modules (`params.py`, `pipeline_fake.py`,
`pipeline_arc2avatar.py`, `graft.py`, `metadata.py`, `__main__.py`, `rpc.py`, the backends, and
all tests) are rewritten in full in later tasks — do **not** copy those from trellis2.

**Files**
- Create (copied verbatim then renamed): `extensions/builtin/faceavatar/worker/src/faceavatar_worker/main.py`
- Create (copied verbatim then renamed): `extensions/builtin/faceavatar/worker/src/faceavatar_worker/glb.py`
- Create (copied verbatim then renamed): `extensions/builtin/faceavatar/worker/src/faceavatar_worker/cancel.py`
- Create (copied verbatim then renamed): `extensions/builtin/faceavatar/worker/src/faceavatar_worker/vram.py`
- Create (copied verbatim then renamed): `extensions/builtin/faceavatar/worker/src/faceavatar_worker/telemetry.py`
- Create (copied verbatim then renamed): `extensions/builtin/faceavatar/worker/src/faceavatar_worker/health.py`
- Create (copied verbatim then renamed): `extensions/builtin/faceavatar/worker/src/faceavatar_worker/preamble.py`
- Create (copied verbatim then renamed): `extensions/builtin/faceavatar/worker/src/faceavatar_worker/__init__.py`
- Create (new placeholder): `extensions/builtin/faceavatar/worker/src/arc2avatar/.gitkeep` (+ `.gitignore` rule)

- [ ] **Step 1: Copy the eight non-divergent skeleton modules with `cp`, into the new package dir.**
  ```bash
  cd extensions/builtin/faceavatar/worker 2>/dev/null || true
  SRC=extensions/builtin/trellis2/worker/src/trellis2_worker
  DST=extensions/builtin/faceavatar/worker/src/faceavatar_worker
  mkdir -p "$DST" extensions/builtin/faceavatar/worker/tests extensions/builtin/faceavatar/worker/src/arc2avatar
  for f in main.py glb.py cancel.py vram.py telemetry.py health.py preamble.py __init__.py; do
    cp "$SRC/$f" "$DST/$f"
  done
  ```
  These eight are the *generic runtime skeleton* — the only changes they need are identifier/string
  renames (Step 2), NO logic changes.

- [ ] **Step 2: Apply the rename map to the eight copied files.** Apply EVERY substitution below,
  in this order, across all eight files. (Use sed per-file or your editor; the list is exhaustive.)

  | From (trellis2) | To (faceavatar) | Appears in |
  |---|---|---|
  | `trellis2_worker` (package/import) | `faceavatar_worker` | all imports, docstrings |
  | `nexus.3d.trellis2` (target/runtime-id base) | `nexus.3d.faceavatar` | `telemetry._TARGET`, `main.handshake/health runtime_id` |
  | `nexus.3d.trellis2.{self.profile}` | `nexus.3d.faceavatar.{self.profile}` | `main._register_intrinsic` |
  | `TRELLIS2_WORKSPACE_DIR` | `FACEAVATAR_WORKSPACE_DIR` | (only in `pipeline_trellis2`; N/A to these 8 — verify zero hits) |
  | `TRELLIS2_VRAM_TRACE` | `FACEAVATAR_VRAM_TRACE` | `vram._trace_enabled` |
  | `TRELLIS2_TF32` | `FACEAVATAR_TF32` | `preamble.tf32_enabled` |
  | `TRELLIS2_DINOV3_MIRROR` | `FACEAVATAR_ARCFACE_MIRROR` | `preamble.use_dinov3_mirror` (renamed `use_arcface_mirror`, see Step 3) |
  | `NEXUS_3D_TRELLIS2_RUNTIME` | `NEXUS_3D_FACEAVATAR_RUNTIME` | (only `__main__`; rewritten in P1.5 — N/A here) |
  | `Methods.HEALTH = "trellis2.runtime.health"` | `"faceavatar.runtime.health"` | (only `rpc.py`; rewritten P1.3 — N/A here) |
  | docstring text "TRELLIS.2" / "trellis2" | "Arc2Avatar" / "faceavatar" | docstrings only (no behaviour) |

  After Step 2, `health.py` still references the trellis2 native-dep names — those get **fully
  rewritten** in Step 3 (health is a divergent module: faceavatar's native deps differ).

- [ ] **Step 3: Rewrite `preamble.py` and `health.py` bodies** (these two diverge — Arc2Avatar
  has different env knobs + native deps than TRELLIS). Replace the copied `preamble.py` with:

  ```python
  """Arc2Avatar / GB10 runtime preamble — env setup + gated-model workarounds.

  GPU-deferred: the real Arc2Avatar fit + FLAME rasterizer bring-up is a separate
  GPU session (see spec §8). This module only owns torch-free env knobs so the
  worker imports + health-probes cleanly on a torch-free box.

  Knobs:
    - PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True (set in __main__ too)
    - ArcFace/insightface is a gated download → optional redirect to a non-gated
      mirror, opt-in via env (production with a granted token uses the official repo).
    - FACEAVATAR_TF32: TF32 matmul on Blackwell/sm_121 (default on).

  Import-safe without torch: only os/env + optional filesystem edits.
  """
  from __future__ import annotations

  import os
  from pathlib import Path

  ARCFACE_OFFICIAL = "deepinsight/insightface"
  ARCFACE_MIRROR = "public-data/insightface"


  def apply_env() -> None:
      """Set the runtime env. Uses setdefault so an operator/host override wins."""
      os.environ.setdefault("PYTORCH_CUDA_ALLOC_CONF", "expandable_segments:True")
      os.environ.setdefault("OPENCV_IO_ENABLE_OPENEXR", "1")


  def use_arcface_mirror() -> bool:
      """The dev fallback (non-gated mirror) is opt-in via env so production with a
      granted token uses the official repo."""
      return os.environ.get("FACEAVATAR_ARCFACE_MIRROR", "") not in ("", "0", "false", "False")


  def arcface_model_id() -> str:
      return ARCFACE_MIRROR if use_arcface_mirror() else ARCFACE_OFFICIAL


  def tf32_enabled() -> bool:
      """TF32 matmul + cuDNN acceleration (Blackwell/sm_121). On by default.
      Set FACEAVATAR_TF32=0 (or false) to force strict fp32."""
      return os.environ.get("FACEAVATAR_TF32", "1") not in ("0", "false", "False")


  def redirect_arcface_in_cache(hf_home: str | None = None) -> list[str]:
      """When the mirror is requested, rewrite cached config json files so the
      face-recognition model resolves to the non-gated mirror. Returns patched
      paths. No-op (returns []) when the mirror is not requested or HF_HOME unset."""
      if not use_arcface_mirror():
          return []
      root = hf_home or os.environ.get("HF_HOME")
      if not root:
          return []
      patched: list[str] = []
      for cfg in Path(root).rglob("config.json"):
          text = cfg.read_text(encoding="utf-8")
          if ARCFACE_OFFICIAL in text:
              cfg.write_text(text.replace(ARCFACE_OFFICIAL, ARCFACE_MIRROR), encoding="utf-8")
              patched.append(str(cfg))
      return patched
  ```

  Replace the copied `health.py` with (faceavatar native deps = the Arc2Avatar/rasterizer stack):

  ```python
  """Per-native-dep runtime-health probe (gb10 backend).

  Records `{name, import_smoke, kernel_smoke, wheel_provenance, fallback_used}` for
  each native dependency of the Arc2Avatar GPU path (pytorch3d / nvdiffrast /
  insightface / flame_pytorch). A failed dep ⇒ profile reported NotSatisfied —
  never a crash.

  Every probe is exception-guarded so this module imports + runs with no torch.
  """
  from __future__ import annotations

  from typing import Any

  NATIVE_DEPS = ("pytorch3d", "nvdiffrast", "insightface", "flame_pytorch")


  def _wheel_provenance(module: Any) -> str:
      path = getattr(module, "__file__", None)
      return path or "unknown"


  def _import_smoke(name: str) -> tuple[bool, Any, str]:
      import importlib

      import_name = "nvdiffrast.torch" if name == "nvdiffrast" else name
      try:
          module = importlib.import_module(import_name)
          return True, module, ""
      except Exception as exc:
          return False, None, f"{type(exc).__name__}: {exc}"


  def _kernel_smoke(name: str, module: Any) -> bool:
      """Light callable/attribute presence check — proves the compiled extension
      loaded, not a full forward pass."""
      if module is None:
          return False
      try:
          if name == "nvdiffrast":
              import nvdiffrast.torch as nvt

              return hasattr(nvt, "RasterizeCudaContext") or hasattr(nvt, "rasterize")
          if name == "pytorch3d":
              return hasattr(module, "_C") or any(not a.startswith("__") for a in dir(module))
          if name == "insightface":
              return hasattr(module, "app") or hasattr(module, "__version__")
          if name == "flame_pytorch":
              return hasattr(module, "FLAME") or any(not a.startswith("__") for a in dir(module))
          return any(not attr.startswith("__") for attr in dir(module))
      except Exception:
          return False


  def probe_native_dep(name: str) -> dict[str, Any]:
      imported, module, err = _import_smoke(name)
      kernel_ok = _kernel_smoke(name, module) if imported else False
      record: dict[str, Any] = {
          "name": name,
          "import_smoke": imported,
          "kernel_smoke": kernel_ok,
          "wheel_provenance": _wheel_provenance(module) if imported else "missing",
          "fallback_used": False,
      }
      if err:
          record["error"] = err
      return record


  def probe_all_native_deps() -> list[dict[str, Any]]:
      return [probe_native_dep(name) for name in NATIVE_DEPS]


  def compute_cap() -> str:
      try:
          import torch

          if torch.cuda.is_available():
              major, minor = torch.cuda.get_device_capability()
              return f"{major}.{minor}"
      except Exception:
          pass
      return "0.0"


  def gpu_available() -> bool:
      try:
          import torch

          return bool(torch.cuda.is_available())
      except Exception:
          return False


  def build_health(profile: str) -> dict[str, Any]:
      """The detail block merged into the faceavatar.runtime.health response. A dep
      with a failed import/kernel smoke ⇒ profile_status NotSatisfied."""
      deps = probe_all_native_deps()
      all_ok = all(d["import_smoke"] and d["kernel_smoke"] for d in deps)
      cap = compute_cap()
      return {
          "profile_status": "Satisfied" if all_ok else "NotSatisfied",
          "compute_cap": cap,
          "native_sm121": cap == "12.1",
          "gpu_available": gpu_available(),
          "native_deps": deps,
      }
  ```

  Note: `health.py` no longer imports `preamble.attention_backend` (TRELLIS-specific). The copied
  `main.py` health handler does not reference attention backend, so nothing else changes.

- [ ] **Step 4: Set the package version + gitignore the vendored method dir.** Overwrite
  `src/faceavatar_worker/__init__.py`:
  ```python
  """Arc2Avatar identity-head + FLAME face-graft worker (nexus.3d.faceavatar)."""

  __version__ = "0.1.0"
  ```
  Create `src/arc2avatar/.gitkeep` (empty) so the dir exists, and add to
  `extensions/builtin/faceavatar/.gitignore`:
  ```gitignore
  # Vendored Arc2Avatar method code lands during the GPU spike (spec §8); keep the
  # dir present but its contents out of git until then.
  worker/src/arc2avatar/*
  !worker/src/arc2avatar/.gitkeep
  ```

- [ ] **Step 5: Sanity-check the copies import (no pytest yet — the package isn't whole).**
  ```bash
  cd extensions/builtin/faceavatar/worker
  PYTHONPATH=src python -c "import faceavatar_worker.main, faceavatar_worker.glb, faceavatar_worker.cancel, faceavatar_worker.vram, faceavatar_worker.telemetry, faceavatar_worker.health, faceavatar_worker.preamble; print('skeleton ok')"
  ```
  Expected: `skeleton ok` (no traceback). `main.py` imports `from .rpc import ...` — `rpc.py`
  does not exist yet, so this WILL fail at `faceavatar_worker.main` until P1.3. If it fails ONLY
  on a missing `.rpc` import, that's expected; if it fails on anything else, fix before moving on.
  (To verify the standalone modules now: `PYTHONPATH=src python -c "import faceavatar_worker.glb, faceavatar_worker.health, faceavatar_worker.preamble, faceavatar_worker.vram; print('ok')"` → `ok`.)

- [ ] **Step 6: Commit.**
  ```bash
  git add extensions/builtin/faceavatar/worker/src/faceavatar_worker/ extensions/builtin/faceavatar/worker/src/arc2avatar/.gitkeep extensions/builtin/faceavatar/.gitignore
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "feat(faceavatar): worker skeleton — copy+rename trellis2 runtime modules"
  ```

---

### Task P1.1 — `params.py` (GenerateHeadParams + GraftHeadParams, full code)

Mirrors trellis2's `params.py` validation style EXACTLY: a per-op `*Params` class with `__slots__`
+ `as_dict()`, free-function validators `validate_*_params(dict) -> Params`, the shared
`_require_str` / `_coerce_int` / `_coerce_float` helpers, fail-fast `ValueError` with the field
name in the message, and `output_path` as a required field (the rust shim always supplies it —
same as trellis2). Enum fields validate against a `VALID_*` tuple. `image`/`base_mesh` accept
aliases the same way trellis2 accepts `image`/`image_path`/`ref_image_path`.

**Files**
- Create: `extensions/builtin/faceavatar/worker/src/faceavatar_worker/params.py`
- Test: `extensions/builtin/faceavatar/worker/tests/test_params.py`

- [ ] **Step 1: Write `params.py` in full.**
  ```python
  """Operator input validation for faceavatar — torch-free.

  Two operators, mirroring trellis2/params.py shape exactly:
    - generate_head: photo → identity head/bust GLB
    - graft_head:    base_mesh GLB + photo → identity-grafted head GLB

  Both the fake and the real (gb10) backends validate through these same
  functions so the fake E2E exercises the identical input contract. Validators
  fail fast with the field name in the ValueError message. Params objects are
  immutable-by-convention: callers read fields, never mutate the source dict.
  """
  from __future__ import annotations

  from typing import Any

  # generate_head defaults / enums
  VALID_EXPRESSION = ("neutral", "source")
  DEFAULT_EXPRESSION = "neutral"
  VALID_CROP = ("bust", "head")
  DEFAULT_CROP = "bust"
  DEFAULT_TEXTURE = True

  # graft_head defaults / enums
  VALID_SEAM = ("neck", "hairline")
  DEFAULT_SEAM = "neck"
  DEFAULT_KEEP_HAIR = True
  VALID_ALIGN = ("landmark", "manual")
  DEFAULT_ALIGN = "landmark"
  DEFAULT_BLEND_RING = 0.25
  DEFAULT_TEXTURE_BLEND = True

  # shared
  VALID_RESIDENCY = ("low_vram", "balanced")
  DEFAULT_RESIDENCY = "balanced"
  DEFAULT_ARC_ITERS = 400  # Arc2Avatar per-image optimisation steps (latency knob)
  MAX_ARC_ITERS = 5000


  def _require_str(params: dict[str, Any], *keys: str) -> str:
      for key in keys:
          val = params.get(key)
          if isinstance(val, str) and val.strip():
              return val
      raise ValueError(f"one of {keys} is required and must be a non-empty string")


  def _coerce_int(value: Any, *, name: str, default: int, minimum: int = 1) -> int:
      if value is None:
          return default
      try:
          out = int(value)
      except (TypeError, ValueError):
          raise ValueError(f"{name} must be an integer")
      if out < minimum:
          raise ValueError(f"{name} must be >= {minimum}")
      return out


  def _coerce_opt_int(value: Any, *, name: str, minimum: int = 1, maximum: int) -> int | None:
      """Optional int. None (unset) stays None; otherwise clamp into [minimum, maximum]."""
      if value is None:
          return None
      try:
          out = int(value)
      except (TypeError, ValueError):
          raise ValueError(f"{name} must be an integer")
      return max(minimum, min(maximum, out))


  def _coerce_seed(value: Any) -> int | None:
      if value is None:
          return None
      try:
          return int(value)
      except (TypeError, ValueError):
          raise ValueError("seed must be an integer")


  def _coerce_unit_float(value: Any, *, name: str, default: float) -> float:
      if value is None:
          return default
      try:
          out = float(value)
      except (TypeError, ValueError):
          raise ValueError(f"{name} must be a number")
      return max(0.0, min(1.0, out))


  def _require_residency(params: dict[str, Any]) -> str:
      residency = params.get("residency", DEFAULT_RESIDENCY)
      if residency not in VALID_RESIDENCY:
          raise ValueError(f"residency must be one of {VALID_RESIDENCY}")
      return residency


  class GenerateHeadParams:
      """Validated, defaulted view of generate_head inputs. Immutable-by-convention."""

      __slots__ = (
          "image_path",
          "output_path",
          "seed",
          "expression",
          "texture",
          "crop",
          "arc_iters",
          "residency",
      )

      def __init__(self, **kw: Any) -> None:
          for name in self.__slots__:
              setattr(self, name, kw[name])

      def as_dict(self) -> dict[str, Any]:
          return {name: getattr(self, name) for name in self.__slots__}


  def validate_generate_head_params(params: dict[str, Any]) -> GenerateHeadParams:
      if not isinstance(params, dict):
          raise ValueError("params must be an object")

      image_path = _require_str(params, "image_path", "image", "ref_image_path")
      output_path = _require_str(params, "output_path")
      seed = _coerce_seed(params.get("seed"))

      expression = params.get("expression", DEFAULT_EXPRESSION)
      if expression not in VALID_EXPRESSION:
          raise ValueError(f"expression must be one of {VALID_EXPRESSION}")

      texture = bool(params.get("texture", DEFAULT_TEXTURE))

      crop = params.get("crop", DEFAULT_CROP)
      if crop not in VALID_CROP:
          raise ValueError(f"crop must be one of {VALID_CROP}")

      arc_iters = _coerce_opt_int(
          params.get("arc_iters"), name="arc_iters", minimum=1, maximum=MAX_ARC_ITERS
      )
      residency = _require_residency(params)

      return GenerateHeadParams(
          image_path=image_path,
          output_path=output_path,
          seed=seed,
          expression=expression,
          texture=texture,
          crop=crop,
          arc_iters=arc_iters,
          residency=residency,
      )


  class GraftHeadParams:
      """Validated, defaulted view of graft_head inputs. Immutable-by-convention."""

      __slots__ = (
          "base_mesh_path",
          "image_path",
          "output_path",
          "seed",
          "seam",
          "keep_hair",
          "blend_ring",
          "align",
          "texture_blend",
          "arc_iters",
          "residency",
      )

      def __init__(self, **kw: Any) -> None:
          for name in self.__slots__:
              setattr(self, name, kw[name])

      def as_dict(self) -> dict[str, Any]:
          return {name: getattr(self, name) for name in self.__slots__}


  def validate_graft_head_params(params: dict[str, Any]) -> GraftHeadParams:
      if not isinstance(params, dict):
          raise ValueError("params must be an object")

      base_mesh_path = _require_str(params, "base_mesh_path", "base_mesh", "mesh_path", "mesh")
      image_path = _require_str(params, "image_path", "image", "ref_image_path")
      output_path = _require_str(params, "output_path")
      seed = _coerce_seed(params.get("seed"))

      seam = params.get("seam", DEFAULT_SEAM)
      if seam not in VALID_SEAM:
          raise ValueError(f"seam must be one of {VALID_SEAM}")

      keep_hair = bool(params.get("keep_hair", DEFAULT_KEEP_HAIR))
      blend_ring = _coerce_unit_float(
          params.get("blend_ring"), name="blend_ring", default=DEFAULT_BLEND_RING
      )

      align = params.get("align", DEFAULT_ALIGN)
      if align not in VALID_ALIGN:
          raise ValueError(f"align must be one of {VALID_ALIGN}")

      texture_blend = bool(params.get("texture_blend", DEFAULT_TEXTURE_BLEND))
      arc_iters = _coerce_opt_int(
          params.get("arc_iters"), name="arc_iters", minimum=1, maximum=MAX_ARC_ITERS
      )
      residency = _require_residency(params)

      return GraftHeadParams(
          base_mesh_path=base_mesh_path,
          image_path=image_path,
          output_path=output_path,
          seed=seed,
          seam=seam,
          keep_hair=keep_hair,
          blend_ring=blend_ring,
          align=align,
          texture_blend=texture_blend,
          arc_iters=arc_iters,
          residency=residency,
      )
  ```

- [ ] **Step 2: Write `tests/test_params.py` in full.**
  ```python
  import pytest

  from faceavatar_worker.params import (
      DEFAULT_ARC_ITERS,
      DEFAULT_BLEND_RING,
      MAX_ARC_ITERS,
      validate_generate_head_params,
      validate_graft_head_params,
  )


  def _gen(**overrides) -> dict:
      base = {"image_path": "in.png", "output_path": "out.glb"}
      base.update(overrides)
      return base


  def test_generate_defaults_applied():
      v = validate_generate_head_params(_gen())
      assert v.image_path == "in.png"
      assert v.output_path == "out.glb"
      assert v.seed is None
      assert v.expression == "neutral"
      assert v.texture is True
      assert v.crop == "bust"
      assert v.arc_iters is None
      assert v.residency == "balanced"


  def test_generate_image_aliases_accepted():
      assert validate_generate_head_params({"image": "a.png", "output_path": "o.glb"}).image_path == "a.png"
      assert (
          validate_generate_head_params({"ref_image_path": "b.png", "output_path": "o.glb"}).image_path
          == "b.png"
      )


  def test_generate_missing_image_rejected():
      with pytest.raises(ValueError, match="image"):
          validate_generate_head_params({"output_path": "o.glb"})


  def test_generate_missing_output_rejected():
      with pytest.raises(ValueError, match="output_path"):
          validate_generate_head_params({"image_path": "in.png"})


  def test_generate_invalid_expression_rejected():
      with pytest.raises(ValueError, match="expression"):
          validate_generate_head_params(_gen(expression="angry"))


  def test_generate_expression_source_accepted():
      assert validate_generate_head_params(_gen(expression="source")).expression == "source"


  def test_generate_invalid_crop_rejected():
      with pytest.raises(ValueError, match="crop"):
          validate_generate_head_params(_gen(crop="torso"))


  def test_generate_crop_head_accepted():
      assert validate_generate_head_params(_gen(crop="head")).crop == "head"


  def test_generate_texture_coerced_to_bool():
      assert validate_generate_head_params(_gen(texture=0)).texture is False
      assert validate_generate_head_params(_gen(texture=1)).texture is True


  def test_generate_invalid_residency_rejected():
      with pytest.raises(ValueError, match="residency"):
          validate_generate_head_params(_gen(residency="hyper"))


  def test_generate_non_integer_seed_rejected():
      with pytest.raises(ValueError, match="seed"):
          validate_generate_head_params(_gen(seed="notanint"))


  def test_generate_arc_iters_clamped_to_max():
      assert validate_generate_head_params(_gen(arc_iters=MAX_ARC_ITERS * 2)).arc_iters == MAX_ARC_ITERS


  def test_generate_arc_iters_passed_through():
      assert validate_generate_head_params(_gen(arc_iters=120)).arc_iters == 120


  def test_generate_arc_iters_non_integer_rejected():
      with pytest.raises(ValueError, match="arc_iters"):
          validate_generate_head_params(_gen(arc_iters="slow"))


  def test_generate_params_dict_required():
      with pytest.raises(ValueError, match="object"):
          validate_generate_head_params("not-a-dict")  # type: ignore


  def _graft(**overrides) -> dict:
      base = {"base_mesh_path": "base.glb", "image_path": "in.png", "output_path": "out.glb"}
      base.update(overrides)
      return base


  def test_graft_defaults_applied():
      v = validate_graft_head_params(_graft())
      assert v.base_mesh_path == "base.glb"
      assert v.image_path == "in.png"
      assert v.output_path == "out.glb"
      assert v.seed is None
      assert v.seam == "neck"
      assert v.keep_hair is True
      assert v.blend_ring == DEFAULT_BLEND_RING
      assert v.align == "landmark"
      assert v.texture_blend is True
      assert v.arc_iters is None
      assert v.residency == "balanced"


  def test_graft_base_mesh_aliases_accepted():
      assert validate_graft_head_params(
          {"base_mesh": "a.glb", "image_path": "i.png", "output_path": "o.glb"}
      ).base_mesh_path == "a.glb"
      assert validate_graft_head_params(
          {"mesh_path": "b.glb", "image_path": "i.png", "output_path": "o.glb"}
      ).base_mesh_path == "b.glb"
      assert validate_graft_head_params(
          {"mesh": "c.glb", "image_path": "i.png", "output_path": "o.glb"}
      ).base_mesh_path == "c.glb"


  def test_graft_missing_base_mesh_rejected():
      with pytest.raises(ValueError, match="base_mesh"):
          validate_graft_head_params({"image_path": "i.png", "output_path": "o.glb"})


  def test_graft_missing_image_rejected():
      with pytest.raises(ValueError, match="image"):
          validate_graft_head_params({"base_mesh_path": "b.glb", "output_path": "o.glb"})


  def test_graft_missing_output_rejected():
      with pytest.raises(ValueError, match="output_path"):
          validate_graft_head_params({"base_mesh_path": "b.glb", "image_path": "i.png"})


  def test_graft_invalid_seam_rejected():
      with pytest.raises(ValueError, match="seam"):
          validate_graft_head_params(_graft(seam="ear"))


  def test_graft_seam_hairline_accepted():
      assert validate_graft_head_params(_graft(seam="hairline")).seam == "hairline"


  def test_graft_invalid_align_rejected():
      with pytest.raises(ValueError, match="align"):
          validate_graft_head_params(_graft(align="auto"))


  def test_graft_align_manual_accepted():
      assert validate_graft_head_params(_graft(align="manual")).align == "manual"


  def test_graft_keep_hair_coerced_to_bool():
      assert validate_graft_head_params(_graft(keep_hair=0)).keep_hair is False
      assert validate_graft_head_params(_graft(keep_hair=1)).keep_hair is True


  def test_graft_texture_blend_coerced_to_bool():
      assert validate_graft_head_params(_graft(texture_blend=0)).texture_blend is False


  def test_graft_blend_ring_clamped_to_unit_interval():
      assert validate_graft_head_params(_graft(blend_ring=5.0)).blend_ring == 1.0
      assert validate_graft_head_params(_graft(blend_ring=-2.0)).blend_ring == 0.0


  def test_graft_blend_ring_passed_through():
      assert validate_graft_head_params(_graft(blend_ring=0.5)).blend_ring == 0.5


  def test_graft_blend_ring_non_numeric_rejected():
      with pytest.raises(ValueError, match="blend_ring"):
          validate_graft_head_params(_graft(blend_ring="wide"))


  def test_graft_invalid_residency_rejected():
      with pytest.raises(ValueError, match="residency"):
          validate_graft_head_params(_graft(residency="hyper"))


  def test_graft_arc_iters_clamped_to_max():
      assert validate_graft_head_params(_graft(arc_iters=MAX_ARC_ITERS * 3)).arc_iters == MAX_ARC_ITERS


  def test_graft_params_dict_required():
      with pytest.raises(ValueError, match="object"):
          validate_graft_head_params("not-a-dict")  # type: ignore
  ```

- [ ] **Step 3: Run params tests in isolation.**
  ```bash
  cd extensions/builtin/faceavatar/worker
  PYTHONPATH=src python -m pytest tests/test_params.py -q
  ```
  Expected: all PASS (≈30 tests, no failures). `params.py` imports nothing but stdlib `typing`.

- [ ] **Step 4: Commit.**
  ```bash
  git add extensions/builtin/faceavatar/worker/src/faceavatar_worker/params.py extensions/builtin/faceavatar/worker/tests/test_params.py
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "feat(faceavatar): worker params — GenerateHeadParams + GraftHeadParams with fail-fast validation"
  ```

---

### Task P1.2 — `metadata.py` (full code; diverges from trellis2)

trellis2's `build_metadata` hardcodes `models.{trellis, dinov3}`. faceavatar's identity stack is
FLAME + ArcFace + Arc2Avatar, so the metadata `models` block and the model-id constants change.
Everything else (the frozen shape: `attention_backend`, `compute_cap`, `native_sm121`,
`stage_timings`, `mesh`, `fallbacks`, `profile`, `perf`) is preserved 1:1 so the rust shim + web
see the same schema as trellis2.

**Files**
- Create: `extensions/builtin/faceavatar/worker/src/faceavatar_worker/metadata.py`
- Test: `extensions/builtin/faceavatar/worker/tests/test_metadata.py`

- [ ] **Step 1: Write `metadata.py` in full.**
  ```python
  """metadata_json builder — single source of truth for the frozen metadata shape.

  Both backends call build_metadata so the host/shim/web see an identical schema
  regardless of profile (only the values differ). Shape matches trellis2's
  build_metadata 1:1 except the `models` block (FLAME/ArcFace/Arc2Avatar).
  """
  from __future__ import annotations

  from typing import Any

  MODEL_FLAME = "FLAME-2020"
  MODEL_ARCFACE = "deepinsight/insightface"
  MODEL_ARC2AVATAR = "Arc2Avatar"


  def build_metadata(
      *,
      profile: str,
      operator: str,
      attention_backend: str,
      compute_cap: str,
      native_sm121: bool,
      load_s: float,
      run_s: float,
      vertices: int,
      faces: int,
      fallbacks: list[str],
      flame_model: str = MODEL_FLAME,
      arcface_model: str = MODEL_ARCFACE,
      arc2avatar_model: str = MODEL_ARC2AVATAR,
      residency: str = "balanced",
      tf32: bool = True,
      extra: dict[str, Any] | None = None,
  ) -> dict[str, Any]:
      meta: dict[str, Any] = {
          "operator": operator,
          "attention_backend": attention_backend,
          "compute_cap": compute_cap,
          "native_sm121": native_sm121,
          "stage_timings": {"load_s": round(load_s, 3), "run_s": round(run_s, 3)},
          "mesh": {"vertices": int(vertices), "faces": int(faces)},
          "fallbacks": list(fallbacks),
          "profile": profile,
          "models": {
              "flame": flame_model,
              "arcface": arcface_model,
              "arc2avatar": arc2avatar_model,
          },
          "perf": {"residency": residency, "tf32": bool(tf32)},
      }
      if extra:
          meta.update(extra)
      return meta
  ```
  (`operator` distinguishes a `generate_head` artifact from a `graft_head` one; `extra` lets the
  graft fake carry seam/align facts into metadata without a second builder.)

- [ ] **Step 2: Write `tests/test_metadata.py` in full.**
  ```python
  from faceavatar_worker.metadata import (
      MODEL_ARC2AVATAR,
      MODEL_ARCFACE,
      MODEL_FLAME,
      build_metadata,
  )


  def _build(**overrides):
      base = dict(
          profile="fake",
          operator="generate_head",
          attention_backend="none",
          compute_cap="0.0",
          native_sm121=False,
          load_s=0.0,
          run_s=0.0,
          vertices=3,
          faces=1,
          fallbacks=[],
      )
      base.update(overrides)
      return build_metadata(**base)


  def test_metadata_has_frozen_keys():
      meta = _build()
      for key in (
          "operator",
          "attention_backend",
          "compute_cap",
          "native_sm121",
          "stage_timings",
          "mesh",
          "fallbacks",
          "profile",
          "models",
          "perf",
      ):
          assert key in meta, key


  def test_metadata_models_block_is_identity_stack():
      meta = _build()
      assert meta["models"]["flame"] == MODEL_FLAME
      assert meta["models"]["arcface"] == MODEL_ARCFACE
      assert meta["models"]["arc2avatar"] == MODEL_ARC2AVATAR


  def test_metadata_stage_timings_rounded():
      meta = _build(load_s=1.23456, run_s=9.87654)
      assert meta["stage_timings"]["load_s"] == 1.235
      assert meta["stage_timings"]["run_s"] == 9.877


  def test_metadata_operator_threaded_through():
      assert _build(operator="graft_head")["operator"] == "graft_head"


  def test_metadata_extra_merged():
      meta = _build(extra={"seam": "neck", "align": "landmark"})
      assert meta["seam"] == "neck"
      assert meta["align"] == "landmark"


  def test_metadata_perf_block():
      meta = _build(residency="low_vram", tf32=False)
      assert meta["perf"] == {"residency": "low_vram", "tf32": False}
  ```

- [ ] **Step 3: Run metadata tests.**
  ```bash
  cd extensions/builtin/faceavatar/worker
  PYTHONPATH=src python -m pytest tests/test_metadata.py -q
  ```
  Expected: all PASS.

- [ ] **Step 4: Commit.**
  ```bash
  git add extensions/builtin/faceavatar/worker/src/faceavatar_worker/metadata.py extensions/builtin/faceavatar/worker/tests/test_metadata.py
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "feat(faceavatar): worker metadata builder — FLAME/ArcFace/Arc2Avatar identity stack"
  ```

---

### Task P1.3 — `rpc.py` (frozen method/notification/error constants, full code)

Mirrors trellis2's `rpc.py` framing module byte-for-byte EXCEPT the literal strings: faceavatar
gets a `.start`/`.cancel` pair per op (`generate_head`, `graft_head`) plus the shared health
constant, and the notification names use the `faceavatar.generate.*` family. The framing helpers
(`parse_request`, `ok_response`, `error_response`, `notification`, `JsonRpcRequest`) and error
codes are identical to trellis2's.

**Files**
- Create: `extensions/builtin/faceavatar/worker/src/faceavatar_worker/rpc.py`
- Test: `extensions/builtin/faceavatar/worker/tests/test_rpc.py`

- [ ] **Step 1: Write `rpc.py` in full.**
  ```python
  """JSON-RPC 2.0 framing + frozen method names + error codes for the faceavatar worker.

  Method/notification names and error codes are the frozen scaffold contract
  (spec §3); the Rust shim and web must match these literals exactly. Each
  logical op (generate_head, graft_head) is a `.start` + `.cancel` pair, mirroring
  trellis2's `trellis2.generate.start`/`.cancel` shape.
  """
  from __future__ import annotations

  import json
  from dataclasses import dataclass
  from typing import Any


  class Methods:
      HEALTH = "faceavatar.runtime.health"
      GENERATE_HEAD_START = "faceavatar.generate_head.start"
      GENERATE_HEAD_CANCEL = "faceavatar.generate_head.cancel"
      GRAFT_HEAD_START = "faceavatar.graft_head.start"
      GRAFT_HEAD_CANCEL = "faceavatar.graft_head.cancel"


  class Notifications:
      PROGRESS = "faceavatar.generate.progress"
      ARTIFACT_CREATED = "faceavatar.generate.artifact.created"
      DONE = "faceavatar.generate.done"
      ERROR = "faceavatar.generate.error"
      MEMORY_STATS = "runtime.memory_stats"


  class ErrorCodes:
      PARSE_ERROR = -32700
      INVALID_REQUEST = -32600
      METHOD_NOT_FOUND = -32601
      INVALID_PARAMS = -32602
      INTERNAL_ERROR = -32603

      GPU_NOT_SUPPORTED = -32100
      MODEL_MISSING = -32101
      GENERATION_FAILED = -32102
      CANCELLED = -32103


  @dataclass
  class JsonRpcRequest:
      id: str | int | None
      method: str
      params: dict[str, Any] | list[Any] | None


  def parse_request(line: str) -> JsonRpcRequest:
      obj = json.loads(line)
      if obj.get("jsonrpc") != "2.0":
          raise ValueError("missing jsonrpc=2.0")
      return JsonRpcRequest(id=obj.get("id"), method=obj["method"], params=obj.get("params"))


  def ok_response(request_id: Any, result: Any) -> str:
      return json.dumps({"jsonrpc": "2.0", "id": request_id, "result": result}) + "\n"


  def error_response(request_id: Any, code: int, message: str, data: Any = None) -> str:
      payload: dict[str, Any] = {"code": code, "message": message}
      if data is not None:
          payload["data"] = data
      return json.dumps({"jsonrpc": "2.0", "id": request_id, "error": payload}) + "\n"


  def notification(method: str, params: dict[str, Any]) -> str:
      return json.dumps({"jsonrpc": "2.0", "method": method, "params": params}) + "\n"
  ```

- [ ] **Step 2: Update `main.py`'s `Methods.HEALTH` registration.** The copied `main.py` registers
  `Methods.HEALTH` in `_register_intrinsic` (line ~146 in trellis2). After the P1.0 rename it now
  imports `from .rpc import (..., Methods, ...)` and registers `Methods.HEALTH` — which P1.3 sets
  to `"faceavatar.runtime.health"`. No edit needed beyond confirming the import resolves; verify:
  ```bash
  cd extensions/builtin/faceavatar/worker
  PYTHONPATH=src python -c "from faceavatar_worker.main import Worker; w=Worker(profile='fake'); print('faceavatar.runtime.health' in w._handlers, 'handshake' in w._handlers, 'runtime.release_memory' in w._handlers)"
  ```
  Expected: `True True True`.

- [ ] **Step 3: Write `tests/test_rpc.py` in full.**
  ```python
  import json

  import pytest

  from faceavatar_worker.rpc import (
      ErrorCodes,
      Methods,
      Notifications,
      error_response,
      notification,
      ok_response,
      parse_request,
  )


  def test_frozen_method_names():
      assert Methods.HEALTH == "faceavatar.runtime.health"
      assert Methods.GENERATE_HEAD_START == "faceavatar.generate_head.start"
      assert Methods.GENERATE_HEAD_CANCEL == "faceavatar.generate_head.cancel"
      assert Methods.GRAFT_HEAD_START == "faceavatar.graft_head.start"
      assert Methods.GRAFT_HEAD_CANCEL == "faceavatar.graft_head.cancel"


  def test_frozen_notification_names():
      assert Notifications.PROGRESS == "faceavatar.generate.progress"
      assert Notifications.DONE == "faceavatar.generate.done"
      assert Notifications.ERROR == "faceavatar.generate.error"
      assert Notifications.ARTIFACT_CREATED == "faceavatar.generate.artifact.created"


  def test_frozen_error_codes():
      assert ErrorCodes.GPU_NOT_SUPPORTED == -32100
      assert ErrorCodes.MODEL_MISSING == -32101
      assert ErrorCodes.GENERATION_FAILED == -32102
      assert ErrorCodes.CANCELLED == -32103


  def test_parse_request_requires_jsonrpc_2():
      req = parse_request('{"jsonrpc":"2.0","id":1,"method":"handshake","params":{}}')
      assert req.id == 1 and req.method == "handshake"
      with pytest.raises(ValueError):
          parse_request('{"id":1,"method":"x"}')


  def test_response_framing_is_newline_terminated():
      assert ok_response(1, {"a": 1}).endswith("\n")
      assert error_response(1, -32100, "boom").endswith("\n")
      assert notification("faceavatar.generate.progress", {"s": 1}).endswith("\n")


  def test_error_response_carries_code_and_optional_data():
      parsed = json.loads(error_response(7, ErrorCodes.CANCELLED, "cancelled", {"x": 1}))
      assert parsed["error"]["code"] == -32103
      assert parsed["error"]["data"] == {"x": 1}
      no_data = json.loads(error_response(7, ErrorCodes.CANCELLED, "cancelled"))
      assert "data" not in no_data["error"]
  ```

- [ ] **Step 4: Run rpc + the (now-importable) skeleton tests.**
  ```bash
  cd extensions/builtin/faceavatar/worker
  PYTHONPATH=src python -m pytest tests/test_rpc.py -q
  ```
  Expected: all PASS.

- [ ] **Step 5: Commit.**
  ```bash
  git add extensions/builtin/faceavatar/worker/src/faceavatar_worker/rpc.py extensions/builtin/faceavatar/worker/tests/test_rpc.py
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "feat(faceavatar): worker rpc — frozen generate_head/graft_head method + notification contract"
  ```

---

### Task P1.4 — `pipeline_fake.py` (deterministic fake for BOTH ops, full code)

Mirrors trellis2's `pipeline_fake.py` structure exactly: per-op `*_fake_e2e(params, emit, cancel_event)`
async coroutines that validate via the shared `params` module, emit the same ordered
`progress → artifact.created → memory_stats → done` notification sequence, write a byte-valid GLB
via the copied `glb.write_minimal_glb`, and a `register_fake_handlers(worker)` that wires
`.start` + `.cancel` for each op. **Torch-free + byte-deterministic** — the fake never reads the
input image, and `graft_head` reads only the *path* of `base_mesh` (echoes it into metadata),
never the bytes, so output is deterministic regardless of base-mesh content.

Divergences from trellis2's fake (intentional):
- Stage lists are faceavatar-shaped (`generate_head`: preprocess → arcface → flame_fit → arc2avatar → mesh → texture → glb; `graft_head`: load_base → arcface → flame_fit → align → cut → weld → blend → glb).
- Steps are driven by `arc_iters` (the latency knob), defaulting via the params module when unset.
- `graft_head` echoes the resolved `base_mesh_path` into metadata `extra` (proves the base mesh flowed through) and emits an extra `done`-payload field `base_mesh`.
- Result payload uses `mesh_glb` (string path) as the canonical output key (the spec's contract) **in addition** to trellis2's `output_path` for shim parity.

**Files**
- Create: `extensions/builtin/faceavatar/worker/src/faceavatar_worker/pipeline_fake.py`
- Test: `extensions/builtin/faceavatar/worker/tests/test_pipeline_fake.py` (GLB byte-validity)
- Test: `extensions/builtin/faceavatar/worker/tests/test_fake_e2e.py` (both ops end-to-end)

- [ ] **Step 1: Write `pipeline_fake.py` in full.**
  ```python
  """No-GPU fake pipeline for offline E2E + protocol verification (both ops).

  Drives the same operator input contract as the real Arc2Avatar/graft pipeline
  (validates via the shared `params` module), emits the same
  `faceavatar.generate.progress` stage/step notifications, then writes a
  byte-valid minimal GLB plus metadata of the real shape. ZERO torch, zero
  kernels, zero GPU — safe to import + run on Windows/CI.

  Byte-deterministic: the fake never reads input image bytes, and graft_head reads
  only the base_mesh PATH (echoed into metadata), never its bytes — so the output
  GLB is identical regardless of inputs. This makes the rust shim, web UI, params
  validation, and storage fully testable offline.
  """
  from __future__ import annotations

  import threading
  from pathlib import Path
  from typing import Any, Callable

  from .cancel import GenerationCancelled
  from .glb import write_minimal_glb
  from .metadata import build_metadata
  from .params import (
      DEFAULT_ARC_ITERS,
      GenerateHeadParams,
      GraftHeadParams,
      validate_generate_head_params,
      validate_graft_head_params,
  )
  from .rpc import Methods, Notifications

  # generate_head stage chain. (name, stepped?) — the single stepped stage is the
  # Arc2Avatar per-image optimisation loop, driven by arc_iters.
  GENERATE_STAGES: tuple[tuple[str, bool], ...] = (
      ("preprocess", False),
      ("arcface", False),
      ("flame_fit", False),
      ("arc2avatar", True),
      ("mesh", False),
      ("texture", False),
      ("glb", False),
  )

  # graft_head stage chain — no Arc2Avatar optimisation loop is re-run for the
  # graft scaffold; the (single) stepped stage is the weld iteration.
  GRAFT_STAGES: tuple[tuple[str, bool], ...] = (
      ("load_base", False),
      ("arcface", False),
      ("flame_fit", False),
      ("align", False),
      ("cut", False),
      ("weld", True),
      ("blend", False),
      ("glb", False),
  )

  # Deterministic, small fixed weld-step count for the fake (independent of inputs).
  FAKE_WELD_STEPS = 4


  def _arc_iters(arc_iters: int | None) -> int:
      return arc_iters if arc_iters is not None else DEFAULT_ARC_ITERS


  async def _emit_stage_chain(
      stages: tuple[tuple[str, bool], ...],
      step_counts: dict[str, int],
      total_steps: int,
      emit: Callable[[str, dict[str, Any]], Any],
      cancel_event: threading.Event | None,
  ) -> None:
      """Emit the start frame then one progress frame per stage (stepped stages emit
      one frame per step). Raises GenerationCancelled if the flag is set."""
      completed = 0
      await emit(
          Notifications.PROGRESS,
          {"stage": "start", "step": 0, "total": total_steps, "profile": "fake"},
      )
      for stage_name, stepped in stages:
          if stepped:
              count = step_counts[stage_name]
              for step_idx in range(count):
                  if cancel_event is not None and cancel_event.is_set():
                      raise GenerationCancelled()
                  completed += 1
                  await emit(
                      Notifications.PROGRESS,
                      {
                          "stage": stage_name,
                          "step": step_idx + 1,
                          "total": count,
                          "overall": round(completed / total_steps, 4),
                      },
                  )
          else:
              if cancel_event is not None and cancel_event.is_set():
                  raise GenerationCancelled()
              await emit(
                  Notifications.PROGRESS,
                  {
                      "stage": stage_name,
                      "step": 0,
                      "total": 0,
                      "overall": round(completed / total_steps, 4),
                  },
              )


  async def _finish(
      glb_path: Path,
      vertices: int,
      faces: int,
      metadata: dict[str, Any],
      emit: Callable[[str, dict[str, Any]], Any],
      done_extra: dict[str, Any],
  ) -> dict[str, Any]:
      glb_bytes = glb_path.stat().st_size
      await emit(
          Notifications.ARTIFACT_CREATED,
          {
              "role": "mesh.glb",
              "output_path": str(glb_path),
              "bytes": glb_bytes,
              "mime_type": "model/gltf-binary",
          },
      )
      await emit(
          Notifications.MEMORY_STATS,
          {"peak_vram_bytes": 0, "free_vram_bytes": 0, "device": "cpu"},
      )
      result = {
          "status": "ok",
          "profile": "fake",
          "output_path": str(glb_path),
          "mesh_glb": str(glb_path),
          "bytes": glb_bytes,
          "mesh": {"vertices": vertices, "faces": faces},
          "metadata_json": metadata,
      }
      done_payload = {"output_path": str(glb_path), "bytes": glb_bytes, "profile": "fake"}
      done_payload.update(done_extra)
      await emit(Notifications.DONE, done_payload)
      return result


  async def generate_head_fake_e2e(
      params: dict[str, Any],
      emit: Callable[[str, dict[str, Any]], Any],
      cancel_event: threading.Event | None = None,
  ) -> dict[str, Any]:
      validated = validate_generate_head_params(params or {})
      output_path = Path(validated.output_path)

      arc_steps = _arc_iters(validated.arc_iters)
      step_counts = {"arc2avatar": arc_steps}
      total_steps = max(arc_steps, 1)

      await _emit_stage_chain(GENERATE_STAGES, step_counts, total_steps, emit, cancel_event)

      glb_path, vertices, faces = write_minimal_glb(output_path)
      metadata = build_metadata(
          profile="fake",
          operator="generate_head",
          attention_backend="none",
          compute_cap="0.0",
          native_sm121=False,
          load_s=0.0,
          run_s=0.0,
          vertices=vertices,
          faces=faces,
          fallbacks=[],
          residency=validated.residency,
          tf32=False,
          extra={
              "expression": validated.expression,
              "crop": validated.crop,
              "texture": validated.texture,
              "arc_iters": arc_steps,
          },
      )
      return await _finish(glb_path, vertices, faces, metadata, emit, done_extra={})


  async def graft_head_fake_e2e(
      params: dict[str, Any],
      emit: Callable[[str, dict[str, Any]], Any],
      cancel_event: threading.Event | None = None,
  ) -> dict[str, Any]:
      validated = validate_graft_head_params(params or {})
      output_path = Path(validated.output_path)

      step_counts = {"weld": FAKE_WELD_STEPS}
      total_steps = max(FAKE_WELD_STEPS, 1)

      await _emit_stage_chain(GRAFT_STAGES, step_counts, total_steps, emit, cancel_event)

      glb_path, vertices, faces = write_minimal_glb(output_path)
      metadata = build_metadata(
          profile="fake",
          operator="graft_head",
          attention_backend="none",
          compute_cap="0.0",
          native_sm121=False,
          load_s=0.0,
          run_s=0.0,
          vertices=vertices,
          faces=faces,
          fallbacks=[],
          residency=validated.residency,
          tf32=False,
          extra={
              "base_mesh": validated.base_mesh_path,
              "seam": validated.seam,
              "keep_hair": validated.keep_hair,
              "blend_ring": validated.blend_ring,
              "align": validated.align,
              "texture_blend": validated.texture_blend,
          },
      )
      return await _finish(
          glb_path, vertices, faces, metadata, emit, done_extra={"base_mesh": validated.base_mesh_path}
      )


  def register_fake_handlers(worker: Any) -> None:
      generate_cancel_event = threading.Event()
      graft_cancel_event = threading.Event()

      async def _generate_start(params: dict[str, Any]) -> dict[str, Any]:
          generate_cancel_event.clear()

          async def _emit(method: str, payload: dict[str, Any]) -> None:
              await worker.emit_notification(method, payload)

          return await generate_head_fake_e2e(
              params or {}, _emit, cancel_event=generate_cancel_event
          )

      async def _generate_cancel(_params: Any) -> dict[str, Any]:
          generate_cancel_event.set()
          return {"cancelled": True}

      async def _graft_start(params: dict[str, Any]) -> dict[str, Any]:
          graft_cancel_event.clear()

          async def _emit(method: str, payload: dict[str, Any]) -> None:
              await worker.emit_notification(method, payload)

          return await graft_head_fake_e2e(params or {}, _emit, cancel_event=graft_cancel_event)

      async def _graft_cancel(_params: Any) -> dict[str, Any]:
          graft_cancel_event.set()
          return {"cancelled": True}

      worker.register(Methods.GENERATE_HEAD_START, _generate_start)
      worker.register(Methods.GENERATE_HEAD_CANCEL, _generate_cancel)
      worker.register(Methods.GRAFT_HEAD_START, _graft_start)
      worker.register(Methods.GRAFT_HEAD_CANCEL, _graft_cancel)


  __all__ = [
      "generate_head_fake_e2e",
      "graft_head_fake_e2e",
      "register_fake_handlers",
      "GENERATE_STAGES",
      "GRAFT_STAGES",
  ]
  ```

- [ ] **Step 2: Write `tests/test_pipeline_fake.py` in full** (GLB byte-validity — the copied
  `glb.write_minimal_glb` is reused unchanged, so this mirrors trellis2's test).
  ```python
  import struct
  from pathlib import Path

  from faceavatar_worker.glb import write_minimal_glb


  def test_write_minimal_glb_is_byte_valid(tmp_path: Path):
      out = tmp_path / "fake.glb"
      path, verts, faces = write_minimal_glb(out)

      assert path.exists() and path.stat().st_size > 0
      assert verts == 3
      assert faces == 1

      data = out.read_bytes()
      magic, version, total = struct.unpack_from("<III", data, 0)
      assert magic == 0x46546C67  # b"glTF"
      assert version == 2
      assert total == len(data)
      assert data[:4] == b"glTF"


  def test_glb_json_chunk_parses(tmp_path: Path):
      import json

      out = tmp_path / "parse.glb"
      write_minimal_glb(out)
      data = out.read_bytes()

      json_len, json_type = struct.unpack_from("<II", data, 12)
      assert json_type == 0x4E4F534A  # b"JSON"
      json_bytes = data[20 : 20 + json_len]
      gltf = json.loads(json_bytes.decode("utf-8").rstrip())
      assert gltf["asset"]["version"] == "2.0"
      assert gltf["meshes"][0]["primitives"][0]["mode"] == 4
  ```

- [ ] **Step 3: Write `tests/test_fake_e2e.py` in full** (both ops, driving through the registered
  handlers exactly like trellis2's fake E2E; the `_drive` helper monkeypatches
  `worker.emit_notification`).
  ```python
  import asyncio
  import threading
  from pathlib import Path

  import pytest

  from faceavatar_worker.cancel import GenerationCancelled
  from faceavatar_worker.main import Worker
  from faceavatar_worker.pipeline_fake import (
      generate_head_fake_e2e,
      graft_head_fake_e2e,
      register_fake_handlers,
  )
  from faceavatar_worker.rpc import Methods, Notifications


  def _drive(tmp_path: Path, method: str, params: dict):
      worker = Worker(profile="fake")
      notes: list[tuple[str, dict]] = []

      async def _capture(m: str, payload: dict):
          notes.append((m, payload))

      worker.emit_notification = _capture  # type: ignore
      register_fake_handlers(worker)
      handler = worker._handlers[method]
      result = asyncio.new_event_loop().run_until_complete(handler(params))
      return result, notes


  def _gen_params(tmp_path: Path, **overrides) -> dict:
      out = tmp_path / "gen" / "head.glb"
      params = {
          "image_path": "x.png",
          "output_path": str(out),
          "seed": 42,
          "expression": "neutral",
          "crop": "bust",
          "texture": True,
          "arc_iters": 5,
          "residency": "balanced",
      }
      params.update(overrides)
      return params


  def _graft_params(tmp_path: Path, **overrides) -> dict:
      out = tmp_path / "graft" / "head.glb"
      params = {
          "base_mesh_path": "base.glb",
          "image_path": "x.png",
          "output_path": str(out),
          "seed": 7,
          "seam": "neck",
          "keep_hair": True,
          "blend_ring": 0.3,
          "align": "landmark",
          "texture_blend": True,
          "residency": "balanced",
      }
      params.update(overrides)
      return params


  # --- generate_head ---


  def test_fake_generate_head_produces_glb_and_metadata(tmp_path: Path):
      result, _ = _drive(tmp_path, Methods.GENERATE_HEAD_START, _gen_params(tmp_path))

      out = Path(result["output_path"])
      assert out.exists() and out.stat().st_size > 0
      assert out.read_bytes()[:4] == b"glTF"

      assert result["status"] == "ok"
      assert result["profile"] == "fake"
      assert result["mesh_glb"] == result["output_path"]
      assert result["mesh"]["vertices"] == 3
      assert result["mesh"]["faces"] == 1

      meta = result["metadata_json"]
      for key in ("operator", "stage_timings", "mesh", "fallbacks", "profile", "models", "perf"):
          assert key in meta, key
      assert meta["operator"] == "generate_head"
      assert meta["models"]["flame"] == "FLAME-2020"
      assert meta["expression"] == "neutral"
      assert meta["crop"] == "bust"
      assert meta["arc_iters"] == 5


  def test_fake_generate_head_emits_ordered_progress_then_done(tmp_path: Path):
      _, notes = _drive(tmp_path, Methods.GENERATE_HEAD_START, _gen_params(tmp_path))
      methods = [m for m, _ in notes]

      assert methods[0] == Notifications.PROGRESS
      assert methods[-1] == Notifications.DONE
      assert Notifications.ARTIFACT_CREATED in methods

      stages = [p["stage"] for m, p in notes if m == Notifications.PROGRESS]
      assert stages[0] == "start"
      for expected in ("preprocess", "arcface", "flame_fit", "arc2avatar", "mesh", "texture", "glb"):
          assert expected in stages, expected


  def test_fake_generate_head_arc_iters_drives_step_count(tmp_path: Path):
      _, notes = _drive(tmp_path, Methods.GENERATE_HEAD_START, _gen_params(tmp_path, arc_iters=9))
      arc = [p for m, p in notes if m == Notifications.PROGRESS and p["stage"] == "arc2avatar"]
      assert len(arc) == 9
      assert [p["step"] for p in arc] == list(range(1, 10))


  def test_fake_generate_head_artifact_is_gltf_binary_mime(tmp_path: Path):
      _, notes = _drive(tmp_path, Methods.GENERATE_HEAD_START, _gen_params(tmp_path))
      artifact = next(p for m, p in notes if m == Notifications.ARTIFACT_CREATED)
      assert artifact["mime_type"] == "model/gltf-binary"
      assert artifact["role"] == "mesh.glb"


  def test_fake_generate_head_memory_stats_between_artifact_and_done(tmp_path: Path):
      _, notes = _drive(tmp_path, Methods.GENERATE_HEAD_START, _gen_params(tmp_path))
      methods = [m for m, _ in notes]
      art_idx = methods.index(Notifications.ARTIFACT_CREATED)
      mem_idx = methods.index(Notifications.MEMORY_STATS)
      assert art_idx < mem_idx < methods.index(Notifications.DONE)


  def test_fake_generate_head_cancels_and_writes_no_glb(tmp_path: Path):
      params = _gen_params(tmp_path)
      notes: list[tuple[str, dict]] = []

      async def _emit(m: str, p: dict) -> None:
          notes.append((m, p))

      cancel_event = threading.Event()
      cancel_event.set()

      with pytest.raises(GenerationCancelled):
          asyncio.new_event_loop().run_until_complete(
              generate_head_fake_e2e(params, _emit, cancel_event=cancel_event)
          )

      assert not Path(params["output_path"]).exists()
      assert Notifications.DONE not in [m for m, _ in notes]


  # --- graft_head ---


  def test_fake_graft_head_produces_glb_and_echoes_base_mesh(tmp_path: Path):
      result, notes = _drive(tmp_path, Methods.GRAFT_HEAD_START, _graft_params(tmp_path))

      out = Path(result["output_path"])
      assert out.exists() and out.read_bytes()[:4] == b"glTF"
      assert result["status"] == "ok"
      assert result["mesh_glb"] == result["output_path"]

      meta = result["metadata_json"]
      assert meta["operator"] == "graft_head"
      assert meta["base_mesh"] == "base.glb"
      assert meta["seam"] == "neck"
      assert meta["align"] == "landmark"
      assert meta["keep_hair"] is True
      assert meta["texture_blend"] is True

      done = next(p for m, p in notes if m == Notifications.DONE)
      assert done["base_mesh"] == "base.glb"


  def test_fake_graft_head_emits_ordered_progress_then_done(tmp_path: Path):
      _, notes = _drive(tmp_path, Methods.GRAFT_HEAD_START, _graft_params(tmp_path))
      methods = [m for m, _ in notes]

      assert methods[0] == Notifications.PROGRESS
      assert methods[-1] == Notifications.DONE
      assert Notifications.ARTIFACT_CREATED in methods

      stages = [p["stage"] for m, p in notes if m == Notifications.PROGRESS]
      assert stages[0] == "start"
      for expected in ("load_base", "arcface", "flame_fit", "align", "cut", "weld", "blend", "glb"):
          assert expected in stages, expected


  def test_fake_graft_head_weld_step_count_is_deterministic(tmp_path: Path):
      _, notes = _drive(tmp_path, Methods.GRAFT_HEAD_START, _graft_params(tmp_path))
      weld = [p for m, p in notes if m == Notifications.PROGRESS and p["stage"] == "weld"]
      assert len(weld) == 4


  def test_fake_graft_head_is_byte_deterministic_regardless_of_base_mesh(tmp_path: Path):
      r1, _ = _drive(tmp_path, Methods.GRAFT_HEAD_START, _graft_params(tmp_path, base_mesh_path="a.glb"))
      out2 = tmp_path / "graft2" / "head.glb"
      r2, _ = _drive(
          tmp_path,
          Methods.GRAFT_HEAD_START,
          _graft_params(tmp_path, base_mesh_path="totally-different.glb", output_path=str(out2)),
      )
      assert Path(r1["output_path"]).read_bytes() == Path(r2["output_path"]).read_bytes()


  def test_fake_graft_head_cancels_and_writes_no_glb(tmp_path: Path):
      params = _graft_params(tmp_path)
      notes: list[tuple[str, dict]] = []

      async def _emit(m: str, p: dict) -> None:
          notes.append((m, p))

      cancel_event = threading.Event()
      cancel_event.set()

      with pytest.raises(GenerationCancelled):
          asyncio.new_event_loop().run_until_complete(
              graft_head_fake_e2e(params, _emit, cancel_event=cancel_event)
          )

      assert not Path(params["output_path"]).exists()
      assert Notifications.DONE not in [m for m, _ in notes]


  def test_fake_both_ops_use_same_validators_as_real(tmp_path: Path):
      from faceavatar_worker.params import (
          validate_generate_head_params,
          validate_graft_head_params,
      )

      validate_generate_head_params(_gen_params(tmp_path))
      validate_graft_head_params(_graft_params(tmp_path))
  ```

- [ ] **Step 4: Run the fake-pipeline tests.**
  ```bash
  cd extensions/builtin/faceavatar/worker
  PYTHONPATH=src python -m pytest tests/test_pipeline_fake.py tests/test_fake_e2e.py -q
  ```
  Expected: all PASS. No `torch` imported.

- [ ] **Step 5: Commit.**
  ```bash
  git add extensions/builtin/faceavatar/worker/src/faceavatar_worker/pipeline_fake.py extensions/builtin/faceavatar/worker/tests/test_pipeline_fake.py extensions/builtin/faceavatar/worker/tests/test_fake_e2e.py
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "feat(faceavatar): deterministic fake backend for generate_head + graft_head"
  ```

---

### Task P1.5 — `__main__.py` entrypoint + profile dispatch (full code; diverges from trellis2)

Mirrors trellis2's `__main__.py`: `_hijack_stdout()` fd-1 isolation copied verbatim, `cli()` reads
the profile env var, registers the fake handlers for `profile == "fake"`, lazy-imports the real
handler module for `profile == "gb10"`. Divergences: env var `NEXUS_3D_FACEAVATAR_RUNTIME`, profile
literal `"gb10"` (not `"gb10-flash"`), target string `nexus.3d.faceavatar`, and it imports
`register_arc2avatar_handlers` from `pipeline_arc2avatar` (the P1.6 stub).

**Files**
- Create: `extensions/builtin/faceavatar/worker/src/faceavatar_worker/__main__.py`
- Test: `extensions/builtin/faceavatar/worker/tests/test_entrypoint_handshake.py`
- Test: `extensions/builtin/faceavatar/worker/tests/test_stdout_isolation.py`
- Test: `extensions/builtin/faceavatar/worker/tests/test_release_memory.py`

- [ ] **Step 1: Write `__main__.py` in full.**
  ```python
  from __future__ import annotations

  import asyncio
  import os
  import sys


  def _hijack_stdout() -> None:
      """Isolate the JSON-RPC wire (fd 1) from every subprocess.

      The host lease reads newline-delimited JSON from the worker's stdout (fd 1).
      A child process (or a chatty native kernel) inheriting fd 1 can print bytes
      there and corrupt the NDJSON frame — an oversize line trips the host framer's
      cap and the lease reports the worker "crashed".

      We duplicate fd 1 to a private fd for the RPC writer, then redirect fd 1 (and
      Python-level stdout) to stderr, so subprocess/kernel output can never reach
      the wire. Falls back to a Python-level rebind if the OS dup is unavailable.
      """
      try:
          rpc_fd = os.dup(1)
          os.dup2(2, 1)
          sys.__nexus_jsonrpc_stdout__ = os.fdopen(rpc_fd, "w", encoding="utf-8", buffering=1)
      except OSError:
          sys.__nexus_jsonrpc_stdout__ = sys.stdout
      sys.stdout = sys.stderr
      if hasattr(sys.stderr, "reconfigure"):
          sys.stderr.reconfigure(line_buffering=True)
      if hasattr(sys.__nexus_jsonrpc_stdout__, "reconfigure"):
          sys.__nexus_jsonrpc_stdout__.reconfigure(line_buffering=True)


  def cli() -> int:
      os.environ.setdefault("PYTORCH_CUDA_ALLOC_CONF", "expandable_segments:True")
      _hijack_stdout()
      from .main import Worker
      from .pipeline_fake import register_fake_handlers

      profile = os.environ.get("NEXUS_3D_FACEAVATAR_RUNTIME", "fake")
      if profile != "fake":
          try:
              import torch  # noqa: F401
          except ImportError as e:
              print(
                  '{"level":"warn","target":"nexus.3d.faceavatar",'
                  '"event":"pre_import_failed","error":"' + str(e) + '"}',
                  file=sys.stderr,
                  flush=True,
              )

      worker = Worker(profile=profile)
      if profile == "fake":
          register_fake_handlers(worker)
      elif profile == "gb10":
          try:
              from .pipeline_arc2avatar import register_arc2avatar_handlers
          except ImportError as e:
              worker.logger.error("pipeline import failed", profile=profile, error=str(e))
              return 2
          register_arc2avatar_handlers(worker)
      else:
          worker.logger.error("unknown profile", profile=profile)
          return 2
      return asyncio.run(worker.run())


  if __name__ == "__main__":
      raise SystemExit(cli())
  ```

- [ ] **Step 2: Write `tests/test_entrypoint_handshake.py` in full.**
  ```python
  import json
  import os
  import subprocess
  import sys
  from pathlib import Path

  WORKER = Path(__file__).resolve().parents[1] / "src"


  def _spawn(method: str, req_id: int):
      env = {**os.environ, "PYTHONPATH": str(WORKER), "NEXUS_3D_FACEAVATAR_RUNTIME": "fake"}
      p = subprocess.Popen(
          [sys.executable, "-m", "faceavatar_worker"],
          stdin=subprocess.PIPE,
          stdout=subprocess.PIPE,
          stderr=subprocess.DEVNULL,
          text=True,
          env=env,
      )
      out, _ = p.communicate(
          '{"jsonrpc":"2.0","id":%d,"method":"%s","params":{}}\n' % (req_id, method),
          timeout=30,
      )
      line = [l for l in out.splitlines() if l.strip()][0]
      return json.loads(line)["result"]


  def test_subprocess_handshake_roundtrip():
      result = _spawn("handshake", 1)
      assert result["runtime_id"] == "nexus.3d.faceavatar.fake"


  def test_subprocess_health_returns_ready():
      result = _spawn("faceavatar.runtime.health", 2)
      assert result["status"] == "ready"
      assert result["runtime_id"] == "nexus.3d.faceavatar.fake"
  ```

- [ ] **Step 3: Write `tests/test_stdout_isolation.py` in full** (copy trellis2's verbatim except
  the import path).
  ```python
  """fd-1 isolation: subprocess/raw output must never reach the JSON-RPC wire.

  After `_hijack_stdout`, fd 1 is stderr and only the stashed RPC handle reaches
  stdout — the same crash-prevention seam trellis2/svi2-pro use.
  """
  import os
  import subprocess
  import sys
  from pathlib import Path

  WORKER = Path(__file__).resolve().parents[1] / "src"


  def _run(snippet: str) -> subprocess.CompletedProcess:
      env = {**os.environ, "PYTHONPATH": str(WORKER)}
      return subprocess.run(
          [sys.executable, "-c", snippet],
          capture_output=True,
          text=True,
          env=env,
          timeout=30,
      )


  def test_raw_fd1_write_goes_to_stderr_not_rpc_wire():
      snippet = (
          "import os,sys;"
          "from faceavatar_worker.__main__ import _hijack_stdout;"
          "_hijack_stdout();"
          "os.write(1, b'CONTAMINATION\\n');"
          "sys.__nexus_jsonrpc_stdout__.write('RPCLINE\\n');"
          "sys.__nexus_jsonrpc_stdout__.flush()"
      )
      p = _run(snippet)
      assert "RPCLINE" in p.stdout, f"rpc wire lost its frame: {p.stdout!r}"
      assert "CONTAMINATION" not in p.stdout, f"raw fd1 leaked into wire: {p.stdout!r}"
      assert "CONTAMINATION" in p.stderr, f"redirected output missing from stderr: {p.stderr!r}"


  def test_child_process_stdout_isolated_from_rpc_wire():
      if sys.platform == "win32":
          import pytest

          pytest.skip("child fd-1 inheritance is POSIX; worker runs on Linux")
      snippet = (
          "import os,sys;"
          "from faceavatar_worker.__main__ import _hijack_stdout;"
          "_hijack_stdout();"
          "os.system('echo CONTAMINATION');"
          "sys.__nexus_jsonrpc_stdout__.write('RPCLINE\\n');"
          "sys.__nexus_jsonrpc_stdout__.flush()"
      )
      p = _run(snippet)
      assert "RPCLINE" in p.stdout, f"rpc wire lost its frame: {p.stdout!r}"
      assert "CONTAMINATION" not in p.stdout, f"child leaked into wire: {p.stdout!r}"
  ```

- [ ] **Step 4: Write `tests/test_release_memory.py` in full** (copy trellis2's, rename method).
  ```python
  import asyncio

  from faceavatar_worker.main import Worker, base_release_memory


  def test_base_release_memory_torch_free_returns_zeros():
      stats = base_release_memory()
      assert stats == {"vram_used_mb": 0, "vram_total_mb": 0, "freed_mb": 0}


  def test_release_memory_handler_registered_and_callable():
      worker = Worker(profile="fake")
      handler = worker._handlers["runtime.release_memory"]
      stats = asyncio.new_event_loop().run_until_complete(handler(None))
      assert set(stats) == {"vram_used_mb", "vram_total_mb", "freed_mb"}


  def test_intrinsic_methods_registered():
      worker = Worker(profile="fake")
      for method in ("handshake", "faceavatar.runtime.health", "shutdown", "runtime.release_memory"):
          assert method in worker._handlers
  ```

- [ ] **Step 5: Run the entrypoint/isolation/release tests.** `pipeline_arc2avatar` does not exist
  yet, but `cli()` only imports it for `profile == "gb10"`; the fake-profile subprocess tests do
  not touch it. Run:
  ```bash
  cd extensions/builtin/faceavatar/worker
  PYTHONPATH=src python -m pytest tests/test_entrypoint_handshake.py tests/test_stdout_isolation.py tests/test_release_memory.py -q
  ```
  Expected: all PASS (the POSIX-only child-isolation test SKIPs on Windows).

- [ ] **Step 6: Commit.**
  ```bash
  git add extensions/builtin/faceavatar/worker/src/faceavatar_worker/__main__.py extensions/builtin/faceavatar/worker/tests/test_entrypoint_handshake.py extensions/builtin/faceavatar/worker/tests/test_stdout_isolation.py extensions/builtin/faceavatar/worker/tests/test_release_memory.py
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "feat(faceavatar): worker entrypoint — fd-1 isolation + fake/gb10 profile dispatch"
  ```

---

### Task P1.6 — GPU stubs: `pipeline_arc2avatar.py` + `graft.py` (full stub code)

Both modules MUST import cleanly on a torch-free box (so the host can load them for handler wiring
and `health.py` can be referenced), and every real-work entry raises a clear
`TODO(gpu-spike)` error. The docstrings describe the real algorithm from spec §4 so the GPU-spike
author has the contract in front of them. The stub `register_arc2avatar_handlers(worker)` wires the
same `.start`/`.cancel` methods as the fake (so the wire surface is identical), but each `.start`
raises `WorkerError(GENERATION_FAILED, "GPU path not wired — TODO(gpu-spike)")` — preserving the
frozen error contract. The torch-free import guarantee is the same trick trellis2 uses: **zero
top-level torch/kernel imports**; all heavy imports are deferred inside the (unreachable, raising)
run functions.

**Files**
- Create: `extensions/builtin/faceavatar/worker/src/faceavatar_worker/pipeline_arc2avatar.py`
- Create: `extensions/builtin/faceavatar/worker/src/faceavatar_worker/graft.py`
- Test: `extensions/builtin/faceavatar/worker/tests/test_torch_free_imports.py`
- Test: `extensions/builtin/faceavatar/worker/tests/test_gpu_stub_raises.py`

- [ ] **Step 1: Write `graft.py` in full** (the FLAME→base-mesh weld + texture-blend stub).
  ```python
  """FLAME identity face-shell → base-mesh weld + texture blend — STUB.

  TODO(gpu-spike): real seam-weld + texture-blend math (spec §4). NOT wired in the
  scaffold pass; the fake backend (pipeline_fake.graft_head_fake_e2e) produces a
  deterministic placeholder GLB so the rust shim, web UI, params, and storage are
  testable offline.

  Real algorithm (design intent — implement during the GPU spike):
    1. Arc2Avatar fit on the photo → FLAME identity head: canonical topology,
       known landmarks, known neck ring, ArcFace-optimised to the person; real
       photo back-projected as texture.
    2. Load the base_mesh GLB (the opaque input artifact, e.g. a TRELLIS output).
    3. Align the FLAME head to the base head via landmarks — scale by inter-pupil
       distance / neck-ring diameter, orient via landmark correspondence.
       (align="manual" exposes a fallback transform supplied from the UI.)
    4. Cut the base head at `seam` (neck or hairline) and weld the FLAME
       face-shell: boundary stitch + Laplacian blend over `blend_ring`.
    5. Keep the base mesh's hair/back/body when `keep_hair` — the base owns the
       hallucinated remainder, FLAME owns the identity face.
    6. Blend textures across the seam (`texture_blend`) so the two generators'
       albedo match.
    7. Export the fused GLB + metadata.

  ALL torch/pytorch3d/nvdiffrast/insightface imports MUST stay lazy (inside the
  run function) so this module imports cleanly on a torch-free box.
  """
  from __future__ import annotations

  import threading
  from typing import Any, Callable

  from .main import WorkerError
  from .params import GraftHeadParams, validate_graft_head_params
  from .rpc import ErrorCodes

  GPU_SPIKE_MESSAGE = "GPU path not wired — TODO(gpu-spike)"


  def graft_real(
      params: dict[str, Any],
      emit_sync: Callable[[str, dict[str, Any]], None],
      cancel_event: threading.Event,
  ) -> dict[str, Any]:
      """Synchronous (would run under asyncio.to_thread). Validates the inputs so
      the contract surface is exercised, then raises until the GPU spike wires the
      real FLAME→base-mesh weld + texture blend (see module docstring, spec §4)."""
      validated: GraftHeadParams = validate_graft_head_params(params or {})
      _ = validated  # contract validated; real weld is deferred
      raise WorkerError(ErrorCodes.GENERATION_FAILED, GPU_SPIKE_MESSAGE)


  __all__ = ["graft_real", "GPU_SPIKE_MESSAGE"]
  ```

- [ ] **Step 2: Write `pipeline_arc2avatar.py` in full** (the real generate_head stub + the
  handler registration that wires both ops to raising stubs).
  ```python
  """Real Arc2Avatar identity-head pipeline (gb10 backend) — STUB.

  TODO(gpu-spike): real Arc2Avatar per-image fit + FLAME head export (spec §4 step
  1) and the graft weld (graft.graft_real). NOT wired in the scaffold pass.

  Real generate_head algorithm (design intent — implement during the GPU spike):
    preprocess (face crop per `crop`) → ArcFace identity embedding (insightface) →
    FLAME shape/expression fit (`expression`=neutral|source) → Arc2Avatar per-image
    optimisation for `arc_iters` steps (gaussian-splat / rasteriser) → mesh
    extraction → optional photo back-projection texture (`texture`) →
    export identity head/bust GLB + metadata.

  Honest ceiling (spec §1): recognizable frontal-to-three-quarter bust; unseen
  geometry is hallucinated. Per-image optimisation is minutes/photo — `arc_iters`
  is the latency knob.

  ALL torch/pytorch3d/nvdiffrast/insightface/flame imports MUST stay lazy (inside
  the run functions) so this module imports cleanly on a torch-free box for handler
  wiring + health probing.
  """
  from __future__ import annotations

  import asyncio
  import threading
  from typing import Any, Callable

  from .cancel import GenerationCancelled
  from .graft import GPU_SPIKE_MESSAGE, graft_real
  from .main import WorkerError
  from .params import GenerateHeadParams, validate_generate_head_params
  from .rpc import ErrorCodes, Methods, Notifications


  def generate_head_real(
      params: dict[str, Any],
      emit_sync: Callable[[str, dict[str, Any]], None],
      cancel_event: threading.Event,
  ) -> dict[str, Any]:
      """Synchronous (would run under asyncio.to_thread). Validates the inputs so
      the contract surface is exercised, then raises until the GPU spike wires the
      real Arc2Avatar fit (see module docstring, spec §4 step 1)."""
      validated: GenerateHeadParams = validate_generate_head_params(params or {})
      _ = validated  # contract validated; real fit is deferred
      raise WorkerError(ErrorCodes.GENERATION_FAILED, GPU_SPIKE_MESSAGE)


  def register_arc2avatar_handlers(worker: Any) -> None:
      """Wire the SAME .start/.cancel surface as the fake backend so the wire
      contract is identical — but every .start raises the GPU-spike error until the
      real pipeline lands. health_fn reports per-dep status (NotSatisfied on a
      torch-free box)."""
      generate_cancel_event = threading.Event()
      graft_cancel_event = threading.Event()

      async def _generate_start(params: dict[str, Any]) -> dict[str, Any]:
          generate_cancel_event.clear()

          def _emit_sync(method: str, payload: dict[str, Any]) -> None:
              worker.notify_from_thread(method, payload)

          try:
              return await asyncio.to_thread(
                  generate_head_real, params or {}, _emit_sync, generate_cancel_event
              )
          except GenerationCancelled:
              raise WorkerError(ErrorCodes.CANCELLED, "generation cancelled")

      async def _generate_cancel(_params: Any) -> dict[str, Any]:
          generate_cancel_event.set()
          return {"cancelled": True}

      async def _graft_start(params: dict[str, Any]) -> dict[str, Any]:
          graft_cancel_event.clear()

          def _emit_sync(method: str, payload: dict[str, Any]) -> None:
              worker.notify_from_thread(method, payload)

          try:
              return await asyncio.to_thread(
                  graft_real, params or {}, _emit_sync, graft_cancel_event
              )
          except GenerationCancelled:
              raise WorkerError(ErrorCodes.CANCELLED, "graft cancelled")

      async def _graft_cancel(_params: Any) -> dict[str, Any]:
          graft_cancel_event.set()
          return {"cancelled": True}

      from .health import build_health

      worker.health_fn = lambda: build_health(worker.profile)
      worker.register(Methods.GENERATE_HEAD_START, _generate_start)
      worker.register(Methods.GENERATE_HEAD_CANCEL, _generate_cancel)
      worker.register(Methods.GRAFT_HEAD_START, _graft_start)
      worker.register(Methods.GRAFT_HEAD_CANCEL, _graft_cancel)


  __all__ = [
      "generate_head_real",
      "register_arc2avatar_handlers",
      "GPU_SPIKE_MESSAGE",
  ]
  ```
  Note: `Notifications` is imported for parity with trellis2's real module (the GPU author emits
  progress through it). It is referenced in `__all__`-adjacent docstrings only for now; if a linter
  flags it unused, keep it (the GPU spike will use it) or drop the import — either is acceptable
  since this is a stub. (Prefer keeping it; the spike author expects it present.)

- [ ] **Step 3: Write `tests/test_torch_free_imports.py` in full** (mirrors trellis2's, with
  faceavatar's native-dep names + both stub modules).
  ```python
  """The fake backend + the GPU stub modules + health probe MUST all import and
  behave on a torch-free box. Verified by importing in-process (this CI box has no
  torch) and asserting the guarded probes return safe values."""
  import importlib


  def test_pipeline_fake_imports_without_torch():
      mod = importlib.import_module("faceavatar_worker.pipeline_fake")
      assert hasattr(mod, "generate_head_fake_e2e")
      assert hasattr(mod, "graft_head_fake_e2e")


  def test_arc2avatar_stub_imports_without_torch():
      # All torch/kernel imports are lazy — the module body must import on a
      # torch-free box so the host can load it for handler wiring.
      mod = importlib.import_module("faceavatar_worker.pipeline_arc2avatar")
      assert hasattr(mod, "register_arc2avatar_handlers")
      assert hasattr(mod, "generate_head_real")


  def test_graft_stub_imports_without_torch():
      mod = importlib.import_module("faceavatar_worker.graft")
      assert hasattr(mod, "graft_real")


  def test_glb_writer_has_no_torch_import():
      import sys

      sys.modules.pop("torch", None)
      importlib.import_module("faceavatar_worker.glb")
      assert "torch" not in sys.modules


  def test_health_probe_torch_free_reports_not_satisfied():
      from faceavatar_worker.health import build_health

      h = build_health("gb10")
      assert h["profile_status"] == "NotSatisfied"
      assert h["gpu_available"] is False
      assert h["compute_cap"] == "0.0"
      names = {d["name"] for d in h["native_deps"]}
      assert names == {"pytorch3d", "nvdiffrast", "insightface", "flame_pytorch"}
      for dep in h["native_deps"]:
          assert dep["import_smoke"] is False
          assert dep["kernel_smoke"] is False
          assert dep["wheel_provenance"] == "missing"


  def test_health_probe_never_raises():
      from faceavatar_worker.health import probe_all_native_deps

      deps = probe_all_native_deps()
      assert len(deps) == 4
      for d in deps:
          assert set(d) >= {
              "name",
              "import_smoke",
              "kernel_smoke",
              "wheel_provenance",
              "fallback_used",
          }
  ```

- [ ] **Step 4: Write `tests/test_gpu_stub_raises.py` in full** (the stub contract: validates then
  raises the GPU-spike error; mirrors trellis2's `test_real_pipeline_units` early-raise pattern).
  ```python
  """Torch-free unit coverage for the GPU stubs. The real fit/weld can't run here
  (no torch); these assert the stubs validate the contract then raise the
  TODO(gpu-spike) error with the frozen GENERATION_FAILED code, and that the gb10
  handler surface registers the same methods as the fake backend."""
  import threading

  import pytest

  from faceavatar_worker.graft import GPU_SPIKE_MESSAGE, graft_real
  from faceavatar_worker.main import Worker, WorkerError
  from faceavatar_worker.pipeline_arc2avatar import (
      generate_head_real,
      register_arc2avatar_handlers,
  )
  from faceavatar_worker.rpc import ErrorCodes, Methods


  def test_generate_head_real_validates_then_raises_gpu_spike():
      params = {"image_path": "in.png", "output_path": "o.glb"}
      with pytest.raises(WorkerError) as exc:
          generate_head_real(params, lambda *a: None, threading.Event())
      assert exc.value.code == ErrorCodes.GENERATION_FAILED
      assert exc.value.args[0] == GPU_SPIKE_MESSAGE


  def test_generate_head_real_still_fails_fast_on_bad_params():
      with pytest.raises(ValueError, match="image"):
          generate_head_real({"output_path": "o.glb"}, lambda *a: None, threading.Event())


  def test_graft_real_validates_then_raises_gpu_spike():
      params = {"base_mesh_path": "b.glb", "image_path": "in.png", "output_path": "o.glb"}
      with pytest.raises(WorkerError) as exc:
          graft_real(params, lambda *a: None, threading.Event())
      assert exc.value.code == ErrorCodes.GENERATION_FAILED
      assert exc.value.args[0] == GPU_SPIKE_MESSAGE


  def test_graft_real_still_fails_fast_on_bad_params():
      with pytest.raises(ValueError, match="base_mesh"):
          graft_real({"image_path": "in.png", "output_path": "o.glb"}, lambda *a: None, threading.Event())


  def test_gb10_handlers_register_same_surface_as_fake():
      worker = Worker(profile="gb10")
      register_arc2avatar_handlers(worker)
      for method in (
          Methods.GENERATE_HEAD_START,
          Methods.GENERATE_HEAD_CANCEL,
          Methods.GRAFT_HEAD_START,
          Methods.GRAFT_HEAD_CANCEL,
      ):
          assert method in worker._handlers
      assert worker.health_fn is not None
  ```

- [ ] **Step 5: Run the stub + torch-free tests.**
  ```bash
  cd extensions/builtin/faceavatar/worker
  PYTHONPATH=src python -m pytest tests/test_torch_free_imports.py tests/test_gpu_stub_raises.py -q
  ```
  Expected: all PASS, and `torch` never imports (the box has no torch).

- [ ] **Step 6: Commit.**
  ```bash
  git add extensions/builtin/faceavatar/worker/src/faceavatar_worker/pipeline_arc2avatar.py extensions/builtin/faceavatar/worker/src/faceavatar_worker/graft.py extensions/builtin/faceavatar/worker/tests/test_torch_free_imports.py extensions/builtin/faceavatar/worker/tests/test_gpu_stub_raises.py
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "feat(faceavatar): GPU stubs (pipeline_arc2avatar + graft) — validate then TODO(gpu-spike)"
  ```

---

### Task P1.7 — `pyproject.toml` (full file; deps mirror trellis2 base, torch-free)

Mirrors trellis2's `pyproject.toml`: hatchling build, `requires-python = ">=3.12,<3.13"`, torch-free
base deps (`pillow`, `numpy`, `huggingface_hub`), an optional torch/cuda stack and a vendored-wheel
lane gated by aarch64 markers, the `test` extra, the pytorch-cu132 index, and the `[tool.uv]`
environments/override block. Divergences vs trellis2 (show the diffs):
- `[project].name` / `description` / `[project.scripts]` renamed to faceavatar.
- Extras renamed: trellis2's `[trellis]` + `[flash]` → faceavatar's `[arc2avatar]` + `[rasterizer]` (per the naming contract). `arc2avatar` carries the torch/insightface/flame stack; `rasterizer` carries pytorch3d + nvdiffrast (the GPU-deferred rasteriser wheels).
- `[tool.hatch.build.targets.wheel].packages` lists `src/faceavatar_worker` + `src/arc2avatar` (the vendored method dir, populated during the GPU spike).
- Vendored-wheel paths under `[tool.uv.sources]` point at faceavatar's eventual `binaries/linux-aarch64/` wheels (pytorch3d, nvdiffrast). These are GPU-spike artifacts — listed so the lock resolves on aarch64, marked optional via the extra, and **never pulled on the torch-free CI box** (the base install + `[test]` is all CI needs).

**Files**
- Create: `extensions/builtin/faceavatar/worker/pyproject.toml`
- Create: `extensions/builtin/faceavatar/worker/README.md`

- [ ] **Step 1: Write `pyproject.toml` in full.**
  ```toml
  [project]
  name = "nexus-3d-faceavatar-worker"
  version = "0.1.0"
  description = "Arc2Avatar identity-head + FLAME face-graft worker for nexus.3d.faceavatar. Stdio JSON-RPC. FLAME + ArcFace single-photo identity head, FLAME→base-mesh graft. fake (no-GPU) mode for CI; gb10 (GB10/Blackwell sm_121) real path is GPU-deferred. Non-commercial model license (FLAME/Arc2Avatar)."
  readme = "README.md"
  requires-python = ">=3.12,<3.13"
  license = { text = "MIT" }

  # Base deps cover the torch-free `fake` backend (pure-stdlib GLB + JSON-RPC).
  # The real torch/identity/rasteriser stack lives in the [arc2avatar]/[rasterizer]
  # extras below (GPU-deferred — see spec §8).
  dependencies = [
    "pillow>=10.0",
    "numpy>=1.26,<3.0",
    "huggingface_hub>=0.26",
  ]

  [project.optional-dependencies]
  # Identity stack: torch 2.12/cu132 + insightface (ArcFace) + FLAME. GPU-deferred.
  arc2avatar = [
    "torch>=2.12",
    "torchvision>=0.27",
    "safetensors>=0.4",
    "einops>=0.8",
    "scipy>=1.13",
    "opencv-python-headless>=4.10",
    "trimesh>=4.4",
    "imageio>=2.37",
    "tqdm>=4.66",
    "insightface>=0.7",
    "onnxruntime>=1.18",
    "chumpy>=0.70",
    # Build tools for the no-isolation CUDA-ext compiles (rasterizer extra).
    "setuptools>=70",
    "wheel>=0.43",
    "ninja>=1.11",
  ]
  # Differentiable rasteriser stack (vendored sm_121 wheels, GB10 only). GPU-deferred.
  rasterizer = [
    "pytorch3d ; sys_platform == 'linux' and platform_machine == 'aarch64'",
    "nvdiffrast ; sys_platform == 'linux' and platform_machine == 'aarch64'",
  ]
  test = [
    "pytest>=8.0",
    "pytest-asyncio>=0.23",
    "pyyaml>=6.0",
  ]

  [project.scripts]
  nexus-3d-faceavatar-worker = "faceavatar_worker.__main__:cli"

  [build-system]
  requires = ["hatchling"]
  build-backend = "hatchling.build"

  # Vendored Arc2Avatar method code (`src/arc2avatar/`) is packaged so `import
  # arc2avatar` resolves in the venv. Populated during the GPU spike (gitignored now).
  [tool.hatch.build.targets.wheel]
  packages = ["src/faceavatar_worker", "src/arc2avatar"]

  [tool.hatch.metadata]
  allow-direct-references = true

  # Vendored aarch64/sm_121 rasteriser wheels (built on GB10, torch 2.12/cu132).
  # pytorch3d/nvdiffrast aren't reliably on PyPI for this arch → vendored.
  [[tool.uv.index]]
  name = "pytorch-cu132"
  url = "https://download.pytorch.org/whl/cu132"
  explicit = true

  # GB10-only real stack: resolve the lock for that env alone.
  [tool.uv]
  environments = ["sys_platform == 'linux' and platform_machine == 'aarch64'"]

  [tool.uv.sources]
  torch = [{ index = "pytorch-cu132" }]
  torchvision = [{ index = "pytorch-cu132" }]
  pytorch3d = [
    { path = "../../../../binaries/linux-aarch64/pytorch3d-0.7.8-cp312-cp312-linux_aarch64.whl", marker = "sys_platform == 'linux' and platform_machine == 'aarch64' and python_version == '3.12'" },
  ]
  nvdiffrast = [
    { path = "../../../../binaries/linux-aarch64/nvdiffrast-0.4.0-cp312-cp312-linux_aarch64.whl", marker = "sys_platform == 'linux' and platform_machine == 'aarch64' and python_version == '3.12'" },
  ]

  [tool.pytest.ini_options]
  testpaths = ["tests"]
  asyncio_mode = "auto"
  pythonpath = ["src"]
  markers = [
      "smoke: end-to-end smoke tests (require GPU + native kernels)",
  ]
  ```
  (The vendored wheel filenames are placeholders for GPU-spike artifacts — the exact versions get
  pinned when the wheels are built on GB10. They never resolve on the torch-free CI box because the
  `[rasterizer]` extra is opt-in and markered to aarch64-linux.)

- [ ] **Step 2: Write `README.md` in full.**
  ```markdown
  # faceavatar_worker

  Stdio JSON-RPC worker for the `nexus.3d.faceavatar` builtin extension — single
  photo → identity 3D head (GLB) via Arc2Avatar (FLAME + ArcFace), plus a
  FLAME→base-mesh identity graft. Two backends, selected by the
  `NEXUS_3D_FACEAVATAR_RUNTIME` env var (set by the host from the manifest's
  `backend_runtimes[].runtime_id` suffix):

  - **`fake`** (default) — zero torch / zero GPU. Emits the real progress
    notification sequence and writes a byte-valid minimal GLB. Drives offline E2E +
    protocol verification (CI, Windows). Byte-deterministic.
  - **`gb10`** — the real Arc2Avatar identity fit + FLAME graft on GB10 Spark
    (sm_121). **GPU-deferred** (spec §8): `pipeline_arc2avatar.py` + `graft.py` are
    stubs that validate the contract then raise `TODO(gpu-spike)`.

  > **License:** FLAME / Arc2Avatar are **non-commercial** — recorded in the
  > manifest + this banner.

  ## RPC surface (frozen scaffold contract)

  | Method | Direction | Notes |
  |---|---|---|
  | `handshake` | req→res | runtime_id + protocol/version |
  | `faceavatar.runtime.health` | req→res | real backend adds per-dep health + profile_status |
  | `faceavatar.generate_head.start` | req→res | streams `faceavatar.generate.progress`; returns result payload |
  | `faceavatar.generate_head.cancel` | req | cooperative cancel |
  | `faceavatar.graft_head.start` | req→res | base_mesh + photo → grafted head; streams progress |
  | `faceavatar.graft_head.cancel` | req | cooperative cancel |
  | `runtime.release_memory` | req→res | gc + cuda empty_cache |

  Notifications: `faceavatar.generate.progress` ({stage, step, total}),
  `faceavatar.generate.artifact.created`, `faceavatar.generate.done`,
  `faceavatar.generate.error`, `runtime.memory_stats`.

  Outputs (both ops): `mesh_glb` (string path) + `metadata_json` (object).

  Error codes: `GPU_NOT_SUPPORTED -32100`, `MODEL_MISSING -32101`,
  `GENERATION_FAILED -32102`, `CANCELLED -32103`.

  ## Run the torch-free tests

  ```bash
  cd extensions/builtin/faceavatar/worker
  PYTHONPATH=src python -m pytest -q
  ```
  ```

- [ ] **Step 3: Verify pyproject parses + full test suite (with pythonpath from pyproject).**
  ```bash
  cd extensions/builtin/faceavatar/worker
  python -c "import tomllib,pathlib; tomllib.loads(pathlib.Path('pyproject.toml').read_text()); print('pyproject ok')"
  python -m pytest -q
  ```
  Expected: `pyproject ok`, then the full suite green (pyproject's `pythonpath = ["src"]` means
  `PYTHONPATH` is no longer needed for `pytest`).

- [ ] **Step 4: Commit.**
  ```bash
  git add extensions/builtin/faceavatar/worker/pyproject.toml extensions/builtin/faceavatar/worker/README.md
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "feat(faceavatar): worker pyproject (torch-free base + arc2avatar/rasterizer extras) + README"
  ```

---

### Task P1.8 — Backend `versions.yaml` (fake + gb10, full yaml)

Mirrors trellis2's `backends/fake/versions.yaml` (empty artifacts) and `backends/gb10-flash/versions.yaml`
(experimental, model artifacts with zeroed size/sha placeholders). Divergences: runtime ids use
`nexus.3d.faceavatar.{fake,gb10}`; the gb10 artifacts are the faceavatar identity stack (FLAME,
ArcFace/insightface, Arc2Avatar ckpts) with non-gated mirrors where possible (spec §1, §8).

**Files**
- Create: `extensions/builtin/faceavatar/backends/fake/versions.yaml`
- Create: `extensions/builtin/faceavatar/backends/gb10/versions.yaml`
- Test: `extensions/builtin/faceavatar/worker/tests/test_versions_yaml.py`

- [ ] **Step 1: Write `backends/fake/versions.yaml` in full.**
  ```yaml
  spec_version: "0.1"
  backend:
    runtime_id: "nexus.3d.faceavatar.fake"
    default_version: "0.1.0"
  versions:
    - id: "0.1.0"
      status: "stable"
      artifacts: []
  ```

- [ ] **Step 2: Write `backends/gb10/versions.yaml` in full.** (size_bytes/sha256 are zeroed
  placeholders — the GPU spike fills them with real values once the gated/mirror repos are pinned;
  same convention trellis2 used.)
  ```yaml
  spec_version: "0.1"
  backend:
    runtime_id: "nexus.3d.faceavatar.gb10"
    default_version: "0.1.0"
  versions:
    - id: "0.1.0"
      status: "experimental"
      artifacts:
        - id: "flame-2020"
          role: "flame.model"
          source: { kind: "huggingface", repo: "public-data/FLAME2020", revision: "main" }
          size_bytes: 0
          sha256: "0000000000000000000000000000000000000000000000000000000000000000"
        - id: "arcface-insightface"
          role: "face_recognition"
          source: { kind: "huggingface", repo: "public-data/insightface", revision: "main", file: "models/buffalo_l.zip" }
          size_bytes: 0
          sha256: "0000000000000000000000000000000000000000000000000000000000000000"
        - id: "arc2avatar-ckpt"
          role: "arc2avatar.weights"
          source: { kind: "huggingface", repo: "kiennt120/arc2avatar", revision: "main" }
          size_bytes: 0
          sha256: "0000000000000000000000000000000000000000000000000000000000000000"
  ```
  (`public-data/*` and `kiennt120/*` are non-gated-mirror placeholders, mirroring trellis2's
  dinov3→kiennt120 swap; the GPU spike confirms or replaces each repo id when wiring downloads.)

- [ ] **Step 3: Write `tests/test_versions_yaml.py` in full** (parses both yaml files + asserts the
  frozen runtime ids and shape — torch-free, uses pyyaml from the `[test]` extra).
  ```python
  from pathlib import Path

  import yaml

  BACKENDS = Path(__file__).resolve().parents[2] / "backends"


  def _load(profile: str) -> dict:
      return yaml.safe_load((BACKENDS / profile / "versions.yaml").read_text(encoding="utf-8"))


  def test_fake_versions_runtime_id_and_empty_artifacts():
      doc = _load("fake")
      assert doc["backend"]["runtime_id"] == "nexus.3d.faceavatar.fake"
      assert doc["backend"]["default_version"] == "0.1.0"
      assert doc["versions"][0]["status"] == "stable"
      assert doc["versions"][0]["artifacts"] == []


  def test_gb10_versions_runtime_id_and_identity_artifacts():
      doc = _load("gb10")
      assert doc["backend"]["runtime_id"] == "nexus.3d.faceavatar.gb10"
      version = doc["versions"][0]
      assert version["status"] == "experimental"
      roles = {a["role"] for a in version["artifacts"]}
      assert roles == {"flame.model", "face_recognition", "arc2avatar.weights"}
      for art in version["artifacts"]:
          assert art["source"]["kind"] == "huggingface"
          assert "repo" in art["source"]
          assert set(art) >= {"id", "role", "source", "size_bytes", "sha256"}


  def test_both_backends_share_default_version():
      assert _load("fake")["backend"]["default_version"] == _load("gb10")["backend"]["default_version"]
  ```

- [ ] **Step 4: Run the versions-yaml test (needs pyyaml — install the test extra if absent).**
  ```bash
  cd extensions/builtin/faceavatar/worker
  python -c "import yaml" 2>/dev/null || python -m pip install "pyyaml>=6.0"
  python -m pytest tests/test_versions_yaml.py -q
  ```
  Expected: all PASS. (trellis2's worker has no yaml test, but its CI pulls pyyaml via the `[test]`
  extra; if the runner lacks it, the install line above provides it.)

- [ ] **Step 5: Commit.**
  ```bash
  git add extensions/builtin/faceavatar/backends/ extensions/builtin/faceavatar/worker/tests/test_versions_yaml.py
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "feat(faceavatar): backend versions.yaml (fake + gb10 identity-stack artifacts)"
  ```

---

### Task P1.9 — Full worker test pass (green gate for P1)

**Files**
- (no new files — verification + a single coherent green commit if anything was touched)

- [ ] **Step 1: Run the complete worker test suite.**
  ```bash
  cd extensions/builtin/faceavatar/worker && python -m pytest -q
  ```
  Expected output: every test PASSES (params ≈30, metadata 6, rpc 6, pipeline_fake 2, fake_e2e ≈13,
  entrypoint 2, stdout_isolation 1 + 1 skipped-on-Windows, release_memory 3, torch_free_imports 6,
  gpu_stub_raises 5, versions_yaml 3). Zero failures, zero errors.

- [ ] **Step 2: Assert the suite imported no torch (the torch-free guarantee).**
  ```bash
  cd extensions/builtin/faceavatar/worker
  python -m pytest -q -p no:cacheprovider 2>&1 | tail -1
  python -c "import sys; mods=[m for m in sys.modules if m=='torch']; print('torch-in-fresh-interp:', mods)"
  ```
  Expected: the test line shows `passed`; the second command prints `torch-in-fresh-interp: []`
  (a fresh interpreter never imports torch — the suite itself is torch-free by construction, and
  `test_torch_free_imports.py` already asserts the modules import without it).

- [ ] **Step 3: Boundary spot-check — no `trellis2` string leaked into the faceavatar worker.**
  ```bash
  cd extensions/builtin/faceavatar
  ! grep -rn "trellis2\|trellis" worker/src worker/tests backends 2>/dev/null
  ```
  Expected: no matches (command exits 0 because of the leading `!`). faceavatar never references
  trellis2 — boundary-clean per spec §5.

- [ ] **Step 4 (only if Steps 1–3 required a fix): Commit the fix.**
  ```bash
  git add -A extensions/builtin/faceavatar/worker
  git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "test(faceavatar): green worker suite — full fake-path + params + stubs"
  ```

---

#### P1 done-definition
- `extensions/builtin/faceavatar/worker/` is a complete torch-free Python worker mirroring trellis2's shape.
- Both ops (`generate_head`, `graft_head`) run end-to-end through the fake backend, deterministic + byte-stable, emitting the frozen `faceavatar.generate.progress/done/error` notification family and producing `mesh_glb` (string path) + `metadata_json` (object).
- The GPU path (`pipeline_arc2avatar.py`, `graft.py`) imports torch-free and raises a clear `TODO(gpu-spike)` with the real algorithm documented from spec §4.
- `pyproject.toml` carries torch-free base deps + the `arc2avatar` / `rasterizer` optional extras; `backends/{fake,gb10}/versions.yaml` declare the runtime ids + identity-stack artifacts.
- `cd extensions/builtin/faceavatar/worker && python -m pytest -q` is fully green; no `trellis2` string in the faceavatar worker tree.


---

## Phase P2 — Rust shim (faceavatar-extension)

> Builds the thin Rust HTTP→worker bridge for `nexus.3d.faceavatar`, mirroring
> `extensions/builtin/trellis2/rust/` 1:1 and renaming to `FaceAvatar*`. The shim
> mounts a router under the host's generic `/api/v1/extensions/:id/*` prefix,
> bridges REST to the Python `faceavatar_worker` over a host-issued
> `BackendRuntimeLease`, persists jobs to `ext_faceavatar__jobs`, streams progress
> as SSE, serves output GLB media. **Two operators**: `generate_head` (photo → bust)
> and `graft_head` (base GLB + photo → identity-grafted head).
>
> **Naming contract (use EXACTLY):** `EXTENSION_ID = "nexus.3d.faceavatar"`; crate
> `faceavatar-extension`, lib `faceavatar_extension`, dir
> `extensions/builtin/faceavatar/rust`; provider types `FaceAvatarRouterProvider` /
> `FaceAvatarProviderResources`; error enum `FaceAvatarError`; const `MIGRATIONS`;
> tables `ext_faceavatar__schema_versions`, `ext_faceavatar__jobs`; env var
> `NEXUS_3D_FACEAVATAR_RUNTIME`; `DEFAULT_PROFILE = "gb10"`; fallback dir
> `FALLBACK_WORKSPACE_DIR = "nexus-faceavatar-workspace"`; trait `ModelArtifactLocator`;
> worker module `faceavatar_worker`; RPC methods `generate_head`, `graft_head`,
> `health`, `cancel`.
>
> **Prereq:** the worker section (P3) creates `extensions/builtin/faceavatar/worker/`
> and the manifest section (P1) creates `extensions/builtin/faceavatar/manifest.yaml`,
> `operators/`, `storage/`, etc. This section's tests that depend on the manifest
> (`manifest_schema_test.rs`) and storage migration assume P1 has landed; the
> migration SQL itself is authored **here** (Task R4) since the rust `MIGRATIONS`
> const `include_str!`s it.

### Divergences from trellis2 (where this section writes NEW code, not a copy)

1. **Two operators, not three.** trellis2 has `generate`/`refine`/`project`; faceavatar
   has `generate_head` + `graft_head`. The router exposes `/generate_head/start` and
   `/graft_head/start`. RPC methods are bare `generate_head`/`graft_head` (NOT
   `faceavatar.generate.start`).
2. **`operation` column.** `ext_faceavatar__jobs` adds an `operation TEXT NOT NULL`
   column (`'generate_head'` | `'graft_head'`) so a job records which op ran — used by
   `cancel` to send the right `cancel` RPC and by the Runs label. trellis2 has no such
   column (it best-effort-cancels all three).
3. **`graft_head` inputs.** `graft_head` accepts `base_mesh` (GLB ref) + `image` (photo)
   + graft knobs (`seam`, `keep_hair`, `blend_ring`, `align`, `texture_blend`, `seed`,
   `arc_iters`, `residency`). Mirrors trellis2's refine `(image, mesh, face_image, params)`
   resolution+strip shape, but with the faceavatar param surface.
4. **Notifications + cancel RPC.** Worker emits `generate.progress` / `generate.done` /
   `generate.error` (same suffixes trellis2 uses, faceavatar namespace). The dispatcher
   constants change to `faceavatar.generate.done` / `faceavatar.generate.error`. The
   single `cancel` RPC takes `{ "operation": ..., "job_id": ... }`.
5. **Model families.** `host_adapter.rs` `MODEL_FAMILIES` becomes the FLAME / insightface /
   Arc2Avatar non-gated mirrors (P1/P3 finalize exact ids; use placeholders below and a
   `TODO(gpu-spike)`).
6. **Node-overlay stages.** `node_events.rs` maps the faceavatar pipeline
   (`arcfit → flame → graft → texture → export`) onto coarse overlay nodes. The trellis2
   `sparse/shape/texture/export` mapping is replaced.

Everything else is a mechanical copy + identifier rename per the map in Task R2.

---

### Task R1 — Scaffold the crate (copy trellis2/rust → faceavatar/rust)

**Files**
- NEW dir `extensions/builtin/faceavatar/rust/` (copied from `extensions/builtin/trellis2/rust/`)
- `extensions/builtin/faceavatar/rust/Cargo.toml` (rewritten — see step 3)
- `Cargo.toml` (workspace root — add member)

**Steps**

1. [ ] Copy the entire trellis2 rust tree verbatim (preserves every `src/**`,
   `tests/**`, fixtures). Run from repo root:
   ```bash
   mkdir -p extensions/builtin/faceavatar
   cp -r extensions/builtin/trellis2/rust extensions/builtin/faceavatar/rust
   # sanity: the copy has the same file set
   find extensions/builtin/faceavatar/rust -type f | sort
   ```
   Expected output (24 files):
   ```
   extensions/builtin/faceavatar/rust/Cargo.toml
   extensions/builtin/faceavatar/rust/src/backend_client.rs
   extensions/builtin/faceavatar/rust/src/dispatcher.rs
   extensions/builtin/faceavatar/rust/src/domain/errors.rs
   extensions/builtin/faceavatar/rust/src/domain/ids.rs
   extensions/builtin/faceavatar/rust/src/domain/mod.rs
   extensions/builtin/faceavatar/rust/src/host_adapter.rs
   extensions/builtin/faceavatar/rust/src/host_contract.rs
   extensions/builtin/faceavatar/rust/src/lib.rs
   extensions/builtin/faceavatar/rust/src/node_events.rs
   extensions/builtin/faceavatar/rust/src/register.rs
   extensions/builtin/faceavatar/rust/src/router/artifacts.rs
   extensions/builtin/faceavatar/rust/src/router/capabilities.rs
   extensions/builtin/faceavatar/rust/src/router/media.rs
   extensions/builtin/faceavatar/rust/src/router/mod.rs
   extensions/builtin/faceavatar/rust/src/router/render.rs
   extensions/builtin/faceavatar/rust/src/router/runs.rs
   extensions/builtin/faceavatar/rust/src/router/uploads.rs
   extensions/builtin/faceavatar/rust/src/storage.rs
   extensions/builtin/faceavatar/rust/tests/fixtures/mock_lease.rs
   extensions/builtin/faceavatar/rust/tests/fixtures/mod.rs
   extensions/builtin/faceavatar/rust/tests/manifest_schema_test.rs
   extensions/builtin/faceavatar/rust/tests/render_bridge_test.rs
   extensions/builtin/faceavatar/rust/tests/runs_artifacts_test.rs
   extensions/builtin/faceavatar/rust/tests/storage_roundtrip_test.rs
   ```

2. [ ] Rename the storage migration file (the rust `MIGRATIONS` const will point at
   the renamed name; the SQL body is rewritten in Task R4). The migration dir is
   created by P1; if it doesn't exist yet, create it and copy:
   ```bash
   mkdir -p extensions/builtin/faceavatar/storage/migrations
   cp extensions/builtin/trellis2/storage/migrations/001_generation_jobs.sql \
      extensions/builtin/faceavatar/storage/migrations/001_jobs.sql
   ```

3. [ ] Replace `extensions/builtin/faceavatar/rust/Cargo.toml` with the following
   (package name + lib name + description renamed; **all deps identical** to trellis2):
   ```toml
   [package]
   name = "faceavatar-extension"
   version = "0.1.0"
   edition = "2021"
   description = "Rust shim for the Arc2Avatar face-to-3D (faceavatar) extension. Mounts the HTTP router under the host's generic extension prefix, bridges REST to the Python faceavatar worker over a host-issued BackendRuntimeLease, persists generation jobs (generate_head + graft_head), streams progress as SSE, and serves output GLB media."
   license = "MIT"
   publish = false

   [lib]
   path = "src/lib.rs"

   [dependencies]
   axum = { version = "0.8", default-features = false, features = ["json", "macros", "tokio", "http1", "query", "multipart"] }
   tokio = { version = "1", features = ["rt-multi-thread", "macros", "sync", "fs", "process", "io-util", "time"] }
   serde = { version = "1", features = ["derive"] }
   serde_json = "1"
   tracing = "0.1"
   thiserror = "1"
   ulid = { version = "1", features = ["serde"] }
   sha2 = "0.10"
   async-trait = "0.1"
   futures = "0.3"
   tokio-util = { version = "0.7", features = ["io"] }
   tokio-stream = { version = "0.1", features = ["sync"] }
   async-stream = "0.3"
   urlencoding = "2"
   sqlx = { version = "0.8", default-features = false, features = ["runtime-tokio", "sqlite", "macros", "migrate"] }
   nexus-extension = { path = "../../../../crates/nexus-extension" }
   nexus-backend-runtimes = { path = "../../../../crates/nexus-backend-runtimes" }
   nexus-events = { path = "../../../../crates/nexus-events" }

   [dev-dependencies]
   tokio = { version = "1", features = ["rt-multi-thread", "macros", "test-util"] }
   tempfile = "3"
   tower = { version = "0.5", features = ["util"] }
   http-body-util = "0.1"
   serde_yaml = "0.9"

   [lints.rust]
   unsafe_code = "forbid"

   [lints.clippy]
   pedantic = { level = "warn", priority = -1 }
   nursery = { level = "warn", priority = -1 }
   module_name_repetitions = "allow"
   missing_errors_doc = "allow"
   missing_panics_doc = "allow"
   ```

4. [ ] Add the crate to the workspace `members` list in the **root** `Cargo.toml`.
   The root members are an **explicit list** (NOT globbed for extensions — `crates/*`
   is globbed but each extension rust dir is listed individually), so an entry is
   required. Edit the `members = [ ... ]` array, inserting after the trellis2 line:
   ```toml
       "extensions/builtin/trellis2/rust",
       "extensions/builtin/faceavatar/rust",
   ```

5. [ ] Verify it parses (it will NOT compile yet — identifiers still say `Trellis2`,
   but `cargo metadata` confirms the member + manifest are well-formed):
   ```bash
   cargo metadata --no-deps --format-version 1 >/dev/null && echo "workspace OK"
   ```
   Expected: `workspace OK` (no error about unknown member / bad manifest).

6. [ ] **Commit:**
   ```
   chore(faceavatar): scaffold rust shim crate (copy of trellis2/rust)
   ```

---

### Task R2 — Global identifier rename (Trellis2 → FaceAvatar)

This is the mechanical pass that turns the copied tree into the faceavatar crate. Apply
the rename map below across **every file** under `extensions/builtin/faceavatar/rust/`.
Tasks R3–R8 then overwrite the handful of files that genuinely diverge (operators,
storage op-column, node stages, model families, tests). Do R2 first so the tree compiles
as a faithful rename, then layer the divergences.

**Files** (all under `extensions/builtin/faceavatar/rust/`): every `*.rs` in `src/`,
`src/domain/`, `src/router/`, `tests/`, `tests/fixtures/`.

**Rename map** (literal find → replace; order matters — do the longer/qualified forms
first so a later rule doesn't double-rewrite):

| # | Find (literal) | Replace | Notes |
|---|---|---|---|
| 1 | `Trellis2ProviderResources` | `FaceAvatarProviderResources` | type |
| 2 | `Trellis2RouterProvider` | `FaceAvatarRouterProvider` | type |
| 3 | `Trellis2LeaseFactory` | `FaceAvatarLeaseFactory` | type (host_adapter) |
| 4 | `Trellis2LeaseAdapter` | `FaceAvatarLeaseAdapter` | type (host_adapter) |
| 5 | `Trellis2Error` | `FaceAvatarError` | error enum (everywhere) |
| 6 | `trellis2_extension` | `faceavatar_extension` | crate path in tests + fixtures |
| 7 | `trellis2-extension` | `faceavatar-extension` | (only in stray strings, if any) |
| 8 | `ext_trellis2__schema_versions` | `ext_faceavatar__schema_versions` | register.rs |
| 9 | `ext_trellis2__generation_jobs` | `ext_faceavatar__jobs` | storage.rs (table rename) |
| 10 | `ext_trellis2_idx_jobs_status` | `ext_faceavatar_idx_jobs_status` | (migration, R4) |
| 11 | `ext_trellis2_idx_jobs_created` | `ext_faceavatar_idx_jobs_created` | (migration, R4) |
| 12 | `NEXUS_3D_TRELLIS2_RUNTIME` | `NEXUS_3D_FACEAVATAR_RUNTIME` | host_adapter + register |
| 13 | `nexus-trellis2-workspace` | `nexus-faceavatar-workspace` | lib.rs FALLBACK_WORKSPACE_DIR |
| 14 | `nexus.3d.trellis2` | `nexus.3d.faceavatar` | register EXTENSION_ID + tests |
| 15 | `gb10-flash` | `gb10` | register DEFAULT_PROFILE + mock health "profile" |
| 16 | `TRELLIS2_MODELS_DIR` | `FACEAVATAR_MODELS_DIR` | host_adapter env passed to worker |
| 17 | `trellis2_worker` | `faceavatar_worker` | host_adapter MODULE_NAME |
| 18 | `trellis2_lease::` | `faceavatar_lease::` | tracing targets in host_adapter |
| 19 | `trellis2::api` | `faceavatar::api` | router/mod.rs tracing target |
| 20 | `trellis2-meshes.zip` | `faceavatar-meshes.zip` | artifacts.rs zip filename |
| 21 | `1_generation_jobs.sql` path in `include_str!` | `1_jobs.sql` | lib.rs (see R3 note) |

> **Do NOT blindly replace the bare token `trellis2` everywhere** — the RPC method
> namespace and worker notification strings (`trellis2.generate.*`, `trellis2.runtime.health`,
> `trellis2.generate.start`, etc.) are rewritten with their full new values in Tasks R3/R5/R6,
> NOT by this map, because the method **shape** changes (`generate.start` → `generate_head`).
> Rules 1–21 are exact-string and safe; the method strings are handled where they live.

**Recommended mechanical application** (Git Bash; review the diff after):
```bash
cd extensions/builtin/faceavatar/rust
FILES=$(find src tests -name '*.rs')
# Apply the safe exact-string rules (1-20). Order: longest-first already encoded.
for f in $FILES; do
  sed -i \
    -e 's/Trellis2ProviderResources/FaceAvatarProviderResources/g' \
    -e 's/Trellis2RouterProvider/FaceAvatarRouterProvider/g' \
    -e 's/Trellis2LeaseFactory/FaceAvatarLeaseFactory/g' \
    -e 's/Trellis2LeaseAdapter/FaceAvatarLeaseAdapter/g' \
    -e 's/Trellis2Error/FaceAvatarError/g' \
    -e 's/trellis2_extension/faceavatar_extension/g' \
    -e 's/ext_trellis2__schema_versions/ext_faceavatar__schema_versions/g' \
    -e 's/ext_trellis2__generation_jobs/ext_faceavatar__jobs/g' \
    -e 's/NEXUS_3D_TRELLIS2_RUNTIME/NEXUS_3D_FACEAVATAR_RUNTIME/g' \
    -e 's/nexus-trellis2-workspace/nexus-faceavatar-workspace/g' \
    -e 's/nexus\.3d\.trellis2/nexus.3d.faceavatar/g' \
    -e 's/TRELLIS2_MODELS_DIR/FACEAVATAR_MODELS_DIR/g' \
    -e 's/trellis2_worker/faceavatar_worker/g' \
    -e 's/trellis2_lease::/faceavatar_lease::/g' \
    -e 's/trellis2::api/faceavatar::api/g' \
    -e 's/trellis2-meshes\.zip/faceavatar-meshes.zip/g' \
    "$f"
done
```
(`gb10-flash`→`gb10` is applied in R3 where register.rs is shown in full; the
`include_str!` path is fixed in R3.)

**Steps**

1. [ ] Run the sed pass above (or apply rules 1–20 by hand). Review:
   ```bash
   cd extensions/builtin/faceavatar/rust
   git diff --stat
   grep -rn "Trellis2\|trellis2" src/ tests/ || echo "no residual trellis2 identifiers"
   ```
   Expected residuals at this stage (handled in later tasks, do NOT panic): the RPC
   method strings in `backend_client.rs`, `dispatcher.rs`, `node_events.rs`,
   `router/render.rs`, `router/capabilities.rs`, and `tests/fixtures/mock_lease.rs`
   still contain `trellis2.generate.*` / `trellis2.runtime.health` — those are
   rewritten in R3/R5/R6/R8.

2. [ ] **Commit** (will not yet build — method strings + divergences pending):
   ```
   chore(faceavatar): rename Trellis2 identifiers to FaceAvatar
   ```

---

### Task R3 — `lib.rs`, `register.rs`, `host_contract.rs` (full code)

These three are nearly pure renames; given here in FULL so the result is unambiguous
(the `From<HostContractError>` impl, the `MIGRATIONS` `include_str!` path, the
`DEFAULT_PROFILE`, the stub-factory message, and the schema-versions DDL all matter).

**Files**
- `extensions/builtin/faceavatar/rust/src/lib.rs`
- `extensions/builtin/faceavatar/rust/src/register.rs`
- `extensions/builtin/faceavatar/rust/src/host_contract.rs`

**Steps**

1. [ ] Overwrite `src/lib.rs` with:
   ```rust
   pub mod backend_client;
   pub mod dispatcher;
   pub mod domain;
   pub mod host_adapter;
   pub mod host_contract;
   pub mod node_events;
   pub mod register;
   pub mod router;
   pub mod storage;

   pub use register::{FaceAvatarProviderResources, FaceAvatarRouterProvider, EXTENSION_ID};

   use std::path::PathBuf;
   use std::sync::Arc;

   use axum::Router;
   use sqlx::SqlitePool;

   use crate::backend_client::{LeaseFactory, LeaseProvider};
   use crate::dispatcher::GenerationChannels;
   use crate::router::AppState;
   use crate::storage::Store;

   pub const EXTENSION_VERSION: &str = env!("CARGO_PKG_VERSION");

   pub const FALLBACK_WORKSPACE_DIR: &str = "nexus-faceavatar-workspace";

   pub struct Migration {
       pub version: u32,
       pub name: &'static str,
       pub sql: &'static str,
   }

   pub const MIGRATIONS: &[Migration] = &[Migration {
       version: 1,
       name: "jobs",
       sql: include_str!("../../storage/migrations/001_jobs.sql"),
   }];

   /// Test/embed entrypoint: build the full router over a ready pool and a
   /// pluggable lease factory. Production callers use
   /// [`register::FaceAvatarRouterProvider`] instead.
   pub fn build_router_with_factory(
       pool: SqlitePool,
       factory: Arc<dyn LeaseFactory>,
       workspace_dir: PathBuf,
   ) -> Router {
       let store = Store::new(pool);
       let provider = Arc::new(LeaseProvider::new(factory));
       router::build_router(AppState {
           store,
           provider,
           channels: GenerationChannels::new(),
           workspace_dir,
           extension_version: EXTENSION_VERSION.to_string(),
           event_bus: None,
       })
   }
   ```

2. [ ] Overwrite `src/register.rs` with (note `EXTENSION_ID`, `DEFAULT_PROFILE = "gb10"`,
   `ext_faceavatar__schema_versions` DDL, env var, stub message):
   ```rust
   use std::path::PathBuf;
   use std::sync::Arc;

   use async_trait::async_trait;
   use axum::Router;
   use nexus_extension::{BuildRouterError, ExtensionContext, ExtensionRouterProvider};
   use sqlx::SqlitePool;

   use crate::backend_client::{LeaseFactory, LeaseProvider};
   use crate::dispatcher::GenerationChannels;
   use crate::domain::Result as DomainResult;
   use crate::host_adapter::FaceAvatarLeaseFactory;
   use crate::host_contract::{ModelArtifactLocator, SharedLease};
   use crate::router::{self, AppState};
   use crate::storage::Store;
   use crate::{EXTENSION_VERSION, MIGRATIONS};

   pub const EXTENSION_ID: &str = "nexus.3d.faceavatar";

   const DEFAULT_PROFILE: &str = "gb10";

   #[derive(Clone)]
   pub struct FaceAvatarProviderResources {
       pub pool: SqlitePool,
       pub extension_dir: Option<PathBuf>,
       pub host_data_dir: Option<PathBuf>,
       pub models_dir: Option<PathBuf>,
       pub profile: Option<String>,
       pub model_locator: Option<Arc<dyn ModelArtifactLocator>>,
       /// Host orchestration bus. When present, generations publish per-node status
       /// (spec 057) so the deployment's Workflow Graph tab animates.
       pub event_bus: Option<Arc<dyn nexus_events::bus::EventBus>>,
   }

   impl FaceAvatarProviderResources {
       #[must_use]
       pub fn new(pool: SqlitePool) -> Self {
           Self {
               pool,
               extension_dir: None,
               host_data_dir: None,
               models_dir: None,
               profile: None,
               model_locator: None,
               event_bus: None,
           }
       }

       #[must_use]
       pub fn with_event_bus(mut self, event_bus: Arc<dyn nexus_events::bus::EventBus>) -> Self {
           self.event_bus = Some(event_bus);
           self
       }

       #[must_use]
       pub fn with_directories(mut self, extension_dir: PathBuf, host_data_dir: PathBuf) -> Self {
           self.extension_dir = Some(extension_dir);
           self.host_data_dir = Some(host_data_dir);
           self
       }

       #[must_use]
       pub fn with_models_dir(mut self, models_dir: PathBuf) -> Self {
           self.models_dir = Some(models_dir);
           self
       }

       #[must_use]
       pub fn with_profile(mut self, profile: impl Into<String>) -> Self {
           self.profile = Some(profile.into());
           self
       }

       #[must_use]
       pub fn with_model_locator(mut self, locator: Arc<dyn ModelArtifactLocator>) -> Self {
           self.model_locator = Some(locator);
           self
       }
   }

   pub struct FaceAvatarRouterProvider {
       resources: FaceAvatarProviderResources,
   }

   impl FaceAvatarRouterProvider {
       #[must_use]
       pub const fn new(resources: FaceAvatarProviderResources) -> Self {
           Self { resources }
       }

       async fn build_router_inner_async(&self) -> Result<Router, BuildRouterError> {
           apply_migrations(&self.resources.pool)
               .await
               .map_err(|e| Box::<dyn std::error::Error + Send + Sync>::from(e) as BuildRouterError)?;

           let store = Store::new(self.resources.pool.clone());
           let profile = self
               .resources
               .profile
               .clone()
               .unwrap_or_else(|| DEFAULT_PROFILE.to_string());

           let lease_factory: Arc<dyn LeaseFactory> = match (
               self.resources.extension_dir.clone(),
               self.resources.host_data_dir.clone(),
           ) {
               (Some(ext_dir), Some(host_data_dir)) => {
                   let factory_data_dir = host_data_dir.join("extensions").join(EXTENSION_ID);
                   Arc::new(
                       FaceAvatarLeaseFactory::new(
                           ext_dir,
                           factory_data_dir,
                           profile,
                           self.resources.models_dir.clone(),
                       )
                       .with_model_locator(self.resources.model_locator.clone()),
                   )
               }
               _ => Arc::new(StubLeaseFactory),
           };

           let provider = Arc::new(LeaseProvider::new(lease_factory));
           let workspace_dir = self.resources.host_data_dir.clone().map_or_else(
               || std::env::temp_dir().join(crate::FALLBACK_WORKSPACE_DIR),
               |host_data_dir| {
                   host_data_dir
                       .join("extensions")
                       .join(EXTENSION_ID)
                       .join("workspace")
               },
           );
           let _ = std::fs::create_dir_all(&workspace_dir);

           Ok(router::build_router(AppState {
               store,
               provider,
               channels: GenerationChannels::new(),
               workspace_dir,
               extension_version: EXTENSION_VERSION.to_string(),
               event_bus: self.resources.event_bus.clone(),
           }))
       }
   }

   async fn apply_migrations(pool: &SqlitePool) -> Result<(), String> {
       sqlx::query(
           "CREATE TABLE IF NOT EXISTS ext_faceavatar__schema_versions (\
                version INTEGER PRIMARY KEY,\
                name TEXT NOT NULL,\
                applied_at TEXT NOT NULL\
            )",
       )
       .execute(pool)
       .await
       .map_err(|e| e.to_string())?;

       for migration in MIGRATIONS {
           let already: Option<i64> = sqlx::query_scalar(
               "SELECT version FROM ext_faceavatar__schema_versions WHERE version = ?",
           )
           .bind(i64::from(migration.version))
           .fetch_optional(pool)
           .await
           .map_err(|e| e.to_string())?;
           if already.is_some() {
               continue;
           }
           sqlx::raw_sql(migration.sql)
               .execute(pool)
               .await
               .map_err(|e| {
                   format!(
                       "faceavatar migration v{} ({}) failed: {e}",
                       migration.version, migration.name
                   )
               })?;
           sqlx::query(
               "INSERT INTO ext_faceavatar__schema_versions (version, name, applied_at) \
                VALUES (?, ?, datetime('now'))",
           )
           .bind(i64::from(migration.version))
           .bind(migration.name)
           .execute(pool)
           .await
           .map_err(|e| e.to_string())?;
       }
       Ok(())
   }

   struct StubLeaseFactory;

   #[async_trait]
   impl LeaseFactory for StubLeaseFactory {
       async fn acquire(&self) -> DomainResult<SharedLease> {
           Err(crate::domain::FaceAvatarError::RuntimeUnavailable(
               "faceavatar runtime backend is not yet wired through the host. Install \
                dependencies, then ensure the host passes extension_dir + \
                host_data_dir into FaceAvatarProviderResources at load time."
                   .into(),
           ))
       }
   }

   fn block_on<F, T>(fut: F) -> T
   where
       F: std::future::Future<Output = T>,
   {
       let handle = tokio::runtime::Handle::current();
       tokio::task::block_in_place(|| handle.block_on(fut))
   }

   impl ExtensionRouterProvider for FaceAvatarRouterProvider {
       fn extension_id(&self) -> &'static str {
           EXTENSION_ID
       }

       fn build_router(
           &self,
           _cx: &ExtensionContext<'_>,
       ) -> Result<(Router, Vec<String>), BuildRouterError> {
           let router = block_on(self.build_router_inner_async())?;
           Ok((router, router::http_routes()))
       }
   }
   ```

3. [ ] `src/host_contract.rs` — identical to trellis2 except the `From` impl target
   (already handled by R2 rule 5 renaming `Trellis2Error`→`FaceAvatarError`). Confirm
   it reads (no further edit needed if R2 ran):
   ```rust
   impl From<HostContractError> for crate::domain::FaceAvatarError {
       fn from(err: HostContractError) -> Self {
           Self::internal(err.to_string())
       }
   }
   ```
   If R2 was applied by hand, ensure the rest of the file (trait `ModelArtifactLocator`,
   `BackendRuntimeLease`, `LeaseError`, `LeaseState`, `NotificationEnvelope`,
   `SharedLease`, `HostContractError`) is byte-identical to the trellis2 original.

4. [ ] **Commit:**
   ```
   feat(faceavatar): rust lib + register + host_contract (gb10 profile, faceavatar ids)
   ```

---

### Task R4 — `domain/{mod,ids,errors}.rs` + storage migration SQL (full code)

**Files**
- `extensions/builtin/faceavatar/rust/src/domain/mod.rs`
- `extensions/builtin/faceavatar/rust/src/domain/errors.rs`
- `extensions/builtin/faceavatar/rust/src/domain/ids.rs`
- `extensions/builtin/faceavatar/storage/migrations/001_jobs.sql`

**Steps**

1. [ ] `src/domain/mod.rs` — full:
   ```rust
   pub mod errors;
   pub mod ids;

   pub use errors::{FaceAvatarError, Result};
   pub use ids::JobId;
   ```

2. [ ] `src/domain/ids.rs` — **identical** to trellis2's `ids.rs` (it contains no
   `Trellis2` token; `JobId` is generic). After R2 it is already correct. The full
   expected content (verify byte-for-byte):
   ```rust
   use std::fmt;
   use std::str::FromStr;

   use serde::{Deserialize, Serialize};
   use thiserror::Error;

   #[derive(Debug, Error)]
   pub enum IdError {
       #[error("invalid id: {0}")]
       InvalidId(String),
   }

   fn validate_external_id(value: &str) -> std::result::Result<(), IdError> {
       if value.is_empty() || value.len() > 128 {
           return Err(IdError::InvalidId(format!(
               "id must be 1..=128 chars, got {} chars",
               value.len()
           )));
       }
       if !value
           .chars()
           .all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_')
       {
           return Err(IdError::InvalidId(format!(
               "id must be ASCII alphanumeric + `-`/`_`, got {value:?}"
           )));
       }
       Ok(())
   }

   #[derive(Debug, Clone, Eq, PartialEq, Hash, Serialize, Deserialize)]
   #[serde(transparent)]
   pub struct JobId(String);

   impl JobId {
       #[must_use]
       pub fn new() -> Self {
           Self(ulid::Ulid::new().to_string())
       }

       #[must_use]
       pub fn as_str(&self) -> &str {
           &self.0
       }
   }

   impl Default for JobId {
       fn default() -> Self {
           Self::new()
       }
   }

   impl fmt::Display for JobId {
       fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
           f.write_str(&self.0)
       }
   }

   impl TryFrom<&str> for JobId {
       type Error = IdError;
       fn try_from(value: &str) -> std::result::Result<Self, Self::Error> {
           validate_external_id(value)?;
           Ok(Self(value.to_string()))
       }
   }

   impl TryFrom<String> for JobId {
       type Error = IdError;
       fn try_from(value: String) -> std::result::Result<Self, Self::Error> {
           validate_external_id(&value)?;
           Ok(Self(value))
       }
   }

   impl FromStr for JobId {
       type Err = IdError;
       fn from_str(s: &str) -> std::result::Result<Self, Self::Err> {
           Self::try_from(s)
       }
   }

   #[cfg(test)]
   mod tests {
       use super::*;

       #[test]
       fn job_id_roundtrip() {
           let id = JobId::new();
           let parsed = JobId::try_from(id.as_str()).unwrap();
           assert_eq!(id, parsed);
       }

       #[test]
       fn rejects_path_traversal() {
           assert!(JobId::try_from("../etc/passwd").is_err());
           assert!(JobId::try_from("").is_err());
           assert!(JobId::try_from("a".repeat(200).as_str()).is_err());
       }
   }
   ```

3. [ ] `src/domain/errors.rs` — full (it is the trellis2 enum renamed to `FaceAvatarError`;
   R2 rule 5 handles the type name, but reproduce in full so the variant set, `From`
   impls, status codes, client-safe messages, and tests are unambiguous). The variant
   set is **identical** to trellis2 (mirror, per the contract):
   ```rust
   use thiserror::Error;

   pub type Result<T> = std::result::Result<T, FaceAvatarError>;

   #[derive(Debug, Error)]
   pub enum FaceAvatarError {
       #[error("validation failed: {0}")]
       Validation(String),

       #[error("resource not found: {0}")]
       NotFound(String),

       #[error("backend runtime unavailable: {0}")]
       RuntimeUnavailable(String),

       #[error("required model missing: {0}")]
       ModelMissing(String),

       #[error("rpc error (code {code}): {message}")]
       Rpc { code: i32, message: String },

       #[error("cancelled by client")]
       Cancelled,

       #[error("internal error: {0}")]
       Internal(String),
   }

   impl FaceAvatarError {
       #[must_use]
       pub fn validation(msg: impl Into<String>) -> Self {
           Self::Validation(msg.into())
       }

       #[must_use]
       pub fn not_found(msg: impl Into<String>) -> Self {
           Self::NotFound(msg.into())
       }

       #[must_use]
       pub fn internal(msg: impl Into<String>) -> Self {
           Self::Internal(msg.into())
       }

       #[must_use]
       pub const fn status_code(&self) -> u16 {
           match self {
               Self::Validation(_) => 400,
               Self::NotFound(_) => 404,
               Self::RuntimeUnavailable(_) | Self::ModelMissing(_) => 503,
               Self::Cancelled => 499,
               Self::Rpc { .. } | Self::Internal(_) => 500,
           }
       }

       /// Client-safe message. `Internal`/`RuntimeUnavailable`/`Rpc` carry server
       /// detail (SQL, paths, worker internals) that must not leak — they return a
       /// fixed generic string; the caller logs the real `to_string()` server-side.
       #[must_use]
       pub fn client_message(&self) -> String {
           match self {
               Self::Internal(_) => "internal error".to_string(),
               Self::RuntimeUnavailable(_) => "runtime unavailable".to_string(),
               Self::Rpc { .. } => "generation failed".to_string(),
               other => other.to_string(),
           }
       }

       /// True when the detail is server-only and must be logged, not surfaced.
       #[must_use]
       pub const fn is_internal_detail(&self) -> bool {
           matches!(
               self,
               Self::Internal(_) | Self::RuntimeUnavailable(_) | Self::Rpc { .. }
           )
       }

       #[must_use]
       pub const fn category(&self) -> &'static str {
           match self {
               Self::Validation(_) => "validation",
               Self::NotFound(_) => "not_found",
               Self::RuntimeUnavailable(_) => "runtime_unavailable",
               Self::ModelMissing(_) => "model_missing",
               Self::Rpc { .. } => "rpc_error",
               Self::Cancelled => "cancelled",
               Self::Internal(_) => "internal",
           }
       }
   }

   impl From<sqlx::Error> for FaceAvatarError {
       fn from(err: sqlx::Error) -> Self {
           match err {
               sqlx::Error::RowNotFound => Self::NotFound("row not found".into()),
               other => Self::Internal(other.to_string()),
           }
       }
   }

   impl From<serde_json::Error> for FaceAvatarError {
       fn from(err: serde_json::Error) -> Self {
           Self::Internal(format!("json: {err}"))
       }
   }

   impl From<crate::domain::ids::IdError> for FaceAvatarError {
       fn from(err: crate::domain::ids::IdError) -> Self {
           Self::Validation(err.to_string())
       }
   }

   #[cfg(test)]
   mod tests {
       use super::*;

       #[test]
       fn status_code_matrix() {
           assert_eq!(FaceAvatarError::validation("x").status_code(), 400);
           assert_eq!(FaceAvatarError::not_found("x").status_code(), 404);
           assert_eq!(FaceAvatarError::Cancelled.status_code(), 499);
           assert_eq!(FaceAvatarError::internal("x").status_code(), 500);
           assert_eq!(
               FaceAvatarError::RuntimeUnavailable("x".into()).status_code(),
               503
           );
       }

       #[test]
       fn sqlx_row_not_found_maps_to_not_found() {
           let mapped: FaceAvatarError = sqlx::Error::RowNotFound.into();
           assert!(matches!(mapped, FaceAvatarError::NotFound(_)));
       }
   }
   ```

4. [ ] Overwrite `extensions/builtin/faceavatar/storage/migrations/001_jobs.sql` with
   the faceavatar table — renamed table + **NEW `operation` column** (distinguishes
   `generate_head` from `graft_head`), defaulted so any direct insert is valid, and
   indexed alongside status/created:
   ```sql
   -- faceavatar extension-owned storage (host-derived prefix: ext_faceavatar__).
   -- The host runs this DDL namespaced; it never reads/writes these tables.
   CREATE TABLE IF NOT EXISTS ext_faceavatar__jobs (
       job_id              TEXT PRIMARY KEY NOT NULL,
       operation           TEXT NOT NULL DEFAULT 'generate_head', -- 'generate_head' | 'graft_head'
       input_image_ref     TEXT NOT NULL,           -- host artifact id of the photo (soft FK)
       params_json         TEXT NOT NULL,
       status              TEXT NOT NULL DEFAULT 'queued',
       output_glb_ref      TEXT,                     -- host artifact id of the GLB
       metadata_json       TEXT,
       error_detail        TEXT,
       created_at          INTEGER NOT NULL,
       started_at          INTEGER,
       finished_at         INTEGER
   );

   CREATE INDEX IF NOT EXISTS ext_faceavatar_idx_jobs_status
       ON ext_faceavatar__jobs (status);

   CREATE INDEX IF NOT EXISTS ext_faceavatar_idx_jobs_created
       ON ext_faceavatar__jobs (created_at);
   ```

5. [ ] **Commit:**
   ```
   feat(faceavatar): domain errors/ids + ext_faceavatar__jobs migration (operation column)
   ```

---

### Task R5 — `storage.rs` (full code, with `operation` column)

The store mirrors trellis2's exactly, adding the `operation` field end-to-end:
`create_job` takes an `operation: &str`, the row carries it, and `into_dto` exposes it
as `operation` on the wire DTO. Every other method (`mark_*`, `get_*`, `list_jobs`,
`clear_output`, `delete_job`, the epoch→ISO helpers, `split_error`) is the trellis2
logic verbatim against the new table name.

**Files**
- `extensions/builtin/faceavatar/rust/src/storage.rs`

**Steps**

1. [ ] Overwrite `src/storage.rs` with:
   ```rust
   use serde::Serialize;
   use serde_json::Value as JsonValue;
   use sqlx::{Row, SqlitePool};

   use crate::domain::{FaceAvatarError, JobId, Result};

   #[derive(Clone)]
   pub struct Store {
       pool: SqlitePool,
   }

   #[derive(Debug, Clone)]
   pub struct GenerationJobRow {
       pub job_id: String,
       pub operation: String,
       pub input_image_ref: String,
       pub params_json: String,
       pub status: String,
       pub output_glb_ref: Option<String>,
       pub metadata_json: Option<String>,
       pub error_detail: Option<String>,
       pub created_at: i64,
       pub started_at: Option<i64>,
       pub finished_at: Option<i64>,
   }

   #[derive(Debug, Serialize)]
   #[serde(rename_all = "camelCase")]
   pub struct GenerationJobDto {
       pub id: String,
       pub operation: String,
       pub input_image_ref: String,
       pub params: JsonValue,
       pub status: String,
       pub glb_ref: Option<String>,
       pub metadata: Option<JsonValue>,
       pub error_code: Option<i64>,
       pub error_message: Option<String>,
       pub created_at: String,
       pub updated_at: String,
   }

   fn status_to_wire(status: &str) -> &str {
       match status {
           "completed" => "succeeded",
           other => other,
       }
   }

   fn epoch_to_iso(secs: i64) -> String {
       let secs = secs.max(0);
       let days = secs / 86_400;
       let rem = secs % 86_400;
       let (hh, mm, ss) = (rem / 3600, (rem % 3600) / 60, rem % 60);
       let (year, month, day) = civil_from_days(days);
       format!("{year:04}-{month:02}-{day:02}T{hh:02}:{mm:02}:{ss:02}Z")
   }

   const fn civil_from_days(z: i64) -> (i64, i64, i64) {
       let z = z + 719_468;
       let era = if z >= 0 { z } else { z - 146_096 } / 146_097;
       let doe = z - era * 146_097;
       let yoe = (doe - doe / 1460 + doe / 36_524 - doe / 146_096) / 365;
       let y = yoe + era * 400;
       let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
       let mp = (5 * doy + 2) / 153;
       let d = doy - (153 * mp + 2) / 5 + 1;
       let m = if mp < 10 { mp + 3 } else { mp - 9 };
       (if m <= 2 { y + 1 } else { y }, m, d)
   }

   impl GenerationJobRow {
       #[must_use]
       pub fn into_dto(self) -> GenerationJobDto {
           let params = serde_json::from_str(&self.params_json).unwrap_or(JsonValue::Null);
           let metadata = self
               .metadata_json
               .as_deref()
               .and_then(|s| serde_json::from_str(s).ok());
           let updated = self
               .finished_at
               .or(self.started_at)
               .unwrap_or(self.created_at);
           let (error_code, error_message) = split_error(self.error_detail.as_deref());
           GenerationJobDto {
               id: self.job_id,
               operation: self.operation,
               input_image_ref: self.input_image_ref,
               params,
               status: status_to_wire(&self.status).to_string(),
               glb_ref: self.output_glb_ref,
               metadata,
               error_code,
               error_message,
               created_at: epoch_to_iso(self.created_at),
               updated_at: epoch_to_iso(updated),
           }
       }
   }

   /// The dispatcher persists worker failures as `"<code>|<message>"`. Split that
   /// back into `(errorCode, errorMessage)`; plain strings carry no code.
   fn split_error(detail: Option<&str>) -> (Option<i64>, Option<String>) {
       let Some(raw) = detail else {
           return (None, None);
       };
       if let Some((code, msg)) = raw.split_once('|') {
           if let Ok(code) = code.trim().parse::<i64>() {
               return (Some(code), Some(msg.to_string()));
           }
       }
       (None, Some(raw.to_string()))
   }

   fn now_secs() -> i64 {
       use std::time::{SystemTime, UNIX_EPOCH};
       SystemTime::now()
           .duration_since(UNIX_EPOCH)
           .map(|d| d.as_secs().cast_signed())
           .unwrap_or(0)
   }

   impl Store {
       #[must_use]
       pub const fn new(pool: SqlitePool) -> Self {
           Self { pool }
       }

       #[must_use]
       pub const fn pool(&self) -> &SqlitePool {
           &self.pool
       }

       pub async fn create_job(
           &self,
           job_id: &JobId,
           operation: &str,
           input_image_ref: &str,
           params_json: &str,
       ) -> Result<()> {
           sqlx::query(
               "INSERT INTO ext_faceavatar__jobs \
                (job_id, operation, input_image_ref, params_json, status, created_at) \
                VALUES (?, ?, ?, ?, 'queued', ?)",
           )
           .bind(job_id.as_str())
           .bind(operation)
           .bind(input_image_ref)
           .bind(params_json)
           .bind(now_secs())
           .execute(&self.pool)
           .await?;
           Ok(())
       }

       pub async fn mark_running(&self, job_id: &JobId) -> Result<()> {
           sqlx::query(
               "UPDATE ext_faceavatar__jobs SET status = 'running', started_at = ? \
                WHERE job_id = ? AND status = 'queued'",
           )
           .bind(now_secs())
           .bind(job_id.as_str())
           .execute(&self.pool)
           .await?;
           Ok(())
       }

       pub async fn mark_completed(
           &self,
           job_id: &JobId,
           output_glb_ref: Option<&str>,
           metadata_json: Option<&str>,
       ) -> Result<()> {
           sqlx::query(
               "UPDATE ext_faceavatar__jobs \
                SET status = 'completed', output_glb_ref = ?, metadata_json = ?, finished_at = ? \
                WHERE job_id = ?",
           )
           .bind(output_glb_ref)
           .bind(metadata_json)
           .bind(now_secs())
           .bind(job_id.as_str())
           .execute(&self.pool)
           .await?;
           Ok(())
       }

       pub async fn mark_failed(&self, job_id: &JobId, error_detail: &str) -> Result<()> {
           sqlx::query(
               "UPDATE ext_faceavatar__jobs \
                SET status = 'failed', error_detail = ?, finished_at = ? \
                WHERE job_id = ?",
           )
           .bind(error_detail)
           .bind(now_secs())
           .bind(job_id.as_str())
           .execute(&self.pool)
           .await?;
           Ok(())
       }

       pub async fn mark_cancelled(&self, job_id: &JobId) -> Result<()> {
           sqlx::query(
               "UPDATE ext_faceavatar__jobs SET status = 'cancelled', finished_at = ? \
                WHERE job_id = ? AND status IN ('queued', 'running')",
           )
           .bind(now_secs())
           .bind(job_id.as_str())
           .execute(&self.pool)
           .await?;
           Ok(())
       }

       pub async fn get_job(&self, job_id: &str) -> Result<GenerationJobRow> {
           self.get_job_opt(job_id)
               .await?
               .ok_or_else(|| FaceAvatarError::not_found(format!("generation job {job_id} not found")))
       }

       pub async fn get_job_opt(&self, job_id: &str) -> Result<Option<GenerationJobRow>> {
           let row = sqlx::query(
               "SELECT job_id, operation, input_image_ref, params_json, status, output_glb_ref, \
                metadata_json, error_detail, created_at, started_at, finished_at \
                FROM ext_faceavatar__jobs WHERE job_id = ?",
           )
           .bind(job_id)
           .fetch_optional(&self.pool)
           .await?;
           Ok(row.as_ref().map(map_job_row))
       }

       pub async fn list_jobs(&self, limit: i64) -> Result<Vec<GenerationJobRow>> {
           let rows = sqlx::query(
               "SELECT job_id, operation, input_image_ref, params_json, status, output_glb_ref, \
                metadata_json, error_detail, created_at, started_at, finished_at \
                FROM ext_faceavatar__jobs ORDER BY created_at DESC LIMIT ?",
           )
           .bind(limit.clamp(1, 500))
           .fetch_all(&self.pool)
           .await?;
           Ok(rows.iter().map(map_job_row).collect())
       }

       /// Detach a job's produced GLB from the artifacts listing by nulling its
       /// `output_glb_ref`. Returns `true` when a ref was cleared. The history row
       /// (and its status/timestamps) is kept so the run still shows in Runs.
       pub async fn clear_output(&self, job_id: &str) -> Result<bool> {
           let result = sqlx::query(
               "UPDATE ext_faceavatar__jobs SET output_glb_ref = NULL \
                WHERE job_id = ? AND output_glb_ref IS NOT NULL",
           )
           .bind(job_id)
           .execute(&self.pool)
           .await?;
           Ok(result.rows_affected() > 0)
       }

       /// Remove a generation job row from history. Returns `true` when a row was
       /// deleted. The produced GLB (if any) is left on disk — this only drops the
       /// history entry.
       pub async fn delete_job(&self, job_id: &str) -> Result<bool> {
           let result = sqlx::query("DELETE FROM ext_faceavatar__jobs WHERE job_id = ?")
               .bind(job_id)
               .execute(&self.pool)
               .await?;
           Ok(result.rows_affected() > 0)
       }
   }

   fn map_job_row(row: &sqlx::sqlite::SqliteRow) -> GenerationJobRow {
       GenerationJobRow {
           job_id: row.get("job_id"),
           operation: row.get("operation"),
           input_image_ref: row.get("input_image_ref"),
           params_json: row.get("params_json"),
           status: row.get("status"),
           output_glb_ref: row.get("output_glb_ref"),
           metadata_json: row.get("metadata_json"),
           error_detail: row.get("error_detail"),
           created_at: row.get("created_at"),
           started_at: row.get("started_at"),
           finished_at: row.get("finished_at"),
       }
   }
   ```

2. [ ] **Commit:**
   ```
   feat(faceavatar): storage Store with operation column + camelCase DTO
   ```

---

### Task R6 — `backend_client.rs`, `dispatcher.rs`, `node_events.rs` (RPC methods + notifications + overlay)

The `LeaseProvider`/`BackendClient`/`GenerationChannels`/`spawn_generation` mechanics are
byte-identical to trellis2 (refcount lease, salvage-on-crash, SSE relay). Only the
**method-name constants** and **notification method strings** and the **stage→node
overlay map** change.

**Files**
- `extensions/builtin/faceavatar/rust/src/backend_client.rs`
- `extensions/builtin/faceavatar/rust/src/dispatcher.rs`
- `extensions/builtin/faceavatar/rust/src/node_events.rs`

**Steps**

1. [ ] In `src/backend_client.rs`, replace the `methods` module with the faceavatar RPC
   surface (bare op names + a single `cancel`; keep `release_memory`):
   ```rust
   pub mod methods {
       pub const HEALTH: &str = "health";
       pub const GENERATE_HEAD: &str = "generate_head";
       pub const GRAFT_HEAD: &str = "graft_head";
       pub const CANCEL: &str = "cancel";
       pub const RELEASE_MEMORY: &str = "runtime.release_memory";
   }
   ```
   Everything else in this file (the `BackendClient`, `LeaseFactory` trait,
   `LeaseProvider` with `acquire_for_generation` / `end_generation` / `current` /
   `current_if_ready` / `stop`, `is_serviceable`, `lease_error_to_domain`, the
   `release_when_idle_tests` module) is unchanged from trellis2 (already renamed by R2
   — `FaceAvatarError` references in `lease_error_to_domain` are correct).

2. [ ] In `src/dispatcher.rs`, change the terminal-method constants to the faceavatar
   namespace (top of file):
   ```rust
   pub const DONE_METHOD: &str = "faceavatar.generate.done";
   pub const ERROR_METHOD: &str = "faceavatar.generate.error";
   ```
   The `GenerationTask.method` doc-comment should be updated to mention
   `generate_head`/`graft_head`; functionally `method: &'static str` already carries
   whichever RPC the router fired. The salvage logic, relay loop, terminal push, and
   `end_generation` call are all unchanged from trellis2. **The relay filter** that
   drops the worker's duplicate `done`/`error` frame keys off `DONE_METHOD`/`ERROR_METHOD`,
   so the worker MUST emit `faceavatar.generate.done` / `faceavatar.generate.error`
   (frozen contract — P3 worker matches this). The `done` frame the dispatcher itself
   pushes uses `glbRef` + `metadata` keys (unchanged).

3. [ ] Overwrite `src/node_events.rs` to map the faceavatar pipeline onto coarse overlay
   nodes. The worker emits `faceavatar.generate.progress` with `stage` + `step`/`total`.
   Pipeline stages: `arcfit` (ArcFace/FLAME identity fit) → `flame` (mesh build) →
   `graft` (weld onto base, graft_head only) → `texture` (back-projection / blend) →
   `export`. For `generate_head` there is no `graft` stage; the tracker tolerates that
   (a missing node is simply never started, and `on_success` completes whatever remains).
   Full file:
   ```rust
   //! Maps the faceavatar worker's generation notifications onto the deployment's
   //! Workflow Graph node ids, so the dispatcher can drive the live overlay
   //! (spec 057 US2).
   //!
   //! The worker emits `faceavatar.generate.progress` with `stage` + `step`/`total`.
   //! The SSE frame relays the worker's `stage` string VERBATIM (this module never
   //! filters it). This tracker is only the graph-overlay projection: it folds the
   //! worker's fine-grained ordered stages onto coarse overlay nodes. `graft_head`
   //! walks all five; `generate_head` skips `graft`. Unrecognized stages are
   //! attributed to the currently-active node rather than dropped, so a new worker
   //! stage never blanks the overlay.

   use serde_json::Value;

   /// Workflow node ids — must match `recipes/faceavatar_*.yaml`.
   pub mod node {
       pub const ARCFIT: &str = "arc_fit";
       pub const FLAME: &str = "flame_build";
       pub const GRAFT: &str = "graft_weld";
       pub const TEXTURE: &str = "texture";
       pub const EXPORT: &str = "glb_export";
   }

   /// Worker progress stage strings (mirror `worker/.../rpc.py` stages).
   pub mod stage {
       pub const ARCFIT: &str = "arcfit";
       pub const FLAME: &str = "flame";
       pub const GRAFT: &str = "graft";
       pub const TEXTURE: &str = "texture";
       pub const EXPORT: &str = "export";
   }

   /// Worker notification method strings.
   mod method {
       pub const PROGRESS: &str = "faceavatar.generate.progress";
   }

   /// A node lifecycle transition the dispatcher should publish.
   #[derive(Debug, Clone, PartialEq, Eq)]
   pub enum Transition {
       Started(&'static str),
       Progress(&'static str, u8),
       Completed(&'static str),
       Failed(&'static str),
   }

   /// The ordered pipeline of nodes a generation walks through.
   const PIPELINE: &[&str] = &[
       node::ARCFIT,
       node::FLAME,
       node::GRAFT,
       node::TEXTURE,
       node::EXPORT,
   ];

   /// Stateful translator from worker notifications to node transitions for one
   /// generation. Tracks which node is active so out-of-order stages still emit a
   /// monotonic Started→Completed sequence.
   #[derive(Debug, Default)]
   pub struct StageTracker {
       active_index: Option<usize>,
   }

   impl StageTracker {
       #[must_use]
       pub fn new() -> Self {
           Self::default()
       }

       /// Fold a worker stage onto a coarse overlay node + its pipeline index.
       /// Unrecognized stages return `None`; the caller attributes them to the
       /// currently-active node so the overlay never loses a worker stage.
       fn stage_to_node(stage_name: &str) -> Option<(usize, &'static str)> {
           match stage_name {
               "preprocess" | "detect" | "arcface" | stage::ARCFIT => Some((0, node::ARCFIT)),
               "fit" | stage::FLAME => Some((1, node::FLAME)),
               "align" | "weld" | stage::GRAFT => Some((2, node::GRAFT)),
               "project" | "blend" | stage::TEXTURE => Some((3, node::TEXTURE)),
               "mesh" | "glb" | stage::EXPORT => Some((4, node::EXPORT)),
               _ => None,
           }
       }

       fn active_node(&self) -> &'static str {
           self.active_index.map_or(node::ARCFIT, |i| PIPELINE[i])
       }

       fn percent(step: u64, total: u64) -> u8 {
           if total == 0 {
               return 0;
           }
           let pct = (step.saturating_mul(100) / total).min(100);
           u8::try_from(pct).unwrap_or(100)
       }

       /// Feed one worker notification; returns the transitions to publish.
       pub fn on_notification(&mut self, method_name: &str, params: &Value) -> Vec<Transition> {
           if method_name != method::PROGRESS {
               return Vec::new();
           }
           let Some(stage_name) = params.get("stage").and_then(Value::as_str) else {
               return Vec::new();
           };
           let step = params.get("step").and_then(Value::as_u64).unwrap_or(0);
           let total = params.get("total").and_then(Value::as_u64).unwrap_or(0);

           // Unknown worker stage: don't drop it — emit progress on whichever node
           // is currently active (defaulting to the first), keeping the overlay live.
           let Some((index, target)) = Self::stage_to_node(stage_name) else {
               let active = self.active_index.unwrap_or(0);
               let mut out = Vec::new();
               if self.active_index.is_none() {
                   self.active_index = Some(0);
                   out.push(Transition::Started(PIPELINE[0]));
               }
               out.push(Transition::Progress(PIPELINE[active], Self::percent(step, total)));
               return out;
           };

           let mut out = Vec::new();
           // Entering a new stage completes every earlier still-open stage and
           // starts the target node once. `generate_head` skips `graft`, so the
           // take/skip range simply closes any nodes between the old and new index.
           match self.active_index {
               Some(current) if current == index => {}
               Some(current) if current < index => {
                   for &node in PIPELINE.iter().take(index).skip(current) {
                       out.push(Transition::Completed(node));
                   }
                   out.push(Transition::Started(target));
                   self.active_index = Some(index);
               }
               Some(_) => {
                   // A stage arriving out of order (lower index): just re-mark active.
                   out.push(Transition::Started(target));
                   self.active_index = Some(index);
               }
               None => {
                   out.push(Transition::Started(target));
                   self.active_index = Some(index);
               }
           }

           out.push(Transition::Progress(target, Self::percent(step, total)));
           out
       }

       /// The generation completed successfully — complete every node from the
       /// active one through export.
       pub fn on_success(&mut self) -> Vec<Transition> {
           let from = self.active_index.unwrap_or(0);
           let mut out = Vec::new();
           for &node in PIPELINE.iter().skip(from) {
               out.push(Transition::Completed(node));
           }
           self.active_index = Some(PIPELINE.len() - 1);
           out
       }

       /// The generation failed — fail whichever node was active.
       pub fn on_failure(&mut self) -> Vec<Transition> {
           vec![Transition::Failed(self.active_node())]
       }
   }

   #[cfg(test)]
   mod tests {
       use super::*;
       use serde_json::json;

       fn prog(stage_name: &str, step: u64, total: u64) -> Value {
           json!({ "stage": stage_name, "step": step, "total": total })
       }

       #[test]
       fn first_progress_starts_arcfit() {
           let mut t = StageTracker::new();
           let out = t.on_notification(method::PROGRESS, &prog(stage::ARCFIT, 0, 12));
           assert_eq!(out.first(), Some(&Transition::Started(node::ARCFIT)));
           assert!(out.contains(&Transition::Progress(node::ARCFIT, 0)));
       }

       #[test]
       fn entering_flame_completes_arcfit_and_starts_flame() {
           let mut t = StageTracker::new();
           t.on_notification(method::PROGRESS, &prog(stage::ARCFIT, 6, 12));
           let out = t.on_notification(method::PROGRESS, &prog(stage::FLAME, 1, 4));
           assert!(out.contains(&Transition::Completed(node::ARCFIT)));
           assert!(out.contains(&Transition::Started(node::FLAME)));
       }

       #[test]
       fn generate_head_skips_graft_completing_intermediate_nodes() {
           // arcfit -> flame -> (skip graft) -> texture closes flame AND graft.
           let mut t = StageTracker::new();
           t.on_notification(method::PROGRESS, &prog(stage::FLAME, 1, 2));
           let out = t.on_notification(method::PROGRESS, &prog(stage::TEXTURE, 1, 2));
           assert!(out.contains(&Transition::Completed(node::FLAME)));
           assert!(out.contains(&Transition::Completed(node::GRAFT)));
           assert!(out.contains(&Transition::Started(node::TEXTURE)));
       }

       #[test]
       fn graft_stage_maps_to_graft_node() {
           let mut t = StageTracker::new();
           let out = t.on_notification(method::PROGRESS, &prog(stage::GRAFT, 1, 3));
           assert!(out.contains(&Transition::Started(node::GRAFT)));
       }

       #[test]
       fn percent_scales_with_step() {
           let mut t = StageTracker::new();
           let out = t.on_notification(method::PROGRESS, &prog(stage::ARCFIT, 6, 12));
           assert!(out.contains(&Transition::Progress(node::ARCFIT, 50)));
       }

       #[test]
       fn success_completes_all_remaining_nodes() {
           let mut t = StageTracker::new();
           t.on_notification(method::PROGRESS, &prog(stage::FLAME, 4, 4));
           let out = t.on_success();
           assert!(out.contains(&Transition::Completed(node::FLAME)));
           assert!(out.contains(&Transition::Completed(node::EXPORT)));
       }

       #[test]
       fn failure_during_arcfit_fails_arcfit() {
           let mut t = StageTracker::new();
           t.on_notification(method::PROGRESS, &prog(stage::ARCFIT, 1, 12));
           assert_eq!(t.on_failure(), vec![Transition::Failed(node::ARCFIT)]);
       }

       #[test]
       fn unknown_stage_is_attributed_not_dropped() {
           let mut t = StageTracker::new();
           let out = t.on_notification(method::PROGRESS, &prog("bogus", 1, 2));
           assert!(
               out.iter()
                   .any(|tr| matches!(tr, Transition::Progress(node::ARCFIT, _))),
               "unknown stage before any known stage maps to first node: {out:?}"
           );
       }
   }
   ```

   > Note the `match` arm change from trellis2: trellis2's `Some(current)` arm assumed
   > forward-only progress; faceavatar adds an explicit `current < index` / out-of-order
   > guard because a `generate_head` run legitimately jumps `flame`→`texture` skipping
   > `graft`. The `take(index).skip(current)` range over `PIPELINE` closes every node in
   > between (including the skipped `graft`), which is why `generate_head_skips_graft_*`
   > passes.

4. [ ] The `dispatcher.rs` `tests` module references `node::SPARSE`/`stage::EXPORT`. After
   R2 those still say `node::SPARSE` (which no longer exists). Fix the dispatcher test
   module to the faceavatar nodes:
   ```rust
   #[test]
   fn started_transition_publishes_node_started_keyed_by_run() {
       let (bus, emitter) = fixture();
       emit_transition(&emitter, &Transition::Started(node::ARCFIT));
       let published = bus.replay_after(None);
       assert_eq!(published.len(), 1);
       match &published[0].event {
           NexusEvent::NodeStarted { run_id, node_id } => {
               assert_eq!(run_id, "run-x");
               assert_eq!(node_id, "arc_fit");
           }
           other => panic!("expected NodeStarted, got {other:?}"),
       }
   }

   #[test]
   fn progress_completed_failed_map_to_their_variants() {
       let (bus, emitter) = fixture();
       emit_transition(&emitter, &Transition::Progress(node::FLAME, 42));
       emit_transition(&emitter, &Transition::Completed(node::EXPORT));
       emit_transition(&emitter, &Transition::Failed(node::ARCFIT));
       let ev = bus.replay_after(None);
       assert!(matches!(
           ev[0].event,
           NexusEvent::NodeProgress { percent: 42, .. }
       ));
       assert!(matches!(ev[1].event, NexusEvent::NodeCompleted { .. }));
       assert!(matches!(ev[2].event, NexusEvent::NodeFailed { .. }));
   }

   #[test]
   fn stage_strings_match_node_events_module() {
       assert_eq!(stage::ARCFIT, "arcfit");
       assert_eq!(stage::EXPORT, "export");
   }
   ```
   (The `use crate::node_events::{node, stage};` import at the top of the dispatcher test
   module stays.)

5. [ ] **Commit:**
   ```
   feat(faceavatar): RPC method surface + faceavatar notification namespace + overlay map
   ```

---

### Task R7 — `host_adapter.rs` (model families + worker module + env)

Mechanically a rename (R2 already changed types, `NEXUS_3D_FACEAVATAR_RUNTIME`,
`FACEAVATAR_MODELS_DIR`, `faceavatar_worker`, tracing targets). The one **content**
change is `MODEL_FAMILIES` (FLAME / insightface / Arc2Avatar mirrors) and the doc
comment naming the runtime profiles.

**Files**
- `extensions/builtin/faceavatar/rust/src/host_adapter.rs`

**Steps**

1. [ ] Replace the `MODEL_FAMILIES` const with the faceavatar artifact families. Exact
   mirror ids are finalized by P1/P3 (non-gated where possible — same playbook trellis2
   used for dinov3→kiennt120). Use these placeholders and flag the spike:
   ```rust
   /// Model-store families the worker resolves at load. Each family's blob dir is
   /// merged (hardlink, copy fallback) into one models directory the worker reads.
   /// TODO(gpu-spike): finalize exact non-gated mirror ids during the Arc2Avatar
   /// CUDA bring-up (FLAME + insightface/ArcFace + Arc2Avatar ckpts). Mirror the
   /// trellis2 dinov3→kiennt120 swap for any gated source.
   const MODEL_FAMILIES: &[&str] = &[
       "huggingface:Arc2Avatar/arc2avatar",
       "huggingface:DICTA/flame-2020",
       "huggingface:deepinsight/insightface-antelopev2",
   ];
   ```

2. [ ] Confirm the `MODULE_NAME` const, the launch-spec env (`NEXUS_3D_FACEAVATAR_RUNTIME`,
   `FACEAVATAR_MODELS_DIR`), and the `acquire`/handshake (`methods::HEALTH` → now `"health"`)
   are correct after R2. The handshake call site reads:
   ```rust
   match inner
       .send_rpc_with_timeout(methods::HEALTH, serde_json::json!({}), timeout)
       .await
   ```
   `methods::HEALTH` is now `"health"` (R6) — verify the worker P3 answers `health`.
   The doc comment at the top of the file should read:
   ```rust
   /// Spawns the faceavatar worker over stdio. The runtime profile (`fake` for
   /// CI/offline, `gb10` for GPU) is selected by the `NEXUS_3D_FACEAVATAR_RUNTIME`
   /// env the worker reads at startup.
   ```

3. [ ] **Commit:**
   ```
   feat(faceavatar): host_adapter model families (FLAME/ArcFace/Arc2Avatar) + worker wiring
   ```

---

### Task R8 — Router: `mod.rs`, `render.rs` (BOTH operators), `runs.rs`, `media.rs`, `artifacts.rs`, `uploads.rs`, `capabilities.rs`

`media.rs`, `uploads.rs`, `artifacts.rs`, `capabilities.rs` are pure copies (R2 already
renamed `Trellis2Error`→`FaceAvatarError` and the `faceavatar-meshes.zip` filename).
`mod.rs`'s route list changes. `runs.rs` gains an operation-aware label. `render.rs` is
**substantially rewritten** to expose `generate_head` + `graft_head` (replacing
generate/refine/project).

**Files**
- `extensions/builtin/faceavatar/rust/src/router/mod.rs`
- `extensions/builtin/faceavatar/rust/src/router/render.rs`
- `extensions/builtin/faceavatar/rust/src/router/runs.rs`
- `extensions/builtin/faceavatar/rust/src/router/media.rs` (copy — verify only)
- `extensions/builtin/faceavatar/rust/src/router/artifacts.rs` (copy — verify + label)
- `extensions/builtin/faceavatar/rust/src/router/uploads.rs` (copy — verify only)
- `extensions/builtin/faceavatar/rust/src/router/capabilities.rs` (copy — verify only)

**Steps**

1. [ ] `src/router/mod.rs` — keep the `AppState`, `ErrorEnvelope`, `IntoResponse for
   FaceAvatarError`, `build_router` (the merge order is unchanged), and update
   `http_routes()` to the faceavatar route set:
   ```rust
   #[must_use]
   pub fn http_routes() -> Vec<String> {
       vec![
           "/capabilities".into(),
           "/generate_head/start".into(),
           "/graft_head/start".into(),
           "/generate/jobs".into(),
           "/generate/jobs/{job_id}".into(),
           "/generate/jobs/{job_id}/cancel".into(),
           "/generate/jobs/{job_id}/events".into(),
           "/generate/jobs/{job_id}/output".into(),
           "/media/{ref}".into(),
           "/uploads".into(),
           "/deployments/{deployment_id}/runs".into(),
           "/deployments/{deployment_id}/artifacts".into(),
           "/deployments/{deployment_id}/artifacts.zip".into(),
           "/deployments/{deployment_id}/artifacts/{job_id}".into(),
           "/deployments/{deployment_id}/artifacts/{job_id}/download".into(),
       ]
   }
   ```
   The `tracing::error!(target: "faceavatar::api", ...)` line and the rest of the file
   are unchanged from the renamed copy.

2. [ ] Overwrite `src/router/render.rs` with the two-operator router. `generate_head`
   mirrors trellis2's `start` (single image input + params, strip path aliases, inject
   absolute `image` + host `output_path`). `graft_head` mirrors trellis2's refine shape
   (image + base_mesh + graft knobs) but with the faceavatar param surface. `create_job`
   now passes the `operation` string. `cancel` reads the job's `operation` to send the
   right cancel RPC. Full file:
   ```rust
   use axum::extract::{Path, Query, State};
   use axum::response::sse::{Event, KeepAlive, Sse};
   use axum::response::{IntoResponse, Json, Response};
   use axum::routing::{get, post};
   use axum::Router;
   use serde::Deserialize;
   use serde_json::{json, Value as JsonValue};
   use std::convert::Infallible;

   use nexus_events::emitter::RunNodeEmitter;

   use crate::backend_client::methods;
   use crate::dispatcher::{spawn_generation, GenerationTask, DONE_METHOD, ERROR_METHOD};
   use crate::domain::{FaceAvatarError, JobId, Result};
   use crate::router::AppState;
   use crate::storage::GenerationJobRow;

   /// Operation discriminants persisted in `ext_faceavatar__jobs.operation`.
   const OP_GENERATE_HEAD: &str = "generate_head";
   const OP_GRAFT_HEAD: &str = "graft_head";

   pub fn router() -> Router<AppState> {
       Router::new()
           .route("/generate_head/start", post(start_generate_head))
           .route("/graft_head/start", post(start_graft_head))
           .route("/generate/jobs", get(list_jobs))
           .route("/generate/jobs/{job_id}", get(get_job).delete(delete_job))
           .route("/generate/jobs/{job_id}/cancel", post(cancel))
           .route("/generate/jobs/{job_id}/events", get(events))
   }

   // ---- generate_head: photo -> identity bust GLB -----------------------------

   #[derive(Debug, Deserialize)]
   struct GenerateHeadRequest {
       /// Host artifact id / workspace-relative ref of the input photo (required).
       image: String,
       #[serde(default)]
       params: JsonValue,
   }

   async fn start_generate_head(
       State(state): State<AppState>,
       Json(body): Json<GenerateHeadRequest>,
   ) -> Response {
       match start_generate_head_impl(&state, body).await {
           Ok(job_id) => Json(json!({ "jobId": job_id.as_str() })).into_response(),
           Err(err) => err.into_response(),
       }
   }

   async fn start_generate_head_impl(state: &AppState, body: GenerateHeadRequest) -> Result<JobId> {
       if body.image.trim().is_empty() {
           return Err(FaceAvatarError::validation("image artifact ref is required"));
       }

       // Resolve the workspace-RELATIVE image ref to ABSOLUTE via the media guard;
       // the worker's contract is absolute paths.
       let image_abs = crate::router::media::resolve_under_root(&state.workspace_dir, &body.image)
           .await
           .map_err(|_| FaceAvatarError::validation("image ref not found in workspace"))?;
       let image_abs = image_abs.to_string_lossy().to_string();

       let prepared = prepare_generate_params(state, &image_abs, body.params);
       let params_json = serde_json::to_string(&prepared)?;

       spawn_op(
           state,
           OP_GENERATE_HEAD,
           methods::GENERATE_HEAD,
           &body.image,
           &params_json,
           prepared,
       )
       .await
   }

   /// Build the worker `generate_head` params: carry the caller's params, STRIP any
   /// client-supplied path aliases, then set the host-chosen ABSOLUTE `image` and
   /// `output_path`. Stripping is the path-injection guard — the worker honours
   /// `output_path`/`image_path`/`image`, so they must never come from the client.
   /// Identity tunables (`seed`/`expression`/`texture`/`crop`/`arc_iters`/`residency`)
   /// pass through untouched. Pure data shaping — no I/O.
   fn prepare_generate_params(state: &AppState, image_abs: &str, params: JsonValue) -> JsonValue {
       let mut obj = as_object(params);
       strip_path_aliases(&mut obj);
       obj.insert("image".to_string(), JsonValue::String(image_abs.to_string()));
       inject_output_path(state, &mut obj);
       JsonValue::Object(obj)
   }

   // ---- graft_head: base GLB + photo -> identity-grafted head GLB --------------

   #[derive(Debug, Deserialize)]
   struct GraftHeadRequest {
       /// Host artifact id / workspace-relative ref of the photo (required).
       image: String,
       /// Workspace-relative ref of the base GLB to graft onto (required). This is
       /// an OPAQUE input artifact (e.g. a TRELLIS output); faceavatar never names
       /// or imports trellis — it only reads a GLB the user supplied.
       base_mesh: String,
       #[serde(default)]
       params: JsonValue,
   }

   async fn start_graft_head(
       State(state): State<AppState>,
       Json(body): Json<GraftHeadRequest>,
   ) -> Response {
       match start_graft_head_impl(&state, body).await {
           Ok(job_id) => Json(json!({ "jobId": job_id.as_str() })).into_response(),
           Err(err) => err.into_response(),
       }
   }

   async fn start_graft_head_impl(state: &AppState, body: GraftHeadRequest) -> Result<JobId> {
       if body.image.trim().is_empty() {
           return Err(FaceAvatarError::validation("image artifact ref is required"));
       }
       if body.base_mesh.trim().is_empty() {
           return Err(FaceAvatarError::validation("base_mesh ref is required"));
       }

       // Resolve both client-supplied refs to ABSOLUTE through the media guard
       // (rejects `..`/absolute); the worker's contract is absolute paths.
       let image_abs = crate::router::media::resolve_under_root(&state.workspace_dir, &body.image)
           .await
           .map_err(|_| FaceAvatarError::validation("image ref not found in workspace"))?;
       let image_abs = image_abs.to_string_lossy().to_string();

       let mesh_abs = crate::router::media::resolve_under_root(&state.workspace_dir, &body.base_mesh)
           .await
           .map_err(|_| FaceAvatarError::validation("base_mesh ref not found in workspace"))?;
       let mesh_abs = mesh_abs.to_string_lossy().to_string();

       let prepared = prepare_graft_params(state, &image_abs, &mesh_abs, body.params);
       let params_json = serde_json::to_string(&prepared)?;

       spawn_op(
           state,
           OP_GRAFT_HEAD,
           methods::GRAFT_HEAD,
           &body.image,
           &params_json,
           prepared,
       )
       .await
   }

   /// Build the worker `graft_head` params: carry the caller's params, STRIP every
   /// client-supplied path alias, then set the host-chosen ABSOLUTE `image`,
   /// `base_mesh`/`base_mesh_path`, and a fresh `output_path`. Graft knobs (`seam`,
   /// `keep_hair`, `blend_ring`, `align`, `texture_blend`, `seed`, `arc_iters`,
   /// `residency`) pass through untouched. Pure data shaping — no I/O.
   fn prepare_graft_params(
       state: &AppState,
       image_abs: &str,
       mesh_abs: &str,
       params: JsonValue,
   ) -> JsonValue {
       let mut obj = as_object(params);
       strip_path_aliases(&mut obj);
       obj.remove("base_mesh");
       obj.remove("base_mesh_path");
       obj.insert("image".to_string(), JsonValue::String(image_abs.to_string()));
       obj.insert(
           "base_mesh".to_string(),
           JsonValue::String(mesh_abs.to_string()),
       );
       obj.insert(
           "base_mesh_path".to_string(),
           JsonValue::String(mesh_abs.to_string()),
       );
       inject_output_path(state, &mut obj);
       JsonValue::Object(obj)
   }

   // ---- shared param shaping + spawn -------------------------------------------

   fn as_object(params: JsonValue) -> serde_json::Map<String, JsonValue> {
       match params {
           JsonValue::Object(map) => map,
           JsonValue::Null => serde_json::Map::new(),
           other => {
               let mut map = serde_json::Map::new();
               map.insert("params".to_string(), other);
               map
           }
       }
   }

   /// Strip the path keys the worker honours so a client can never point the worker
   /// at an arbitrary file. The host re-injects the resolved absolute paths.
   fn strip_path_aliases(obj: &mut serde_json::Map<String, JsonValue>) {
       for key in [
           "output_path",
           "image_path",
           "ref_image_path",
           "image",
       ] {
           obj.remove(key);
       }
   }

   /// Insert a fresh host-chosen `output_path` under the workspace meshes dir.
   fn inject_output_path(state: &AppState, obj: &mut serde_json::Map<String, JsonValue>) {
       let job_dir = JobId::new();
       let out = state
           .workspace_dir
           .join("meshes")
           .join(job_dir.as_str())
           .join("out.glb");
       obj.insert(
           "output_path".to_string(),
           JsonValue::String(out.to_string_lossy().to_string()),
       );
   }

   /// Acquire the worker (may spawn) BEFORE any DB row so a spawn failure orphans
   /// nothing, persist the job with its `operation`, register the SSE sink, then
   /// hand the refcount to the spawned task. Shared by both operators.
   async fn spawn_op(
       state: &AppState,
       operation: &str,
       method: &'static str,
       input_image_ref: &str,
       params_json: &str,
       prepared: JsonValue,
   ) -> Result<JobId> {
       let client = state.provider.acquire_for_generation().await?;
       let guard = GenerationGuard::new(state.provider.clone());

       let job_id = JobId::new();
       state
           .store
           .create_job(&job_id, operation, input_image_ref, params_json)
           .await?;

       // Register the per-job event sink before returning `jobId` so a client that
       // opens the SSE stream immediately after start always sees every frame.
       state.channels.register(job_id.as_str()).await;

       // When the host wired its event bus, publish per-node status for this run so
       // the deployment's Workflow Graph tab animates (spec 057). run_id = job_id.
       let emitter = state
           .event_bus
           .clone()
           .map(|bus| RunNodeEmitter::new(bus, job_id.as_str().to_string()));

       // The spawned task now owns the refcount; disarm so the guard doesn't release
       // it. `spawn_generation` calls `end_generation` on exit.
       guard.disarm();
       spawn_generation(GenerationTask {
           job_id: job_id.clone(),
           method,
           params: prepared,
           client,
           store: state.store.clone(),
           channels: state.channels.clone(),
           emitter,
           provider: state.provider.clone(),
           workspace_dir: state.workspace_dir.clone(),
       });

       Ok(job_id)
   }

   /// Releases one acquired-but-not-yet-spawned generation refcount on drop, so an
   /// error between `acquire_for_generation` and `spawn_generation` never leaks the
   /// worker lease. Call [`Self::disarm`] once the spawned task owns the refcount.
   struct GenerationGuard {
       provider: Option<std::sync::Arc<crate::backend_client::LeaseProvider>>,
   }

   impl GenerationGuard {
       const fn new(provider: std::sync::Arc<crate::backend_client::LeaseProvider>) -> Self {
           Self {
               provider: Some(provider),
           }
       }
       fn disarm(mut self) {
           self.provider = None;
       }
   }

   impl Drop for GenerationGuard {
       fn drop(&mut self) {
           if let Some(provider) = self.provider.take() {
               tokio::spawn(async move { provider.end_generation().await });
           }
       }
   }

   // ---- jobs list / get / delete / cancel / events -----------------------------

   #[derive(Debug, Deserialize)]
   struct ListQuery {
       #[serde(default = "default_limit")]
       limit: i64,
   }

   const fn default_limit() -> i64 {
       25
   }

   async fn list_jobs(State(state): State<AppState>, Query(q): Query<ListQuery>) -> Response {
       match state.store.list_jobs(q.limit).await {
           Ok(rows) => {
               let jobs: Vec<_> = rows.into_iter().map(GenerationJobRow::into_dto).collect();
               Json(json!({ "jobs": jobs })).into_response()
           }
           Err(err) => err.into_response(),
       }
   }

   async fn get_job(State(state): State<AppState>, Path(job_id): Path<String>) -> Response {
       if let Err(err) = JobId::try_from(job_id.as_str()).map_err(FaceAvatarError::from) {
           return err.into_response();
       }
       match state.store.get_job(&job_id).await {
           Ok(row) => Json(row.into_dto()).into_response(),
           Err(err) => err.into_response(),
       }
   }

   async fn delete_job(State(state): State<AppState>, Path(job_id): Path<String>) -> Response {
       if let Err(err) = JobId::try_from(job_id.as_str()).map_err(FaceAvatarError::from) {
           return err.into_response();
       }
       match state.store.delete_job(&job_id).await {
           Ok(_) => {
               // Drop any live event sink for this job; the GLB stays on disk.
               state.channels.remove(&job_id).await;
               Json(json!({ "status": "deleted" })).into_response()
           }
           Err(err) => err.into_response(),
       }
   }

   async fn cancel(State(state): State<AppState>, Path(job_id): Path<String>) -> Response {
       match cancel_impl(&state, &job_id).await {
           Ok(()) => Json(json!({ "status": "cancelled" })).into_response(),
           Err(err) => err.into_response(),
       }
   }

   async fn cancel_impl(state: &AppState, job_id: &str) -> Result<()> {
       let id = JobId::try_from(job_id)?;
       let row = state.store.get_job(id.as_str()).await?;
       if let Some(client) = state.provider.current().await {
           // The `operation` column records which op ran; send the worker a single
           // `cancel` RPC tagged with it (the worker ignores stale ids).
           let _ = client
               .call(
                   methods::CANCEL,
                   json!({ "operation": row.operation, "job_id": id.as_str() }),
               )
               .await;
       }
       state.store.mark_cancelled(&id).await?;
       Ok(())
   }

   fn is_terminal(method: &str) -> bool {
       method == DONE_METHOD || method == ERROR_METHOD
   }

   async fn events(
       State(state): State<AppState>,
       Path(job_id): Path<String>,
   ) -> Sse<impl futures::Stream<Item = std::result::Result<Event, Infallible>>> {
       let subscription = state.channels.subscribe(&job_id).await;
       let fallback = if subscription.is_none() {
           state.store.get_job(&job_id).await.ok()
       } else {
           None
       };

       let stream = async_stream::stream! {
           if let Some(sub) = subscription {
               let mut done = false;
               for note in sub.backlog {
                   if let Ok(payload) = serde_json::to_string(&json!({ "method": note.method, "params": note.params })) {
                       yield Ok(Event::default().data(payload));
                   }
                   if is_terminal(&note.method) {
                       done = true;
                   }
               }
               if !done {
                   if let Some(mut rx) = sub.live {
                       loop {
                           match rx.recv().await {
                               Ok(note) => {
                                   let terminal = is_terminal(&note.method);
                                   if let Ok(payload) = serde_json::to_string(&json!({ "method": note.method, "params": note.params })) {
                                       yield Ok(Event::default().data(payload));
                                   }
                                   if terminal {
                                       break;
                                   }
                               }
                               Err(tokio::sync::broadcast::error::RecvError::Lagged(_)) => continue,
                               Err(tokio::sync::broadcast::error::RecvError::Closed) => break,
                           }
                       }
                   }
               }
           } else if let Some(row) = fallback {
               // No live sink — the job finished and its buffer was reaped. Replay
               // the terminal frame from storage so a late subscriber still settles.
               let frame = terminal_frame(&row);
               if let Ok(payload) = serde_json::to_string(&frame) {
                   yield Ok(Event::default().data(payload));
               }
           }
       };

       Sse::new(stream).keep_alive(KeepAlive::default())
   }

   fn terminal_frame(row: &crate::storage::GenerationJobRow) -> JsonValue {
       match row.status.as_str() {
           "completed" => {
               let metadata = row
                   .metadata_json
                   .as_deref()
                   .and_then(|s| serde_json::from_str::<JsonValue>(s).ok());
               json!({
                   "method": DONE_METHOD,
                   "params": { "glbRef": row.output_glb_ref, "metadata": metadata }
               })
           }
           "failed" => {
               let (code, message) = split_persisted_error(row.error_detail.as_deref());
               json!({
                   "method": ERROR_METHOD,
                   "params": { "code": code, "message": message }
               })
           }
           _ => json!({
               "method": "faceavatar.generate.progress",
               "params": { "stage": row.status.clone(), "step": 0, "total": 0 }
           }),
       }
   }

   /// Failures are stored as `"<code>|<message>"`; recover the numeric code for the
   /// replayed error frame. A plain string falls back to the generic -32603.
   fn split_persisted_error(detail: Option<&str>) -> (i64, String) {
       let raw = detail.unwrap_or_default();
       if let Some((code, msg)) = raw.split_once('|') {
           if let Ok(code) = code.trim().parse::<i64>() {
               return (code, msg.to_string());
           }
       }
       (-32603, raw.to_string())
   }
   ```

3. [ ] `src/router/runs.rs` — the run label should reflect the operation. Replace the
   constant label with an operation-derived one, and update the test fixtures' `row(...)`
   helper to set `operation`. Change `map_run`:
   ```rust
   fn map_run(row: &GenerationJobRow) -> RunRow {
       RunRow {
           id: row.job_id.clone(),
           label: run_label(&row.operation).to_string(),
           status: run_status(&row.status).to_string(),
           started_at: row.started_at.or(Some(row.created_at)).map(|s| s * 1000),
           finished_at: row.finished_at.map(|s| s * 1000),
           duration_ms: duration_ms(row.started_at, row.finished_at),
           detail: run_detail(row),
       }
   }

   /// Human label per operation. Unknown ops fall back to a generic label.
   fn run_label(operation: &str) -> &str {
       match operation {
           "graft_head" => "Identity graft",
           "generate_head" => "Identity head",
           _ => "Face avatar",
       }
   }
   ```
   In the `#[cfg(test)] mod tests` `row(...)` helper, add `operation: "generate_head".into(),`
   to the struct literal, and replace the `label_is_image_to_3d` test with:
   ```rust
   #[test]
   fn label_reflects_operation() {
       let mut r = row("queued");
       r.operation = "generate_head".into();
       assert_eq!(map_run(&r).label, "Identity head");
       r.operation = "graft_head".into();
       assert_eq!(map_run(&r).label, "Identity graft");
   }
   ```
   (The `mesh_summary`/`thousands`/`duration_ms`/`run_status` helpers and their tests are
   unchanged.)

4. [ ] `src/router/artifacts.rs` — pure copy. The `ArtifactRow` `character_display` is a
   cosmetic string; change the two `"Image → 3D"` literals (in `list_artifacts`) to
   `"Face avatar"`. Add `operation: "generate_head".into(),` to the `completed_row(...)`
   test helper struct literal (the `GenerationJobRow` now has the field). No other change.

5. [ ] `src/router/media.rs`, `src/router/uploads.rs`, `src/router/capabilities.rs` —
   pure copies; verify R2 left them building (`FaceAvatarError` references only). No
   functional edits. `capabilities.rs` calls `methods::HEALTH` (now `"health"`) — correct.

6. [ ] **Commit:**
   ```
   feat(faceavatar): router exposes generate_head + graft_head operators
   ```

---

### Task R9 — Tests: fixtures, boundary, render-bridge, runs/artifacts, storage roundtrip

Mirror trellis2's test suite against the two faceavatar operators + the new `operation`
column, plus a **NEW `boundary_test.rs`** (the design spec §5 requires it; trellis2 had
none). The fixture mock lease must answer the faceavatar RPC names and emit the
faceavatar notification namespace.

**Files**
- `extensions/builtin/faceavatar/rust/tests/fixtures/mod.rs` (copy — verify)
- `extensions/builtin/faceavatar/rust/tests/fixtures/mock_lease.rs` (rewrite RPC names)
- `extensions/builtin/faceavatar/rust/tests/boundary_test.rs` (NEW)
- `extensions/builtin/faceavatar/rust/tests/render_bridge_test.rs` (rewrite for two ops)
- `extensions/builtin/faceavatar/rust/tests/runs_artifacts_test.rs` (seed `operation`)
- `extensions/builtin/faceavatar/rust/tests/storage_roundtrip_test.rs` (pass `operation`)
- `extensions/builtin/faceavatar/rust/tests/manifest_schema_test.rs` (ids — see note)

**Steps**

1. [ ] `tests/fixtures/mod.rs` — already correct after R2 (`faceavatar_extension::MIGRATIONS`).
   Verify it reads:
   ```rust
   for migration in faceavatar_extension::MIGRATIONS {
       sqlx::raw_sql(migration.sql)
           .execute(&pool)
           .await
           .unwrap_or_else(|e| panic!("migration {} failed: {e}", migration.name));
   }
   ```

2. [ ] Overwrite `tests/fixtures/mock_lease.rs` to answer the faceavatar RPCs and emit
   the faceavatar notification stream. Both `generate_head` and `graft_head` run the
   same progress→done sequence (so one mock exercises both routes). Full file:
   ```rust
   use std::sync::Arc;

   use async_trait::async_trait;
   use futures::stream::{self, BoxStream};
   use serde_json::{json, Value};
   use tokio::sync::broadcast;
   use faceavatar_extension::backend_client::LeaseFactory;
   use faceavatar_extension::domain::Result as ExtResult;
   use faceavatar_extension::host_contract::{
       BackendRuntimeLease, LeaseError, LeaseState, NotificationEnvelope, NotificationStream,
       SharedLease,
   };

   /// A lease that emits the faceavatar generation notification sequence and returns
   /// a fake result. `generate_head`/`graft_head` block (like the real worker) until
   /// they have emitted `faceavatar.generate.done`, so the dispatcher's relay → SSE →
   /// terminal-persist path is exercised end to end.
   pub struct MockGenerationLease {
       tx: broadcast::Sender<NotificationEnvelope>,
   }

   impl MockGenerationLease {
       #[must_use]
       pub fn new() -> Self {
           let (tx, _rx) = broadcast::channel(256);
           Self { tx }
       }
   }

   fn emit(tx: &broadcast::Sender<NotificationEnvelope>, method: &str, params: Value) {
       let _ = tx.send(NotificationEnvelope {
           method: method.to_string(),
           params,
       });
   }

   #[async_trait]
   impl BackendRuntimeLease for MockGenerationLease {
       fn state(&self) -> LeaseState {
           LeaseState::Ready
       }

       async fn send_rpc(&self, method: &str, _params: Value) -> Result<Value, LeaseError> {
           match method {
               "health" => Ok(json!({
                   "protocol_version": "1.0",
                   "profile": "fake",
                   "gpu_supported": true,
                   "sm": [12, 1]
               })),
               "cancel" => Ok(json!({ "cancelled": true })),
               "runtime.release_memory" => Ok(json!({ "released": true })),
               "generate_head" | "graft_head" => {
                   for (stage, total) in
                       [("arcfit", 4u64), ("flame", 3u64), ("graft", 2u64), ("export", 1u64)]
                   {
                       for step in 0..total {
                           emit(
                               &self.tx,
                               "faceavatar.generate.progress",
                               json!({ "stage": stage, "step": step + 1, "total": total }),
                           );
                           tokio::task::yield_now().await;
                       }
                   }
                   let metadata = json!({
                       "profile": "fake",
                       "vertices": 12_000,
                       "faces": 24_000,
                       "sha256": "deadbeef",
                   });
                   emit(
                       &self.tx,
                       "faceavatar.generate.done",
                       json!({ "output_path": "out.glb", "metadata": metadata }),
                   );
                   Ok(json!({
                       "status": "ok",
                       "output_path": "out.glb",
                       "metadata": metadata,
                   }))
               }
               other => Err(LeaseError::Rpc {
                   code: -32601,
                   message: format!("method not found: {other}"),
               }),
           }
       }

       async fn subscribe_notifications(&self) -> NotificationStream {
           use futures::StreamExt;
           let rx = self.tx.subscribe();
           let s = tokio_stream::wrappers::BroadcastStream::new(rx)
               .filter_map(|item| async move { item.ok() });
           Box::pin(s) as BoxStream<'static, NotificationEnvelope>
       }

       async fn release(&self) -> Result<(), LeaseError> {
           Ok(())
       }
   }

   pub struct MockGenerationFactory;

   #[async_trait]
   impl LeaseFactory for MockGenerationFactory {
       async fn acquire(&self) -> ExtResult<SharedLease> {
           Ok(Arc::new(MockGenerationLease::new()) as SharedLease)
       }
   }

   /// Factory that always fails on generate — used to assert error-path persistence.
   pub struct FailingFactory;

   #[async_trait]
   impl LeaseFactory for FailingFactory {
       async fn acquire(&self) -> ExtResult<SharedLease> {
           Ok(Arc::new(FailingLease) as SharedLease)
       }
   }

   struct FailingLease;

   #[async_trait]
   impl BackendRuntimeLease for FailingLease {
       fn state(&self) -> LeaseState {
           LeaseState::Ready
       }
       async fn send_rpc(&self, method: &str, _params: Value) -> Result<Value, LeaseError> {
           if method == "generate_head" || method == "graft_head" {
               return Err(LeaseError::Rpc {
                   code: -32101,
                   message: "MODEL_MISSING: weights not found".into(),
               });
           }
           Ok(json!({}))
       }
       async fn subscribe_notifications(&self) -> NotificationStream {
           Box::pin(stream::empty()) as BoxStream<'static, NotificationEnvelope>
       }
       async fn release(&self) -> Result<(), LeaseError> {
           Ok(())
       }
   }

   /// Factory whose worker "process-crashes" on generate (`WorkerCrashed`) — used
   /// to assert the dispatcher salvages a completed GLB left on disk.
   pub struct CrashingFactory;

   #[async_trait]
   impl LeaseFactory for CrashingFactory {
       async fn acquire(&self) -> ExtResult<SharedLease> {
           Ok(Arc::new(CrashingLease) as SharedLease)
       }
   }

   struct CrashingLease;

   #[async_trait]
   impl BackendRuntimeLease for CrashingLease {
       fn state(&self) -> LeaseState {
           LeaseState::Ready
       }
       async fn send_rpc(&self, method: &str, params: Value) -> Result<Value, LeaseError> {
           if method == "generate_head" || method == "graft_head" {
               // Simulate the GB10 OOM signature: the GLB is fully written to the
               // host-chosen output_path, then the process dies before replying.
               if let Some(out) = params.get("output_path").and_then(Value::as_str) {
                   if let Some(parent) = std::path::Path::new(out).parent() {
                       let _ = std::fs::create_dir_all(parent);
                   }
                   let _ = std::fs::write(out, vec![0u8; 8192]);
               }
               return Err(LeaseError::WorkerCrashed);
           }
           Ok(json!({}))
       }
       async fn subscribe_notifications(&self) -> NotificationStream {
           Box::pin(stream::empty()) as BoxStream<'static, NotificationEnvelope>
       }
       async fn release(&self) -> Result<(), LeaseError> {
           Ok(())
       }
   }
   ```

3. [ ] Create NEW `tests/boundary_test.rs` (asserts ext id + that the crate declares no
   host-path coupling — it only `use`s host contract crates by path dep, never names
   another extension; and the wire surface is mounted under the generic prefix). Full:
   ```rust
   //! Boundary guard for the faceavatar extension (design §5). Asserts the
   //! extension id is the frozen value and that the shim's source declares no
   //! coupling to another extension (no `trellis2` reference) and no host-owned
   //! table/route literals — faceavatar reaches trellis only via an opaque input
   //! GLB artifact ref, never by import or name.

   use std::path::{Path, PathBuf};

   #[test]
   fn extension_id_is_frozen() {
       assert_eq!(faceavatar_extension::EXTENSION_ID, "nexus.3d.faceavatar");
   }

   #[test]
   fn fallback_workspace_dir_is_namespaced() {
       assert_eq!(
           faceavatar_extension::FALLBACK_WORKSPACE_DIR,
           "nexus-faceavatar-workspace"
       );
   }

   /// The extension storage is namespaced `ext_faceavatar__*`; the migration must
   /// not create a host-owned or another extension's table.
   #[test]
   fn migration_tables_are_faceavatar_namespaced() {
       for m in faceavatar_extension::MIGRATIONS {
           let sql = m.sql.to_lowercase();
           assert!(
               sql.contains("ext_faceavatar__"),
               "migration {} must create ext_faceavatar__ tables",
               m.name
           );
           assert!(
               !sql.contains("ext_trellis2__"),
               "migration {} must not touch trellis2 tables",
               m.name
           );
       }
   }

   fn src_dir() -> PathBuf {
       Path::new(env!("CARGO_MANIFEST_DIR")).join("src")
   }

   fn rs_files(dir: &Path, out: &mut Vec<PathBuf>) {
       for entry in std::fs::read_dir(dir).unwrap().flatten() {
           let path = entry.path();
           if path.is_dir() {
               rs_files(&path, out);
           } else if path.extension().and_then(|e| e.to_str()) == Some("rs") {
               out.push(path);
           }
       }
   }

   /// No faceavatar SOURCE file may name another extension. The graft's only link
   /// to TRELLIS is an opaque input GLB ref supplied at runtime — never a code
   /// reference. (Self-contained per design §5/§6.)
   #[test]
   fn source_names_no_other_extension() {
       let mut files = Vec::new();
       rs_files(&src_dir(), &mut files);
       assert!(!files.is_empty(), "expected faceavatar src files");
       for f in files {
           let text = std::fs::read_to_string(&f).unwrap();
           assert!(
               !text.contains("trellis2") && !text.contains("trellis"),
               "{} references trellis — faceavatar must stay self-contained",
               f.display()
           );
       }
   }
   ```

4. [ ] Overwrite `tests/render_bridge_test.rs` to drive the two faceavatar operators.
   Keeps the trellis2 harness shape (`app_with_image`, `body_json`, SSE drain), swaps the
   routes to `/generate_head/start` + `/graft_head/start`, asserts the faceavatar
   notification namespace + the persisted `operation`, and covers the strip-aliases,
   traversal-reject, failure-frame, crash-salvage, cancel, and upload paths. Full file:
   ```rust
   mod fixtures;

   use std::path::PathBuf;
   use std::sync::Arc;

   use axum::body::Body;
   use axum::http::{Request, StatusCode};
   use http_body_util::BodyExt;
   use serde_json::Value;
   use tower::ServiceExt;

   use fixtures::mock_lease::{CrashingFactory, FailingFactory, MockGenerationFactory};

   async fn body_json(resp: axum::response::Response) -> (StatusCode, Value) {
       let status = resp.status();
       let bytes = resp.into_body().collect().await.unwrap().to_bytes();
       let json = serde_json::from_slice(&bytes).unwrap_or(Value::Null);
       (status, json)
   }

   /// Build a router over a fresh workspace + a seeded photo's workspace-RELATIVE
   /// ref, so `start` (which resolves the ref under the workspace) has a real file.
   fn app_with_image(
       pool: sqlx::SqlitePool,
       factory: Arc<dyn faceavatar_extension::backend_client::LeaseFactory>,
   ) -> (axum::Router, PathBuf, String) {
       let workspace = std::env::temp_dir().join(format!("faceavatar-test-{}", ulid::Ulid::new()));
       let uploads = workspace.join("uploads");
       std::fs::create_dir_all(&uploads).unwrap();
       std::fs::write(uploads.join("in.png"), b"PNGDATA").unwrap();
       let router = faceavatar_extension::build_router_with_factory(pool, factory, workspace.clone());
       (router, workspace, "uploads/in.png".to_string())
   }

   /// Seed `uploads/in.png` AND a `meshes/base.glb` so `/graft_head/start` (which
   /// resolves both the image and base_mesh refs under the workspace) has real files.
   fn app_with_image_and_mesh(
       pool: sqlx::SqlitePool,
       factory: Arc<dyn faceavatar_extension::backend_client::LeaseFactory>,
   ) -> (axum::Router, PathBuf, String, String) {
       let (router, workspace, image_ref) = app_with_image(pool, factory);
       let meshes = workspace.join("meshes");
       std::fs::create_dir_all(&meshes).unwrap();
       std::fs::write(meshes.join("base.glb"), b"GLBDATA").unwrap();
       (router, workspace, image_ref, "meshes/base.glb".to_string())
   }

   fn app(
       pool: sqlx::SqlitePool,
       factory: Arc<dyn faceavatar_extension::backend_client::LeaseFactory>,
   ) -> axum::Router {
       app_with_image(pool, factory).0
   }

   async fn sse_methods(router: &axum::Router, job_id: &str) -> Vec<String> {
       let resp = router
           .clone()
           .oneshot(
               Request::builder()
                   .uri(format!("/generate/jobs/{job_id}/events"))
                   .body(Body::empty())
                   .unwrap(),
           )
           .await
           .unwrap();
       let raw = resp.into_body().collect().await.unwrap().to_bytes();
       String::from_utf8(raw.to_vec())
           .unwrap()
           .lines()
           .filter_map(|l| l.strip_prefix("data:"))
           .filter_map(|d| serde_json::from_str::<Value>(d.trim()).ok())
           .filter_map(|v| v["method"].as_str().map(str::to_string))
           .collect()
   }

   async fn post_json(router: &axum::Router, uri: &str, body: Value) -> (StatusCode, Value) {
       let resp = router
           .clone()
           .oneshot(
               Request::builder()
                   .method("POST")
                   .uri(uri)
                   .header("content-type", "application/json")
                   .body(Body::from(body.to_string()))
                   .unwrap(),
           )
           .await
           .unwrap();
       body_json(resp).await
   }

   #[tokio::test]
   async fn capabilities_returns_503_when_worker_not_running() {
       let pool = fixtures::memory_pool().await;
       let router = app(pool, Arc::new(MockGenerationFactory));
       let resp = router
           .oneshot(Request::builder().uri("/capabilities").body(Body::empty()).unwrap())
           .await
           .unwrap();
       let (status, _body) = body_json(resp).await;
       assert_eq!(status, StatusCode::SERVICE_UNAVAILABLE);
   }

   #[tokio::test]
   async fn generate_head_requires_image() {
       let pool = fixtures::memory_pool().await;
       let router = app(pool, Arc::new(MockGenerationFactory));
       let (status, _b) =
           post_json(&router, "/generate_head/start", serde_json::json!({ "image": "", "params": {} })).await;
       assert_eq!(status, StatusCode::BAD_REQUEST);
   }

   #[tokio::test]
   async fn generate_head_rejects_image_ref_not_in_workspace() {
       let pool = fixtures::memory_pool().await;
       let router = app(pool, Arc::new(MockGenerationFactory));
       let (status, _b) = post_json(
           &router,
           "/generate_head/start",
           serde_json::json!({ "image": "../etc/passwd", "params": {} }),
       )
       .await;
       assert_eq!(status, StatusCode::BAD_REQUEST, "traversal ref rejected");
   }

   #[tokio::test]
   async fn generate_head_streams_sse_and_persists_job_metadata_and_operation() {
       let pool = fixtures::memory_pool().await;
       let (router, _ws, image_ref) = app_with_image(pool.clone(), Arc::new(MockGenerationFactory));
       let store = faceavatar_extension::storage::Store::new(pool);

       let (status, body) = post_json(
           &router,
           "/generate_head/start",
           serde_json::json!({ "image": image_ref, "params": { "seed": 7, "expression": "neutral", "texture": false } }),
       )
       .await;
       assert_eq!(status, StatusCode::OK, "start response: {body}");
       let job_id = body["jobId"].as_str().expect("jobId present").to_string();

       let methods = sse_methods(&router, &job_id).await;
       assert!(
           methods.contains(&"faceavatar.generate.progress".to_string()),
           "expected progress frame in {methods:?}"
       );
       assert_eq!(
           methods.last().map(String::as_str),
           Some("faceavatar.generate.done"),
           "stream must end on done: {methods:?}"
       );

       let job = store.get_job(&job_id).await.unwrap().into_dto();
       assert_eq!(job.status, "succeeded");
       assert_eq!(job.operation, "generate_head");
       assert_eq!(job.metadata.unwrap()["sha256"], "deadbeef");
       assert_eq!(job.glb_ref.as_deref(), Some("out.glb"));
   }

   /// Client-supplied path aliases must be stripped; the host sets `image`
   /// (absolute) and `output_path` itself.
   #[tokio::test]
   async fn generate_head_strips_client_path_aliases() {
       let pool = fixtures::memory_pool().await;
       let (router, _ws, image_ref) = app_with_image(pool.clone(), Arc::new(MockGenerationFactory));
       let store = faceavatar_extension::storage::Store::new(pool);

       let (status, body) = post_json(
           &router,
           "/generate_head/start",
           serde_json::json!({
               "image": image_ref,
               "params": { "output_path": "/etc/evil.glb", "image_path": "/etc/shadow", "seed": 1 }
           }),
       )
       .await;
       assert_eq!(status, StatusCode::OK, "{body}");
       let job_id = body["jobId"].as_str().unwrap().to_string();

       let job = store.get_job(&job_id).await.unwrap();
       let params: Value = serde_json::from_str(&job.params_json).unwrap();
       let out = params["output_path"].as_str().unwrap();
       let img = params["image"].as_str().unwrap();
       assert_ne!(out, "/etc/evil.glb", "client output_path stripped");
       assert!(out.replace('\\', "/").contains("/meshes/"), "host output_path, got {out}");
       assert!(img.replace('\\', "/").ends_with("uploads/in.png"));
       assert!(std::path::Path::new(img).is_absolute());
       assert!(params.get("image_path").is_none());
   }

   #[tokio::test]
   async fn graft_head_requires_base_mesh() {
       let pool = fixtures::memory_pool().await;
       let (router, _ws, image_ref) = app_with_image(pool, Arc::new(MockGenerationFactory));
       let (status, _b) = post_json(
           &router,
           "/graft_head/start",
           serde_json::json!({ "image": image_ref, "base_mesh": "", "params": {} }),
       )
       .await;
       assert_eq!(status, StatusCode::BAD_REQUEST);
   }

   #[tokio::test]
   async fn graft_head_rejects_base_mesh_ref_not_in_workspace() {
       let pool = fixtures::memory_pool().await;
       let (router, _ws, image_ref) = app_with_image(pool, Arc::new(MockGenerationFactory));
       let (status, _b) = post_json(
           &router,
           "/graft_head/start",
           serde_json::json!({ "image": image_ref, "base_mesh": "../etc/passwd", "params": {} }),
       )
       .await;
       assert_eq!(status, StatusCode::BAD_REQUEST, "traversal base_mesh ref rejected");
   }

   /// graft_head strips client path aliases and injects absolute
   /// `base_mesh`/`base_mesh_path`/`image` + a host `output_path`, while graft knobs
   /// pass through.
   #[tokio::test]
   async fn graft_head_strips_aliases_injects_host_paths_and_persists_operation() {
       let pool = fixtures::memory_pool().await;
       let (router, _ws, image_ref, mesh_ref) =
           app_with_image_and_mesh(pool.clone(), Arc::new(MockGenerationFactory));
       let store = faceavatar_extension::storage::Store::new(pool);

       let (status, body) = post_json(
           &router,
           "/graft_head/start",
           serde_json::json!({
               "image": image_ref,
               "base_mesh": mesh_ref,
               "params": {
                   "output_path": "/etc/evil.glb",
                   "image_path": "/etc/shadow",
                   "base_mesh": "/etc/evil_mesh.glb",
                   "base_mesh_path": "/etc/evil_mesh.glb",
                   "seam": "neck",
                   "keep_hair": true,
                   "blend_ring": 0.4,
                   "align": "landmark",
                   "texture_blend": true,
                   "seed": 3
               }
           }),
       )
       .await;
       assert_eq!(status, StatusCode::OK, "{body}");
       let job_id = body["jobId"].as_str().unwrap().to_string();

       let job = store.get_job(&job_id).await.unwrap();
       assert_eq!(job.operation, "graft_head");
       let params: Value = serde_json::from_str(&job.params_json).unwrap();

       let out = params["output_path"].as_str().unwrap();
       assert_ne!(out, "/etc/evil.glb", "client output_path stripped");
       assert!(out.replace('\\', "/").contains("/meshes/"), "host output_path, got {out}");

       let mesh = params["base_mesh"].as_str().unwrap();
       let mesh_path = params["base_mesh_path"].as_str().unwrap();
       assert_ne!(mesh, "/etc/evil_mesh.glb", "client base_mesh stripped");
       assert_eq!(mesh, mesh_path, "base_mesh and base_mesh_path are the same host path");
       assert!(mesh.replace('\\', "/").ends_with("meshes/base.glb"), "resolved abs ref, got {mesh}");
       assert!(std::path::Path::new(mesh).is_absolute());

       let img = params["image"].as_str().unwrap();
       assert!(img.replace('\\', "/").ends_with("uploads/in.png"));
       assert!(std::path::Path::new(img).is_absolute());

       assert!(params.get("image_path").is_none());
       // Graft knobs pass through untouched.
       assert_eq!(params["seam"], "neck");
       assert_eq!(params["keep_hair"], true);
       assert_eq!(params["blend_ring"], 0.4);
       assert_eq!(params["align"], "landmark");
       assert_eq!(params["texture_blend"], true);
   }

   #[tokio::test]
   async fn graft_head_streams_sse_and_persists_done() {
       let pool = fixtures::memory_pool().await;
       let (router, _ws, image_ref, mesh_ref) =
           app_with_image_and_mesh(pool, Arc::new(MockGenerationFactory));

       let (status, body) = post_json(
           &router,
           "/graft_head/start",
           serde_json::json!({ "image": image_ref, "base_mesh": mesh_ref, "params": {} }),
       )
       .await;
       assert_eq!(status, StatusCode::OK, "{body}");
       let job_id = body["jobId"].as_str().unwrap().to_string();

       let methods = sse_methods(&router, &job_id).await;
       assert!(methods.contains(&"faceavatar.generate.progress".to_string()), "{methods:?}");
       assert_eq!(
           methods.last().map(String::as_str),
           Some("faceavatar.generate.done"),
           "graft stream must end on done: {methods:?}"
       );
   }

   #[tokio::test]
   async fn generation_failure_persists_error_and_emits_error_frame() {
       let pool = fixtures::memory_pool().await;
       let (router, _ws, image_ref) = app_with_image(pool, Arc::new(FailingFactory));

       let (_status, body) = post_json(
           &router,
           "/generate_head/start",
           serde_json::json!({ "image": image_ref, "params": {} }),
       )
       .await;
       let job_id = body["jobId"].as_str().unwrap().to_string();

       let methods = sse_methods(&router, &job_id).await;
       assert!(
           methods.contains(&"faceavatar.generate.error".to_string()),
           "expected error frame: {methods:?}"
       );

       let resp = router
           .oneshot(
               Request::builder()
                   .uri(format!("/generate/jobs/{job_id}"))
                   .body(Body::empty())
                   .unwrap(),
           )
           .await
           .unwrap();
       let (_, job) = body_json(resp).await;
       assert_eq!(job["status"], "failed");
       assert_eq!(job["errorCode"], -32101, "job: {job}");
       assert!(job["errorMessage"].as_str().unwrap().contains("MODEL_MISSING"));
   }

   /// A worker process-crash after the GLB is written to the HOST-chosen
   /// output_path but before the RPC reply must salvage that GLB.
   #[tokio::test]
   async fn worker_crash_salvages_completed_glb_as_relative_ref() {
       let pool = fixtures::memory_pool().await;
       let (router, _ws, image_ref) = app_with_image(pool, Arc::new(CrashingFactory));

       let (status, body) = post_json(
           &router,
           "/generate_head/start",
           serde_json::json!({ "image": image_ref, "params": {} }),
       )
       .await;
       assert_eq!(status, StatusCode::OK, "{body}");
       let job_id = body["jobId"].as_str().unwrap().to_string();

       let methods = sse_methods(&router, &job_id).await;
       assert!(methods.contains(&"faceavatar.generate.done".to_string()), "salvage done: {methods:?}");
       assert!(!methods.contains(&"faceavatar.generate.error".to_string()), "no error frame: {methods:?}");

       let resp = router
           .oneshot(
               Request::builder()
                   .uri(format!("/generate/jobs/{job_id}"))
                   .body(Body::empty())
                   .unwrap(),
           )
           .await
           .unwrap();
       let (_, job) = body_json(resp).await;
       assert_eq!(job["status"], "succeeded", "job: {job}");
       let glb = job["glbRef"].as_str().unwrap();
       assert!(glb.starts_with("meshes/") && glb.ends_with("out.glb"), "relative salvaged ref, got {glb}");
       assert!(!glb.contains(':'), "ref must be relative, got {glb}");
   }

   #[tokio::test]
   async fn cancel_marks_job_cancelled() {
       let pool = fixtures::memory_pool().await;
       let store = faceavatar_extension::storage::Store::new(pool.clone());
       let job_id = faceavatar_extension::domain::JobId::new();
       store.create_job(&job_id, "generate_head", "img", "{}").await.unwrap();
       store.mark_running(&job_id).await.unwrap();

       let router = app(pool, Arc::new(MockGenerationFactory));
       let resp = router
           .oneshot(
               Request::builder()
                   .method("POST")
                   .uri(format!("/generate/jobs/{job_id}/cancel"))
                   .header("content-type", "application/json")
                   .body(Body::from("{}"))
                   .unwrap(),
           )
           .await
           .unwrap();
       let (status, body) = body_json(resp).await;
       assert_eq!(status, StatusCode::OK);
       assert_eq!(body["status"], "cancelled");

       let dto = store.get_job(job_id.as_str()).await.unwrap().into_dto();
       assert_eq!(dto.status, "cancelled");
   }

   #[tokio::test]
   async fn cancel_rejects_invalid_job_id() {
       let pool = fixtures::memory_pool().await;
       let router = app(pool, Arc::new(MockGenerationFactory));
       let resp = router
           .oneshot(
               Request::builder()
                   .method("POST")
                   .uri("/generate/jobs/bad..id/cancel")
                   .header("content-type", "application/json")
                   .body(Body::from("{}"))
                   .unwrap(),
           )
           .await
           .unwrap();
       let (status, _body) = body_json(resp).await;
       assert_eq!(status, StatusCode::BAD_REQUEST, "invalid id rejected");
   }

   /// `POST /uploads` returns a workspace-RELATIVE `ref` that round-trips through
   /// `GET /media/{ref}`.
   #[tokio::test]
   async fn upload_returns_relative_ref_servable_by_media() {
       let pool = fixtures::memory_pool().await;
       let workspace = std::env::temp_dir().join(format!("faceavatar-up-{}", ulid::Ulid::new()));
       std::fs::create_dir_all(&workspace).unwrap();
       let router = faceavatar_extension::build_router_with_factory(
           pool,
           Arc::new(MockGenerationFactory),
           workspace,
       );

       let boundary = "X-BOUNDARY";
       let body = format!(
           "--{boundary}\r\nContent-Disposition: form-data; name=\"file\"; filename=\"in.png\"\r\nContent-Type: image/png\r\n\r\nPNGDATA\r\n--{boundary}--\r\n"
       );
       let resp = router
           .clone()
           .oneshot(
               Request::builder()
                   .method("POST")
                   .uri("/uploads")
                   .header("content-type", format!("multipart/form-data; boundary={boundary}"))
                   .body(Body::from(body))
                   .unwrap(),
           )
           .await
           .unwrap();
       let (status, json) = body_json(resp).await;
       assert_eq!(status, StatusCode::OK, "upload: {json}");
       let media_ref = json["ref"].as_str().expect("ref present").to_string();
       assert!(media_ref.starts_with("uploads/"), "relative ref: {media_ref}");
       assert!(media_ref.ends_with(".png"), "ref: {media_ref}");

       let encoded = urlencoding::encode(&media_ref).into_owned();
       let resp = router
           .oneshot(Request::builder().uri(format!("/media/{encoded}")).body(Body::empty()).unwrap())
           .await
           .unwrap();
       assert_eq!(resp.status(), StatusCode::OK, "media must serve uploaded ref");
   }
   ```

5. [ ] Update `tests/runs_artifacts_test.rs` (renamed by R2; the `seed_completed` helper
   now must pass an `operation` to `create_job`). Change the helper signature + call to:
   ```rust
   async fn seed_completed(store: &Store, workspace: &Path, metadata: Option<&str>) -> String {
       let job_id = JobId::new();
       let rel = format!("meshes/{}/out.glb", job_id.as_str());
       let abs = workspace.join(&rel);
       std::fs::create_dir_all(abs.parent().unwrap()).unwrap();
       std::fs::write(&abs, b"GLBDATA").unwrap();
       store
           .create_job(&job_id, "generate_head", "uploads/in.png", "{}")
           .await
           .unwrap();
       store.mark_running(&job_id).await.unwrap();
       store.mark_completed(&job_id, Some(&rel), metadata).await.unwrap();
       job_id.as_str().to_string()
   }
   ```
   Every other `create_job(...)` call in this file (the failed-job seeds) gains the
   `"generate_head"` operation arg as the 2nd parameter. The `runs_lists_jobs_*` test's
   label assertions change from `"Image → 3D"` to the operation label — assert
   `failed_run["label"] == "Identity head"` and `ok_run["label"] == "Identity head"`
   (both seeded as `generate_head`). The `artifacts_lists_*` test's
   `a["characterDisplay"]` assertion changes from `"Image → 3D"` to `"Face avatar"`.

6. [ ] Update `tests/storage_roundtrip_test.rs` (renamed by R2) so every `create_job`
   passes the operation, and add an assertion that the DTO surfaces it. The first test
   becomes:
   ```rust
   #[tokio::test]
   async fn create_then_complete_job_persists_dto() {
       let pool = fixtures::memory_pool().await;
       let store = Store::new(pool);

       let job_id = JobId::new();
       store
           .create_job(&job_id, "graft_head", "artifact-image-1", r#"{"seed":42,"texture":false}"#)
           .await
           .unwrap();

       store.mark_running(&job_id).await.unwrap();
       store
           .mark_completed(
               &job_id,
               Some("/data/out.glb"),
               Some(r#"{"vertices":12000,"sha256":"abc"}"#),
           )
           .await
           .unwrap();

       let row = store.get_job(job_id.as_str()).await.unwrap();
       let dto = row.into_dto();

       assert_eq!(dto.id, job_id.as_str());
       assert_eq!(dto.operation, "graft_head");
       assert_eq!(dto.input_image_ref, "artifact-image-1");
       assert_eq!(dto.status, "succeeded");
       assert_eq!(dto.glb_ref.as_deref(), Some("/data/out.glb"));
       let metadata = dto.metadata.expect("metadata present");
       assert_eq!(metadata["vertices"], 12000);
       assert_eq!(metadata["sha256"], "abc");
       assert!(dto.created_at.ends_with('Z'));
   }
   ```
   Add `"generate_head"` (or `"graft_head"`) as the 2nd arg to the `create_job` calls in
   `failed_job_carries_error_message`, `list_jobs_orders_newest_first`,
   `cancel_only_affects_active_jobs`, and `delete_job_removes_history_row`.

7. [ ] `tests/manifest_schema_test.rs` (renamed by R2; `nexus.3d.trellis2`→`nexus.3d.faceavatar`).
   This test loads `../manifest.yaml`, which is authored by P1. The assertions on
   `backend_runtimes` ids reference `nexus.3d.trellis2.gb10-flash`/`.fake`; after R2 they
   read `nexus.3d.faceavatar.gb10-flash`/`.fake`. The faceavatar profiles are `gb10` +
   `fake` (DEFAULT_PROFILE is `gb10`, not `gb10-flash`), and the supported role for a
   face-to-3D worker is `mesh.generate` (same as trellis2). Update the two backend-id
   assertions to the faceavatar runtime ids that P1's manifest declares:
   ```rust
   assert!(ids.contains(&"nexus.3d.faceavatar.gb10"));
   assert!(ids.contains(&"nexus.3d.faceavatar.fake"));
   ```
   and the storage alias assertion to:
   ```rust
   assert_eq!(json["namespace"]["alias"], "faceavatar");
   ```
   > **Dependency note:** this test only passes once P1 lands `manifest.yaml` with the
   > `gb10`/`fake` runtime ids, `python`/`pkgs`/`validate` dependency steps, the four
   > capabilities, and a `storage.namespace.alias = "faceavatar"` + `prefix_mode =
   > "host_derived"` block. If P1 has not landed when this section is executed, mark
   > `manifest_schema_test.rs` `#[ignore]` with a `// TODO(P1): un-ignore once manifest
   > lands` and note it in the commit; un-ignore in the P1 integration commit.

8. [ ] **Commit:**
   ```
   test(faceavatar): boundary + two-operator router + storage/runs/artifacts coverage
   ```

---

### Task R10 — Build, lint, format, verify green

**Files** — none (verification only).

**Steps**

1. [ ] Format:
   ```bash
   cargo fmt -p faceavatar-extension
   ```
   Expected: no output (clean).

2. [ ] Build + run the crate's tests:
   ```bash
   cargo test -p faceavatar-extension
   ```
   Expected: all tests pass — the unit tests in `domain/ids.rs`, `domain/errors.rs`,
   `node_events.rs`, `backend_client.rs` (release-when-idle), `dispatcher.rs`,
   `router/runs.rs`, `router/media.rs`, `router/artifacts.rs`, plus the integration
   tests `boundary_test`, `render_bridge_test`, `runs_artifacts_test`,
   `storage_roundtrip_test`, and `manifest_schema_test` (unless `#[ignore]`d pending P1).
   A passing tail looks like:
   ```
   test result: ok. N passed; 0 failed; 0 ignored; ...
   ```
   (If `manifest_schema_test` was ignored pending P1, it shows `... ignored` — acceptable.)

3. [ ] Clippy as a hard gate:
   ```bash
   cargo clippy -p faceavatar-extension -- -D warnings
   ```
   Expected: `Finished` with no warnings. (The crate's `[lints.clippy]` enables
   `pedantic` + `nursery`; the trellis2 source already satisfies these, and the
   divergent code above follows the same idioms — `#[must_use]`, `const fn`, no
   `unwrap` in non-test paths, early returns.)

4. [ ] Boundary review-gate grep (design §5) — confirm faceavatar adds **zero** host-path
   coupling (the only sanctioned host edit, `crates/nexus-builtins`, is a SEPARATE
   section and is excluded by design):
   ```bash
   grep -rn "faceavatar" crates/ apps/web/src/ --exclude-dir=nexus-builtins || echo "zero host coupling for faceavatar"
   ```
   Expected: `zero host coupling for faceavatar`.

5. [ ] **Commit** (only if formatting/lint touched files; otherwise the green state is
   already committed in R9):
   ```
   chore(faceavatar): rustfmt + clippy clean for the rust shim
   ```

---

### Hand-off notes for adjacent sections

- **`crates/nexus-builtins` wiring (separate host section):** add
  `FaceAvatarRouterProvider` to the `providers` vec mirroring the trellis2 block —
  `FaceAvatarProviderResources::new(ctx.pool.clone())`, `.with_directories(...)` keyed on
  `faceavatar_extension::EXTENSION_ID`, `.with_profile` from
  `std::env::var("NEXUS_3D_FACEAVATAR_RUNTIME")`, `.with_model_locator(Arc::new(
  ModelStoreLocatorAdapter { inner: ctx.model_store_client.clone() }))`,
  `.with_event_bus(ctx.event_bus.clone())` — and add one `impl
  faceavatar_extension::host_contract::ModelArtifactLocator for ModelStoreLocatorAdapter`
  (copy the trellis2 snapshot-ROOT impl verbatim — same `model-store-downloads` marker
  walk). Add `faceavatar-extension = { path = "../../extensions/builtin/faceavatar/rust" }`
  to `crates/nexus-builtins/Cargo.toml`. This is the ONLY sanctioned host coupling.
- **P1 (manifest):** must declare backend runtimes `nexus.3d.faceavatar.gb10` +
  `nexus.3d.faceavatar.fake` (family `python`, transport `stdio`, role `mesh.generate`),
  the `python`/`pkgs`/`validate` dependency steps, the four capabilities
  (`gpu.compute`, `huggingface.install`, `model.registry.read`,
  `storage.schema_contribute`), and `storage.namespace { alias: "faceavatar", prefix_mode:
  "host_derived" }` so `manifest_schema_test.rs` (Task R9 step 7) passes.
- **P3 (worker):** the Python `faceavatar_worker` must answer RPC methods `health`,
  `generate_head`, `graft_head`, `cancel`, and emit notifications
  `faceavatar.generate.progress` / `.done` / `.error` with the frozen progress shape
  (`{stage, step, total}`) and the worker `done` result carrying `output_path` +
  `metadata`. Progress `stage` strings should use `arcfit`/`flame`/`graft`/`texture`/
  `export` (the overlay folds them; unknown stages still render).


---

## Phase P3 — Web app (faceavatar/web)

> Scope: the entire `extensions/builtin/faceavatar/web/` React/vanilla-extract bundle. This phase is **fake-backend driven** (no GPU): the UI works end-to-end against the fake worker via the rust router. It mirrors `extensions/builtin/trellis2/web/` 1:1, renames identifiers, copies the **generate** view, and adds a **NEW head-refine** view + a **view switcher** wired to a new **graft** service call.
>
> **Naming contract (use EXACTLY):**
> - Extension id in API base paths: `nexus.3d.faceavatar`
> - Custom element tag: `faceavatar-app` · bundle file: `faceavatar.js` · CSS: `faceavatar.css` · entry export: `register`
> - Two recipe-driven views: `generate` (photo → head GLB) and `head-refine` (base GLB + photo + graft knobs → before/after + GLB)
> - vanilla-extract class names are path-derived → they auto-rename when the dir is `faceavatar/web`. Do NOT hand-edit class names.
> - `internal navigate` event + sessionStorage keys + app-event topics all rename `trellis2*` → `faceavatar*`.
>
> **Verify commands (per repo CLAUDE.md — call local binaries directly, NOT `pnpm exec`/`pnpm build`):**
> ```bash
> cd extensions/builtin/faceavatar/web
> node node_modules/typescript/bin/tsc --noEmit
> node node_modules/.bin/biome lint src
> node node_modules/vitest/vitest.mjs run
> ```
> Expected: all PASS. Files are CRLF; `biome lint` is the CI gate (NOT `biome check`, which flags repo-wide CRLF). Do NOT rebuild `dist/` here — that is the install phase (`just ext-build faceavatar`).

---

### Task P3.1 — Scaffold: copy + rename trellis2/web → faceavatar/web

Mechanical 1:1 copy of the trellis2 web tree (excluding `node_modules`/`dist`), then a global identifier rename. The vanilla-extract `.css.ts` files need NO content edits (class names are path-derived); only string literals, config, and the entry custom-element wiring change.

**Files (created by copy):** the whole `extensions/builtin/faceavatar/web/` tree, identical structure to trellis2's (see the file list below in P3.3/P3.4 for what gets touched).

1. [ ] Copy the source tree, excluding build artifacts (run from repo root):
   ```bash
   cd /d/Workspace/repos/nexus-dnn
   mkdir -p extensions/builtin/faceavatar/web
   # copy everything except node_modules, dist, and the lockfile (regenerated on install)
   (cd extensions/builtin/trellis2/web && \
     find . -type f \
       -not -path './node_modules/*' \
       -not -path './dist/*' \
       -not -name 'pnpm-lock.yaml' \
       -print0 | rsync -0 --files-from=- ./ ../../faceavatar/web/ )
   ```
   If `rsync` is unavailable, use `cp` honoring the same exclusions:
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/trellis2/web
   for f in $(find . -type f -not -path './node_modules/*' -not -path './dist/*' -not -name 'pnpm-lock.yaml'); do
     mkdir -p "../../faceavatar/web/$(dirname "$f")"
     cp "$f" "../../faceavatar/web/$f"
   done
   ```

2. [ ] Confirm the copied tree matches the expected file set (no `node_modules`/`dist`/`pnpm-lock.yaml`):
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   find . -type f | sort
   ```
   Expected: the same files as trellis2 listed in P3.3/P3.4 minus `pnpm-lock.yaml`, `node_modules/`, `dist/`. (`project_client.ts` and `refine_client.ts` are present from the copy — P3.3 renames/repurposes them.)

3. [ ] **Identifier rename map** — apply these string substitutions. The vanilla-extract `*.css.ts` files contain NO occurrences of these tokens (verify in step 4), so the substitutions are confined to `.ts`/`.tsx`/`.json`/`.yaml`/`.html` files. Rename map (literal → literal):

   | trellis2 token | faceavatar token | Where |
   |---|---|---|
   | `nexus.3d.trellis2` | `nexus.3d.faceavatar` | `src/services/http.ts` (`EXTENSION_PREFIX`), `src/store/*` sessionStorage key, `dev/mock_backend.ts`, `dev/main.tsx`, tests |
   | `trellis2-app` | `faceavatar-app` | `src/main.tsx` (`TAG`), `dev/main.tsx` (`createElement`) |
   | `trellis2.css` / `trellis2.js` | `faceavatar.css` / `faceavatar.js` | `src/main.tsx` (`ensureStylesheet` href), `vite.config.ts` (`fileName`, `assetFileNames`) |
   | `trellis2-stylesheet` | `faceavatar-stylesheet` | `src/main.tsx` (`STYLESHEET_ID`) |
   | `Trellis2AppElement` | `FaceAvatarAppElement` | `src/main.tsx` (class name) |
   | `Trellis2Extension` | `FaceAvatarExtension` | `vite.config.ts` (`lib.name`) |
   | `trellis2:navigate` | `faceavatar:navigate` | `src/host_action_bridge.ts` (`INTERNAL_NAVIGATE`) |
   | `trellis2:trigger-generate` | `faceavatar:trigger-generate` | `src/app_events.ts`, `dev/dev_controls.ts` |
   | `trellis2:generate-state` | `faceavatar:generate-state` | `src/app_events.ts` |
   | `trellis2.generate` (action id) | `faceavatar.generate` | `src/host_action_bridge.ts` (`ACTION_GENERATE`) |
   | `--trellis2-slider-fill` | `--faceavatar-slider-fill` | `src/components/form/field_control.tsx` + its `*.css.ts` reads it (see step 4 note) |
   | `@nexus/trellis2-web` | `@nexus/faceavatar-web` | `package.json` (`name`) |
   | `TRELLIS 2` / `TRELLIS.2` / `Trellis2Extension` copy | `Face Avatar` (see P3.5 layout copy) | `package.json` description, `src/views/workspace/workspace.layout.tsx` |

   Run the substitutions (CRLF-safe; only over text/code files):
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   FILES=$(find src dev tests -type f \( -name '*.ts' -o -name '*.tsx' \) ; echo package.json vite.config.ts)
   # Order matters: do the longest / most-specific tokens first.
   perl -pi -e 's/nexus\.3d\.trellis2/nexus.3d.faceavatar/g' $FILES
   perl -pi -e 's/trellis2-stylesheet/faceavatar-stylesheet/g' $FILES
   perl -pi -e 's/trellis2-app/faceavatar-app/g' $FILES
   perl -pi -e 's/trellis2\.css/faceavatar.css/g; s/trellis2\.js/faceavatar.js/g' $FILES
   perl -pi -e 's/Trellis2AppElement/FaceAvatarAppElement/g' $FILES
   perl -pi -e 's/Trellis2Extension/FaceAvatarExtension/g' $FILES
   perl -pi -e 's/trellis2:navigate/faceavatar:navigate/g' $FILES
   perl -pi -e 's/trellis2:trigger-generate/faceavatar:trigger-generate/g' $FILES
   perl -pi -e 's/trellis2:generate-state/faceavatar:generate-state/g' $FILES
   perl -pi -e 's/--trellis2-slider-fill/--faceavatar-slider-fill/g' $FILES
   perl -pi -e 's/\@nexus\/trellis2-web/\@nexus\/faceavatar-web/g' package.json
   ```
   > NOTE: `field_control.tsx` sets the CSS var `--trellis2-slider-fill` and `field_control.css.ts` consumes it via `vars`/selectors. Grep the `.css.ts` for the literal in step 4; if present, rename it there too (it is a string literal, not a path-derived class name, so it is safe and required to keep the slider fill working).
   > The remaining `trellis2.generate.*` SSE method names and `trellis2.generate` action id are renamed in P3.3 (`generate_events.ts`) and P3.5 (`host_action_bridge.ts`) where the surrounding logic also changes, so they are NOT in this bulk pass.

4. [ ] Verify the `.css.ts` files are untouched by the rename and find any stray `--trellis2-` CSS vars:
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   ```
   Use the Grep tool: pattern `trellis2`, path `src`, glob `*.css.ts` — expect **only** `--trellis2-slider-fill` matches (if any). Rename those with:
   ```bash
   perl -pi -e 's/--trellis2-slider-fill/--faceavatar-slider-fill/g' $(grep -rl -- '--trellis2-slider-fill' src --include='*.css.ts')
   ```
   Then Grep pattern `trellis2` over all of `src` — every remaining hit must be in `services/generate_events.ts` (SSE method names) or `host_action_bridge.ts` (renamed in later tasks). Note them; they are expected.

5. [ ] Fix the `package.json` description literal (the bulk pass did not touch prose):
   - File: `extensions/builtin/faceavatar/web/package.json`
   - Replace the `"description"` value with:
     ```json
     "description": "Frontend bundle for the Face Avatar (Arc2Avatar identity head) Nexus extension. Mounts under the host's generic /extensions/:layoutId route as the faceavatar-app custom element.",
     ```

6. [ ] **Install deps.** Fresh worktrees only have `node_modules` in emotion-tts; faceavatar/web needs its own install. `pnpm-workspace.yaml` already carries the correct `allowBuilds` (copied verbatim: `esbuild: true`, `'@biomejs/biome': false`). Install:
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   pnpm install
   ```
   Expected: resolves the same dep set as trellis2 (`react@19`, `@google/model-viewer@4`, `@xyflow/react`, `vanilla-extract`, `vitest@2`, `@biomejs/biome@1.9.4`, …); a fresh `pnpm-lock.yaml` is generated; the `esbuild` build script runs, biome's is skipped. No "ignored build scripts" abort.

7. [ ] Baseline gate — copy compiles before any divergent code:
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   node node_modules/typescript/bin/tsc --noEmit
   node node_modules/.bin/biome lint src
   node node_modules/vitest/vitest.mjs run
   ```
   Expected: tsc clean, biome clean, all copied vitest tests PASS (they still reference `nexus.3d.faceavatar` after rename — e.g. `media_url.test.ts` now asserts the faceavatar prefix; update its expected strings in this step if the rename pass already rewrote the source but the test still asserts the old prefix — they were rewritten together in step 3, so they match).

8. [ ] **Commit:** `feat(faceavatar): scaffold web app from trellis2 (rename + install)`

---

### Task P3.2 — Domain & service types for the two operators

faceavatar has TWO operators — `generate_head` (standalone bust) and `graft_head` (identity graft onto a base mesh). The copied `types.ts`/`defaults.ts`/`fields.ts` describe trellis2's `generate_3d`/`refine_3d`/`project_3d`. Replace the type/domain layer with faceavatar's contract (design spec §3). `refine_client.ts`/`project_client.ts` are deleted; a new `graft_client.ts` is added in P3.3.

**Files:**
- `extensions/builtin/faceavatar/web/src/services/types.ts` (rewrite)
- `extensions/builtin/faceavatar/web/src/domain/defaults.ts` (rewrite)
- `extensions/builtin/faceavatar/web/src/domain/fields.ts` (rewrite)
- `extensions/builtin/faceavatar/web/src/domain/presets.ts` + `presets.json` (rewrite to generate-head presets)
- delete `extensions/builtin/faceavatar/web/src/services/refine_client.ts`, `project_client.ts`

1. [ ] **Rewrite `src/services/types.ts`** — the `generate_head` + `graft_head` param shapes (spec §3). Full content:
   ```ts
   export interface ErrorEnvelope {
     category?: string;
     message?: string;
     requestId?: string;
   }

   /** Memory residency profile for the worker — controls block-swap / offload. */
   export type ResidencyProfile = "low_vram" | "balanced";

   /** FLAME expression applied to the fitted identity head. */
   export type ExpressionMode = "neutral" | "source";

   /** Crop framing of the produced bust. */
   export type CropMode = "bust" | "head";

   /** Tunable inputs for the `faceavatar.generate_head` operator. The input photo
    * ref is carried TOP-LEVEL in the start body, not inside params. */
   export interface GenerateParams {
     seed?: number;
     /** FLAME expression: neutral or copy the photo's expression. */
     expression?: ExpressionMode;
     /** Back-project the real photo as texture (default true). */
     texture?: boolean;
     /** Bust vs head crop (default bust). */
     crop?: CropMode;
     /** Arc2Avatar per-image optimization steps — latency/quality knob. */
     arc_iters?: number;
     residency?: ResidencyProfile;
   }

   /** Where the FLAME face-shell is cut into the base mesh. */
   export type SeamMode = "neck" | "hairline";

   /** Landmark auto-align vs a manual fallback transform. */
   export type AlignMode = "landmark" | "manual";

   /** Tunable inputs for the `faceavatar.graft_head` operator. The base_mesh +
    * photo refs are carried TOP-LEVEL in the start body, not inside params. */
   export interface GraftParams {
     seed?: number;
     /** Cut/weld boundary: neck ring or hairline. */
     seam?: SeamMode;
     /** Keep the base mesh's hair/back (default true). */
     keep_hair?: boolean;
     /** Laplacian blend width at the seam, 0..1. */
     blend_ring?: number;
     /** Landmark auto-align or manual transform. */
     align?: AlignMode;
     /** Blend textures across the seam (default true). */
     texture_blend?: boolean;
     /** Arc2Avatar per-image optimization steps — latency/quality knob. */
     arc_iters?: number;
     residency?: ResidencyProfile;
   }

   export type GenerationJobStatus =
     | "queued"
     | "running"
     | "succeeded"
     | "failed"
     | "cancelled";

   /** Which operator produced a job — drives history badges + base-mesh sourcing. */
   export type JobKind = "generate" | "graft";

   /** The metadata_json object the worker attaches to a finished mesh. Shape is
    * open — only the fields the UI surfaces are typed; the rest pass through. */
   export interface GenerationMetadata {
     attention_backend?: string;
     compute_cap?: string;
     stage_timings?: Record<string, number>;
     mesh?: { vertices?: number; faces?: number };
     textured?: boolean;
     identity_score?: number;
     seam?: string;
     sha256?: string;
     [key: string]: unknown;
   }

   export interface GenerationJob {
     id: string;
     /** Which operator produced this job. */
     kind: JobKind;
     /** Host artifact ref of the input photo (soft FK). */
     inputImageRef: string;
     /** Host artifact ref of the base mesh for graft jobs; null for generate. */
     baseMeshRef: string | null;
     /** Params union — generate or graft, by `kind`. */
     params: GenerateParams | GraftParams;
     status: GenerationJobStatus;
     /** Media ref of the produced GLB (mime model/gltf-binary) → GET /media/{glbRef}. */
     glbRef: string | null;
     metadata: GenerationMetadata | null;
     errorCode: number | null;
     errorMessage: string | null;
     createdAt: string;
     updatedAt: string;
   }
   ```

2. [ ] **Rewrite `src/domain/defaults.ts`** — generate + graft defaults (mirror worker defaults; spec §3):
   ```ts
   import type { GenerateParams, GraftParams } from "../services/types";

   /** Operator defaults for `faceavatar.generate_head`. Texture defaults ON
    * (back-project the real photo); neutral expression; bust crop. The input
    * photo is supplied top-level, not in params. */
   export const DEFAULT_PARAMS: GenerateParams = {
     seed: 0,
     expression: "neutral",
     texture: true,
     crop: "bust",
     arc_iters: 600,
     residency: "balanced",
   };

   /** Defaults for `faceavatar.graft_head`. Keep the base hair/back, weld at the
    * neck with a moderate Laplacian blend, landmark auto-align, blend textures. */
   export const DEFAULT_GRAFT_PARAMS: GraftParams = {
     seed: 0,
     seam: "neck",
     keep_hair: true,
     blend_ring: 0.35,
     align: "landmark",
     texture_blend: true,
     arc_iters: 600,
     residency: "balanced",
   };
   ```

3. [ ] **Rewrite `src/domain/fields.ts`** — the generate-head FieldControl specs (replaces the trellis2 generate knobs). `texture` is rendered as a dedicated toggle (like trellis2), so it is excluded from `TunableFieldKey`. Full content:
   ```ts
   import type { GenerateParams } from "../services/types";

   export type FieldControlKind = "number" | "slider" | "select" | "toggle";

   /** Operator inputs surfaced as generic FieldControls. The photo (dropzone) is
    * top-level, not a param; `texture` gets a dedicated toggle — both excluded. */
   export type TunableFieldKey = Exclude<keyof GenerateParams, "texture">;

   export interface FieldOption {
     value: string;
     label: string;
   }

   /** Declarative spec for a tunable operator field, rendered by FieldControl. */
   export interface FieldSpec {
     key: TunableFieldKey;
     label: string;
     help: string;
     control: FieldControlKind;
     min?: number;
     max?: number;
     step?: number;
     numeric?: boolean;
     options?: FieldOption[];
     default?: number | boolean | string;
     advanced?: boolean;
     gate?: { key: TunableFieldKey; in: readonly string[] };
   }

   export const FIELD_SPECS: readonly FieldSpec[] = [
     {
       key: "seed",
       label: "Seed",
       help: "Deterministic seed. 0 draws a fresh fit each run.",
       control: "number",
       min: 0,
       max: 2_147_483_647,
       step: 1,
       default: 0,
     },
     {
       key: "expression",
       label: "Expression",
       help: "Neutral resets the FLAME expression; Source copies the photo's expression.",
       control: "select",
       default: "neutral",
       options: [
         { value: "neutral", label: "Neutral" },
         { value: "source", label: "From photo" },
       ],
     },
     {
       key: "crop",
       label: "Crop",
       help: "Bust includes the neck/shoulders; Head is tighter to the face.",
       control: "select",
       default: "bust",
       options: [
         { value: "bust", label: "Bust" },
         { value: "head", label: "Head only" },
       ],
     },
     {
       key: "arc_iters",
       label: "Identity iters",
       help: "Arc2Avatar per-photo optimization steps. More = sharper identity, slower.",
       control: "slider",
       min: 100,
       max: 1_500,
       step: 50,
       default: 600,
       advanced: true,
     },
     {
       key: "residency",
       label: "Residency",
       help: "Balanced keeps weights resident; Low VRAM offloads between stages.",
       control: "select",
       default: "balanced",
       advanced: true,
       options: [
         { value: "balanced", label: "Balanced" },
         { value: "low_vram", label: "Low VRAM" },
       ],
     },
   ] as const;

   /** Primary fields render above the fold; advanced ones in the collapsible. */
   export const PRIMARY_FIELDS: readonly FieldSpec[] = FIELD_SPECS.filter(
     (spec) => !spec.advanced,
   );

   export const ADVANCED_FIELDS: readonly FieldSpec[] = FIELD_SPECS.filter(
     (spec) => spec.advanced,
   );

   /** A gated field is active only while its gate key holds an allowed value;
    * ungated fields are always active. */
   export function isFieldActive(
     spec: FieldSpec,
     params: Partial<Record<TunableFieldKey, unknown>>,
   ): boolean {
     if (!spec.gate) return true;
     return spec.gate.in.includes(String(params[spec.gate.key]));
   }
   ```

4. [ ] **Rewrite `src/domain/presets.ts` + `presets.json`** to generate-head quality presets. Keep the trellis2 `presets.ts` machinery (`matchPreset`, `PRESETS`) but re-author the JSON so each preset is a `Partial<GenerateParams>`. Read the existing `presets.ts` first to preserve its `matchPreset`/type shape, then rewrite `presets.json`:
   ```json
   [
     { "id": "fast", "label": "Fast", "hint": "Quick identity pass", "params": { "arc_iters": 250, "crop": "bust", "expression": "neutral" } },
     { "id": "balanced", "label": "Balanced", "hint": "Default quality", "params": { "arc_iters": 600, "crop": "bust", "expression": "neutral" } },
     { "id": "max", "label": "Max identity", "hint": "Sharpest likeness", "params": { "arc_iters": 1200, "crop": "bust", "expression": "source" } }
   ]
   ```
   Adjust `presets.ts` types so `params` is `Partial<GenerateParams>`. Update `presets.test.ts` expectations to match the new ids/params.

5. [ ] **Delete the trellis2-only service clients** (replaced by `graft_client.ts` in P3.3):
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   rm src/services/refine_client.ts src/services/project_client.ts
   ```

6. [ ] **Update `src/domain/error_codes.ts`** copy from "TRELLIS 2 worker" → "Face Avatar worker" (prose only; same code map). Replace the three hints' "TRELLIS 2"/"triangle budget" wording with faceavatar-appropriate copy ("the Face Avatar worker", "lower the identity iters or switch residency to Low VRAM").

7. [ ] Gate (will still fail at the store/view layer — that's expected; only confirm the domain/service layer type-errors are resolved by P3.3):
   - This task's files do not compile in isolation (the store imports the now-deleted clients). Do NOT run the full gate yet; proceed to P3.3 which rewires the store. (Commit happens after P3.3.)

---

### Task P3.3 — Services: generate + graft API clients, events, history

Rewire the service layer to faceavatar's two operations. `generate_client.ts` keeps the trellis2 shape (renamed event method strings). NEW `graft_client.ts` posts `base_mesh` + photo + graft params. `generate_events.ts` renames the SSE method namespace to `faceavatar.*`. `history_client.ts` is unchanged in shape (already generic). `http.ts`/`media_url.ts`/`upload_client.ts` already carry the renamed `nexus.3d.faceavatar` prefix from P3.1.

**Files:**
- `extensions/builtin/faceavatar/web/src/services/generate_events.ts` (rewrite method names + frame types)
- `extensions/builtin/faceavatar/web/src/services/generate_client.ts` (keep; verify it imports the renamed events)
- `extensions/builtin/faceavatar/web/src/services/graft_client.ts` (NEW)
- `extensions/builtin/faceavatar/web/src/domain/generate_state.ts` (rewrite reducer `case` strings to `faceavatar.*`; drop trellis2 stage vocab)
- `extensions/builtin/faceavatar/web/src/store/generate_request_store.tsx` (rewire: drop refine/project, add `startGraft`)

1. [ ] **Rewrite `src/services/generate_events.ts`** — faceavatar SSE namespace + a simplified stage vocab (both operators emit `fit`/`align`/`weld`/`texture`/`glb`; generate uses `fit`/`texture`/`glb`). Full content:
   ```ts
   import type { GenerationMetadata } from "./types";

   /** Canonical JSON-RPC-shaped notification methods on the progress SSE stream.
    * The rust shim is the wire authority; these names are FROZEN. Both operators
    * reuse the same `generate.*` frame vocabulary. */
   export const GENERATE_METHODS = {
     progress: "faceavatar.generate.progress",
     done: "faceavatar.generate.done",
     error: "faceavatar.generate.error",
   } as const;

   /** Worker stage vocabulary, in emission order. `align`/`weld` only fire for the
    * graft operator; generate leaves them idle. The UI tolerates unknown stages —
    * this list only drives ordering, never frame parsing. */
   export const WORKFLOW_STAGES = [
     "fit",
     "align",
     "weld",
     "texture",
     "glb",
   ] as const;

   export type WorkflowStage = (typeof WORKFLOW_STAGES)[number];

   export interface ProgressFrame {
     method: "faceavatar.generate.progress";
     params: { stage: string; step: number; total: number };
   }

   export interface DoneFrame {
     method: "faceavatar.generate.done";
     params: { glbRef: string; metadata?: GenerationMetadata | null };
   }

   export interface ErrorFrame {
     method: "faceavatar.generate.error";
     params: { code: number; message: string };
   }

   export type GenerateFrame = ProgressFrame | DoneFrame | ErrorFrame;
   ```

2. [ ] **Update `src/domain/generate_state.ts`** — change the three reducer `case` strings from `trellis2.generate.*` to `faceavatar.generate.*`. The rest (stage graph, fractions) is already generic over `WORKFLOW_STAGES`. Apply exactly:
   - `case "trellis2.generate.progress"` → `case "faceavatar.generate.progress"`
   - `case "trellis2.generate.done"` → `case "faceavatar.generate.done"`
   - `case "trellis2.generate.error"` → `case "faceavatar.generate.error"`
   No other edits — `freshStageStates`/`advanceStages`/`fractionFor` read `WORKFLOW_STAGES` (now 5 entries).

3. [ ] **Verify `src/services/generate_client.ts`** is unchanged in shape and compiles against the renamed events (it imports `GenerateFrame` from `./generate_events` and `GenerateParams` from `./types` — both still exist). No edit needed. The `/generate/start`, `/generate/jobs/{id}/cancel`, `/generate/jobs/{id}/events` paths are operator-agnostic and shared by both generate + graft.

4. [ ] **Create `src/services/graft_client.ts`** (NEW) — posts the base mesh ref + photo + graft params to `/graft/start`, returning a `jobId` that streams over the SAME `/generate/jobs/{id}/events` SSE (the rust router unifies the stream). Full content:
   ```ts
   import { apiFetch } from "./http";
   import type { GraftParams } from "./types";

   export interface StartGraftRequest {
     /** Host artifact ref / media ref of the base mesh GLB to graft onto. */
     base_mesh: string;
     /** Host artifact ref of the uploaded input photo (from POST /uploads). */
     image: string;
     params: GraftParams;
   }

   export interface StartGraftResponse {
     jobId: string;
   }

   export async function startGraft(
     body: StartGraftRequest,
   ): Promise<StartGraftResponse> {
     return apiFetch("/graft/start", {
       method: "POST",
       body: JSON.stringify(body),
     });
   }
   ```

5. [ ] **Rewire `src/store/generate_request_store.tsx`** — drop the trellis2 refine/project actions, add a `startGraft` action. The store keeps the generate path verbatim (it is operator-agnostic once the SSE namespace is renamed). Apply these surgical edits to the copied file:
   - **Imports:** delete `import { startRefine } from "../services/refine_client";` and `import { startProject } from "../services/project_client";`. Add `import { startGraft } from "../services/graft_client";`. Change the `types` import to `import type { GenerateParams, GenerationJob, GraftParams } from "../services/types";` (drop `ProjectParams`, `RefineParams`).
   - **sessionStorage key:** the `ACTIVE_JOB_KEY` literal was renamed by P3.1 to `"nexus.3d.faceavatar.active-job"` — confirm.
   - **Actions interface:** in `GenerateRequestActions`, replace the `startRefine` and `startProject` members with a single:
     ```ts
     startGraft: (
       baseMeshRef: string,
       imageRef: string,
       params: GraftParams,
     ) => Promise<void>;
     ```
   - **Implementation:** delete the `startRefineJob` and `startProjectJob` `useCallback`s. Add:
     ```ts
     const startGraftJob = useCallback(
       async (baseMeshRef: string, sourceImageRef: string, graftParams: GraftParams) => {
         streamCleanup.current?.();
         const body = { base_mesh: baseMeshRef, image: sourceImageRef, params: graftParams };
         const { jobId } = await startGraft(body);
         setGenerate(startedState(sourceImageRef));
         persistActiveJob(jobId);
         subscribeToJob(jobId);
       },
       [subscribeToJob],
     );
     ```
   - **Context value:** in the `useMemo` value object replace `startRefine: startRefineJob, startProject: startProjectJob,` with `startGraft: startGraftJob,` and update the dependency array (remove `startRefineJob`, `startProjectJob`; add `startGraftJob`).
   - The `jobToState`/`showJobResult`/resume effects are unchanged — they read generic `GenerationJob` fields (now including `kind`/`baseMeshRef`, which pass through harmlessly).

6. [ ] **Update `dev/mock_backend.ts`** so offline preview serves both operators. Apply:
   - Rename `PREFIX` to `/api/v1/extensions/nexus.3d.faceavatar` (done by P3.1).
   - Change `buildTimeline` stage source to the new `WORKFLOW_STAGES` and the done/progress method strings to `faceavatar.generate.*` (the bulk rename already did the method strings via `generate_events`; the inline `jrpc("trellis2.generate.progress", …)` literals in `mock_backend.ts` were NOT renamed by P3.1's pass — fix them now to `faceavatar.generate.progress`/`.done`).
   - Add a `/graft/start` POST handler mirroring `/generate/start` (builds a timeline over `["fit","align","weld","texture","glb"]`, returns a `jobId`, registers the timeline under `/generate/jobs/{jobId}/events`).
   - Update the `sampleJobs` fixtures to the new `GenerationJob` shape (add `kind: "generate"` / `kind: "graft"`, `baseMeshRef`). At least one `succeeded` `kind: "generate"` job so the head-refine base-mesh dropdown has an entry offline.

7. [ ] Full gate (now the store/services compile):
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   node node_modules/typescript/bin/tsc --noEmit
   node node_modules/.bin/biome lint src
   node node_modules/vitest/vitest.mjs run
   ```
   Expected: tsc clean. vitest: the copied `generate_form.test.tsx` will FAIL (it asserts trellis2 field labels "Sparse steps" etc.) — that is addressed in P3.4 (generate view) where the form is re-pointed at faceavatar fields and the test rewritten. For THIS commit, update `media_url.test.ts`/`presets.test.ts` to green and mark `generate_form.test.tsx` + any model_viewer/history tests; if a copied test asserts removed trellis2 vocab, update it now or skip with a tracked TODO that P3.4/P3.6 finalize.

8. [ ] **Commit:** `feat(faceavatar): web service + domain layer for generate_head + graft_head`

---

### Task P3.4 — generate view (standalone: photo → head GLB)

Re-point the copied generate view at faceavatar fields and copy. The generate flow (upload → submit → progress → ModelViewer preview + download + history) is identical to trellis2's `generate.view.tsx` once the form fields + preview actions are faceavatar-shaped. **Remove the trellis2 refine/project buttons** from the preview stage (faceavatar's "refine" is the separate head-refine view, not an in-place pass).

**Files:**
- `extensions/builtin/faceavatar/web/src/views/generate/generate.view.tsx` (copy mostly verbatim; update Panel eyebrow/title copy)
- `extensions/builtin/faceavatar/web/src/views/generate/components/generate_form.tsx` (drop the trellis2 dual-toggle row for `remove_background`; keep the single `texture` toggle; render faceavatar PRIMARY/ADVANCED fields)
- `extensions/builtin/faceavatar/web/src/views/generate/components/preview_stage.tsx` (strip refine + project buttons + their controls/crop slot; keep viewport + meta + download)
- `extensions/builtin/faceavatar/web/src/views/generate/components/image_uploader.tsx` (copy verbatim — already generic; rename hint copy if desired)
- `extensions/builtin/faceavatar/web/src/views/generate/components/generate_progress.tsx` (update `STAGE_LABELS` to the faceavatar stage vocab + copy)

1. [ ] **`generate_form.tsx`** — keep the structure but:
   - Update `STRING_KEYS` to `new Set<TunableFieldKey>(["expression", "crop", "residency"])`.
   - Delete the `remove_background` toggle row entirely (faceavatar has no background toggle).
   - Keep the `texture` toggle row; change its copy to: title "Project photo as texture", hint "On back-projects the real photo onto the head for likeness. Off exports an untextured FLAME head."
   - Keep `GuidanceSection`? faceavatar has no per-stage CFG guidance. **Remove** the `GuidanceSection` import + usage and delete `src/views/generate/components/guidance_section.tsx`/`.css.ts` + `src/domain/guidance.ts`/`guidance.test.ts`. Update the store: delete `guidanceDraft`/`setGuidance`/`buildGuidancePatch` usage in `generate_request_store.tsx` (the `startJob` body becomes `{ image: imageRef, params }`).
   - `applyChange` keeps its number/string branch (now over the faceavatar keys).

2. [ ] **`preview_stage.tsx`** — strip the trellis2 refine/project machinery (this is a generate-only preview):
   - Remove `startRefine`/`startProject` from the `useGenerateRequest()` destructure (and all `refining`/`projecting`/`cropRef`/resolution/steps/maxTokens state, the refine controls grid, the crop slot, the `onRefine`/`onProject` callbacks, the `DEFAULT_REFINE_PARAMS`/`DEFAULT_PROJECT_PARAMS` imports).
   - Keep: the `viewport` (ModelViewer when `glbUrl`, else the empty stage), the `meta` block (status dot, glbRef, Format/Triangles/Vertices rows via `readMeta`), and the **Download GLB** anchor.
   - `readMeta` keeps the same metadata shape (mesh.faces/vertices, textured). Optionally surface `identity_score` as an extra MetaRow ("Identity" → `metadata.identity_score?.toFixed(2)`).
   - `describeStatus` copy: "No head yet" / "Run a generation to preview the head." / "Generating…" → "Fitting the identity head — the preview appears here when it lands." / done → "Head ready".

3. [ ] **`generate.view.tsx`** — verbatim copy except Panel copy:
   - Eyebrow: `"OPERATOR · FACEAVATAR.GENERATE_HEAD"`
   - Title: `"New head"` · description: `"One photo in, one identity head GLB out."`
   - Everything else (PreviewStage, GenerateForm, submit/cancel Button row, Progress panel, History panel) is identical.

4. [ ] **`generate_progress.tsx`** — replace `STAGE_LABELS` with the faceavatar vocab:
   ```ts
   const STAGE_LABELS: Record<string, string> = {
     fit: "Fitting identity (Arc2Avatar)…",
     align: "Aligning to base mesh…",
     weld: "Welding face shell…",
     texture: "Projecting photo texture…",
     glb: "Exporting GLB…",
   };
   ```
   Done-card copy: "Head ready" / "Preview, orbit and download the GLB from the stage above." Keep the `MetadataView` (add an `identity_score` row if present).

5. [ ] **Rewrite `tests/unit/generate_form.test.tsx`** to the faceavatar fields (full test in P3.6). For this commit, at minimum update the label assertions: primary fields are "Seed", "Expression", "Crop"; advanced reveals "Identity iters", "Residency"; default payload equals `DEFAULT_PARAMS`.

6. [ ] Gate:
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   node node_modules/typescript/bin/tsc --noEmit
   node node_modules/.bin/biome lint src
   node node_modules/vitest/vitest.mjs run
   ```
   Expected: all PASS (generate_form test rewritten, refine/project/guidance removed cleanly).

7. [ ] **Commit:** `feat(faceavatar): generate view (photo → identity head GLB)`

---

### Task P3.5 — NEW head-refine view (base GLB + photo + graft knobs → before/after)

The head-refine view is the new surface. Layout (spec §7): a base-mesh source control (dropdown of recent faceavatar mesh artifacts OR file upload), a photo uploader, graft knobs (seam select, keep-hair toggle, blend-ring slider, align select, texture-blend toggle), a **Refine head** submit, and a **before/after** panel showing the base mesh in one ModelViewer and the grafted result in another, plus a GLB download.

> **Base-mesh source = boundary-clean.** faceavatar never references trellis. The dropdown lists faceavatar's OWN succeeded generate-head jobs (host-owned mesh artifacts via the existing `/generate/jobs` history endpoint, filtered to `kind === "generate"` + `glbRef`), and an **Upload GLB** option for any external mesh (incl. one the user happened to make in trellis). The selected value is an opaque media ref. A `?baseMesh=<ref>` URL param pre-selects (the spec's deep-link CTA), handled generically.

**Files (all NEW unless noted):**
- `extensions/builtin/faceavatar/web/src/services/glb_upload_client.ts` (NEW — upload a GLB, returns a ref)
- `extensions/builtin/faceavatar/web/src/views/head-refine/head_refine.view.tsx` (NEW)
- `extensions/builtin/faceavatar/web/src/views/head-refine/head_refine.css.ts` (NEW)
- `extensions/builtin/faceavatar/web/src/views/head-refine/components/base_mesh_source.tsx` + `.css.ts` (NEW)
- `extensions/builtin/faceavatar/web/src/views/head-refine/components/graft_controls.tsx` + `.css.ts` (NEW)
- `extensions/builtin/faceavatar/web/src/views/head-refine/components/before_after.tsx` + `.css.ts` (NEW)
- `extensions/builtin/faceavatar/web/src/views/head-refine/use_graft_form.ts` (NEW — assembles graft params; the unit-testable seam)

1. [ ] **`src/services/glb_upload_client.ts`** (NEW) — mirror `upload_client.ts` for a GLB file. The host `/uploads` endpoint is content-agnostic; this is a thin typed wrapper that accepts `model/gltf-binary`:
   ```ts
   import { EXTENSION_PREFIX, ExtensionApiError } from "./http";
   import type { ErrorEnvelope } from "./types";

   export interface GlbUploadResponse {
     ref: string;
   }

   /** Upload a base mesh GLB; the host stores it and returns its artifact ref.
    * Reuses the generic /uploads endpoint (content-agnostic). */
   export async function uploadGlb(file: File): Promise<GlbUploadResponse> {
     const body = new FormData();
     body.append("file", file);
     const resp = await fetch(`${EXTENSION_PREFIX}/uploads`, { method: "POST", body });
     if (!resp.ok) {
       let envelope: ErrorEnvelope | null = null;
       try {
         envelope = (await resp.json()) as ErrorEnvelope;
       } catch {
         envelope = null;
       }
       throw new ExtensionApiError(
         resp.status,
         envelope?.category ?? "unknown",
         envelope?.message ?? resp.statusText,
         envelope?.requestId,
       );
     }
     return (await resp.json()) as GlbUploadResponse;
   }
   ```

2. [ ] **`src/views/head-refine/use_graft_form.ts`** (NEW) — the local form state + param assembly. This is the **unit-testable seam** (P3.6 tests `assembleGraftParams`). Full content:
   ```ts
   import { useCallback, useState } from "react";
   import { DEFAULT_GRAFT_PARAMS } from "../../domain/defaults";
   import type { AlignMode, GraftParams, SeamMode } from "../../services/types";

   export interface GraftFormState {
     seam: SeamMode;
     keepHair: boolean;
     blendRing: number;
     align: AlignMode;
     textureBlend: boolean;
   }

   export const INITIAL_GRAFT_FORM: GraftFormState = {
     seam: DEFAULT_GRAFT_PARAMS.seam ?? "neck",
     keepHair: DEFAULT_GRAFT_PARAMS.keep_hair ?? true,
     blendRing: DEFAULT_GRAFT_PARAMS.blend_ring ?? 0.35,
     align: DEFAULT_GRAFT_PARAMS.align ?? "landmark",
     textureBlend: DEFAULT_GRAFT_PARAMS.texture_blend ?? true,
   };

   /** Map the UI form state to the wire `GraftParams`. Pure + exported so the
    * param assembly is unit-testable without rendering. Carries the operator
    * defaults for the fields the form does not expose (seed, arc_iters,
    * residency). */
   export function assembleGraftParams(form: GraftFormState): GraftParams {
     return {
       ...DEFAULT_GRAFT_PARAMS,
       seam: form.seam,
       keep_hair: form.keepHair,
       blend_ring: clamp01(form.blendRing),
       align: form.align,
       texture_blend: form.textureBlend,
     };
   }

   function clamp01(n: number): number {
     if (Number.isNaN(n)) return 0;
     return Math.min(1, Math.max(0, n));
   }

   export interface GraftFormHandle {
     form: GraftFormState;
     setSeam: (seam: SeamMode) => void;
     setKeepHair: (keep: boolean) => void;
     setBlendRing: (ring: number) => void;
     setAlign: (align: AlignMode) => void;
     setTextureBlend: (blend: boolean) => void;
   }

   export function useGraftForm(): GraftFormHandle {
     const [form, setForm] = useState<GraftFormState>(INITIAL_GRAFT_FORM);
     const setSeam = useCallback((seam: SeamMode) => setForm((f) => ({ ...f, seam })), []);
     const setKeepHair = useCallback((keepHair: boolean) => setForm((f) => ({ ...f, keepHair })), []);
     const setBlendRing = useCallback((blendRing: number) => setForm((f) => ({ ...f, blendRing })), []);
     const setAlign = useCallback((align: AlignMode) => setForm((f) => ({ ...f, align })), []);
     const setTextureBlend = useCallback(
       (textureBlend: boolean) => setForm((f) => ({ ...f, textureBlend })),
       [],
     );
     return { form, setSeam, setKeepHair, setBlendRing, setAlign, setTextureBlend };
   }
   ```

3. [ ] **`src/views/head-refine/components/base_mesh_source.tsx`** (NEW) — dropdown of recent faceavatar generate-head meshes + an Upload GLB option. Loads history via `useHistory` (already generic) and filters to `kind === "generate"` succeeded jobs with a `glbRef`. Full content:
   ```tsx
   import { type ChangeEvent, type ReactElement, useCallback, useMemo, useRef, useState } from "react";
   import { toast } from "sonner";
   import { useHistory } from "../../../hooks/use_history";
   import { ExtensionApiError } from "../../../services/http";
   import { uploadGlb } from "../../../services/glb_upload_client";
   import type { GenerationJob } from "../../../services/types";
   import * as styles from "./base_mesh_source.css";

   const GLB_ACCEPT = "model/gltf-binary,.glb";
   const UPLOAD_VALUE = "__upload__";

   interface BaseMeshSourceProps {
     /** Currently selected base mesh ref (artifact/media ref), or null. */
     value: string | null;
     /** Human label for the current selection (for the uploaded-file name). */
     label: string | null;
     onSelect: (ref: string, label: string) => void;
     onClear: () => void;
     disabled?: boolean;
   }

   /** Picks the base mesh to graft onto: a recent faceavatar head OR an uploaded
    * GLB. Boundary-clean — the dropdown only ever lists faceavatar's own
    * host-owned mesh artifacts; an external mesh (e.g. one made in another tool)
    * arrives via upload as an opaque ref. */
   export function BaseMeshSource({
     value,
     label,
     onSelect,
     onClear,
     disabled = false,
   }: BaseMeshSourceProps): ReactElement {
     const history = useHistory("head-refine");
     const fileRef = useRef<HTMLInputElement | null>(null);
     const [uploading, setUploading] = useState(false);

     const meshes = useMemo(
       () => history.jobs.filter((j) => j.kind === "generate" && j.status === "succeeded" && j.glbRef),
       [history.jobs],
     );

     const onPickFile = useCallback(() => fileRef.current?.click(), []);

     const onFile = useCallback(
       async (event: ChangeEvent<HTMLInputElement>) => {
         const file = event.target.files?.[0];
         event.target.value = "";
         if (!file) return;
         setUploading(true);
         try {
           const { ref } = await uploadGlb(file);
           onSelect(ref, file.name);
         } catch (err) {
           const message =
             err instanceof ExtensionApiError ? err.message : "GLB upload failed — try again.";
           toast.error(message);
         } finally {
           setUploading(false);
         }
       },
       [onSelect],
     );

     const onSelectChange = useCallback(
       (event: ChangeEvent<HTMLSelectElement>) => {
         const next = event.target.value;
         if (next === UPLOAD_VALUE) {
           onPickFile();
           return;
         }
         if (next === "") {
           onClear();
           return;
         }
         onSelect(next, meshSummary(meshes.find((m) => m.glbRef === next)));
       },
       [meshes, onClear, onPickFile, onSelect],
     );

     const isUploaded = value !== null && !meshes.some((m) => m.glbRef === value);

     return (
       <div className={styles.wrap}>
         <label className={styles.label} htmlFor="faceavatar-base-mesh">
           Base mesh
         </label>
         <select
           id="faceavatar-base-mesh"
           className={styles.select}
           value={isUploaded ? "" : (value ?? "")}
           disabled={disabled || uploading}
           onChange={onSelectChange}
         >
           <option value="">{uploading ? "Uploading…" : "Select a recent head…"}</option>
           {meshes.map((job) => (
             <option key={job.id} value={job.glbRef ?? ""}>
               {meshSummary(job)}
             </option>
           ))}
           <option value={UPLOAD_VALUE}>Upload a GLB…</option>
         </select>
         <input
           ref={fileRef}
           type="file"
           className={styles.hiddenInput}
           accept={GLB_ACCEPT}
           tabIndex={-1}
           onChange={(e) => void onFile(e)}
         />
         {value ? (
           <div className={styles.selected}>
             <span className={styles.selectedIcon} aria-hidden="true">
               deployed_code
             </span>
             <span className={styles.selectedName} title={value}>
               {label ?? value}
             </span>
             <button type="button" className={styles.clearBtn} onClick={onClear} disabled={disabled}>
               Clear
             </button>
           </div>
         ) : (
           <span className={styles.hint}>Pick a recent Face Avatar head, or upload any GLB.</span>
         )}
       </div>
     );
   }

   function meshSummary(job: GenerationJob | undefined): string {
     if (!job) return "head.glb";
     const faces = job.metadata?.mesh?.faces;
     const facePart = typeof faces === "number" ? ` · ${faces.toLocaleString()} faces` : "";
     return `${job.id}${facePart}`;
   }
   ```

4. [ ] **`base_mesh_source.css.ts`** (NEW) — vanilla-extract, reusing `vars` (Spectral Graphite). Mirror the look of `image_uploader.css.ts`/`preview_stage.css.ts` controls. Full content:
   ```ts
   import { style } from "@vanilla-extract/css";
   import { vars } from "../../../theme/tokens.css";

   export const wrap = style({
     display: "flex",
     flexDirection: "column",
     gap: vars.space.sm,
   });

   export const label = style({
     fontFamily: vars.font.mono,
     fontSize: vars.text.micro,
     letterSpacing: vars.tracking.label,
     textTransform: "uppercase",
     color: vars.color.textFaint,
   });

   export const select = style({
     appearance: "none",
     width: "100%",
     height: "40px",
     padding: `0 ${vars.space.md}`,
     borderRadius: vars.radius.md,
     background: vars.color.canvas,
     border: "none",
     boxShadow: `inset 0 0 0 1px ${vars.color.borderSubtle}`,
     fontFamily: vars.font.body,
     fontSize: vars.text.body,
     color: vars.color.text,
     cursor: "pointer",
     selectors: {
       "&:focus-visible": { outline: "none", boxShadow: vars.shadow.focusRing },
       "&:disabled": { cursor: "not-allowed", opacity: 0.55 },
     },
   });

   export const hiddenInput = style({
     position: "absolute",
     width: "1px",
     height: "1px",
     padding: 0,
     margin: "-1px",
     overflow: "hidden",
     clip: "rect(0, 0, 0, 0)",
     whiteSpace: "nowrap",
     border: 0,
   });

   export const selected = style({
     display: "flex",
     alignItems: "center",
     gap: vars.space.sm,
     padding: `${vars.space.sm} ${vars.space.md}`,
     borderRadius: vars.radius.md,
     background: vars.color.surfaceFloor,
     boxShadow: `inset 0 0 0 1px ${vars.color.borderSubtle}`,
   });

   export const selectedIcon = style({
     fontFamily: "'Material Symbols Outlined'",
     fontSize: "18px",
     lineHeight: 1,
     color: vars.color.textFaint,
     flexShrink: 0,
   });

   export const selectedName = style({
     flex: 1,
     minWidth: 0,
     fontFamily: vars.font.mono,
     fontSize: vars.text.caption,
     color: vars.color.text,
     whiteSpace: "nowrap",
     overflow: "hidden",
     textOverflow: "ellipsis",
   });

   export const clearBtn = style({
     flexShrink: 0,
     background: "transparent",
     border: "none",
     padding: `${vars.space.xs} ${vars.space.sm}`,
     borderRadius: vars.radius.sm,
     fontFamily: vars.font.body,
     fontSize: vars.text.caption,
     fontWeight: vars.weight.medium,
     color: vars.color.textMuted,
     cursor: "pointer",
     selectors: {
       "&:hover:not(:disabled)": { color: vars.color.text },
       "&:disabled": { cursor: "not-allowed", opacity: 0.55 },
     },
   });

   export const hint = style({
     fontSize: vars.text.caption,
     color: vars.color.textMuted,
   });
   ```

5. [ ] **`src/views/head-refine/components/graft_controls.tsx`** (NEW) — the graft knobs (seam select, keep-hair toggle, blend-ring slider, align select, texture-blend toggle). Driven by the `useGraftForm` handle. Full content:
   ```tsx
   import type { ReactElement } from "react";
   import type { GraftFormHandle } from "../use_graft_form";
   import type { AlignMode, SeamMode } from "../../../services/types";
   import * as styles from "./graft_controls.css";

   interface GraftControlsProps {
     handle: GraftFormHandle;
     disabled?: boolean;
   }

   export function GraftControls({ handle, disabled = false }: GraftControlsProps): ReactElement {
     const { form, setSeam, setKeepHair, setBlendRing, setAlign, setTextureBlend } = handle;
     return (
       <div className={styles.grid}>
         <label className={styles.ctl}>
           <span className={styles.ctlLabel}>Seam</span>
           <select
             className={styles.input}
             aria-label="Seam"
             value={form.seam}
             disabled={disabled}
             onChange={(e) => setSeam(e.target.value as SeamMode)}
           >
             <option value="neck">Neck</option>
             <option value="hairline">Hairline</option>
           </select>
         </label>

         <label className={styles.ctl}>
           <span className={styles.ctlLabel}>Align</span>
           <select
             className={styles.input}
             aria-label="Align"
             value={form.align}
             disabled={disabled}
             onChange={(e) => setAlign(e.target.value as AlignMode)}
           >
             <option value="landmark">Landmark (auto)</option>
             <option value="manual">Manual</option>
           </select>
         </label>

         <label className={styles.ctlWide}>
           <span className={styles.ctlLabelRow}>
             <span className={styles.ctlLabel}>Blend ring</span>
             <span className={styles.readout}>{form.blendRing.toFixed(2)}</span>
           </span>
           <input
             className={styles.slider}
             type="range"
             aria-label="Blend ring"
             min={0}
             max={1}
             step={0.05}
             value={form.blendRing}
             disabled={disabled}
             onChange={(e) => setBlendRing(Number(e.target.value))}
           />
         </label>

         <div className={styles.toggleRow}>
           <div className={styles.toggleCopy}>
             <span className={styles.toggleTitle}>Keep hair / back</span>
             <span className={styles.toggleHint}>Retain the base mesh's hair and back of head.</span>
           </div>
           <button
             type="button"
             role="switch"
             aria-checked={form.keepHair}
             aria-label="Keep hair"
             disabled={disabled}
             className={styles.toggle}
             onClick={() => setKeepHair(!form.keepHair)}
           >
             <span className={styles.toggleThumb} aria-hidden="true" />
           </button>
         </div>

         <div className={styles.toggleRow}>
           <div className={styles.toggleCopy}>
             <span className={styles.toggleTitle}>Blend textures</span>
             <span className={styles.toggleHint}>Match albedo across the seam between the two meshes.</span>
           </div>
           <button
             type="button"
             role="switch"
             aria-checked={form.textureBlend}
             aria-label="Blend textures"
             disabled={disabled}
             className={styles.toggle}
             onClick={() => setTextureBlend(!form.textureBlend)}
           >
             <span className={styles.toggleThumb} aria-hidden="true" />
           </button>
         </div>
       </div>
     );
   }
   ```

6. [ ] **`graft_controls.css.ts`** (NEW) — reuse the toggle/slider patterns from `generate_form.css.ts` + `field_control.css.ts`. Author a `grid` (2-col, wide cells span both), `ctl`/`ctlWide`/`ctlLabel`/`ctlLabelRow`/`readout`/`input`/`slider`, and the `toggleRow`/`toggleCopy`/`toggleTitle`/`toggleHint`/`toggle`/`toggleThumb` classes — copy the visual treatment of the existing `generate_form.css.ts` toggle (a 44×24 pill with an animated thumb keyed off `aria-checked` via the `selectors` `&[aria-checked="true"]`). Use only `vars` tokens. (Mirror the exact toggle CSS from `src/views/generate/components/generate_form.css.ts` — read it and copy the `toggle`/`toggleThumb` style blocks verbatim into this file so both surfaces look identical.)

7. [ ] **`src/views/head-refine/components/before_after.tsx`** (NEW) — two ModelViewers side by side (base mesh vs grafted result) + download. Full content:
   ```tsx
   import type { ReactElement } from "react";
   import { ModelViewer } from "../../../components/media/model_viewer";
   import type { GenerateState } from "../../../domain/generate_state";
   import { mediaUrlForRef } from "../../../services/media_url";
   import * as styles from "./before_after.css";

   interface BeforeAfterProps {
     baseMeshRef: string | null;
     state: GenerateState;
   }

   /** Side-by-side base mesh (before) vs grafted identity head (after). The after
    * pane shows the live result once the graft job completes; until then it shows
    * a status hint. Boundary-clean — both refs are opaque media refs. */
   export function BeforeAfter({ baseMeshRef, state }: BeforeAfterProps): ReactElement {
     const baseUrl = mediaUrlForRef(baseMeshRef);
     const resultUrl = state.phase === "done" ? mediaUrlForRef(state.glbRef) : null;
     const downloadName = state.glbRef ? `${state.glbRef}.glb` : "grafted-head.glb";

     return (
       <div className={styles.wrap}>
         <div className={styles.pane}>
           <span className={styles.paneLabel}>Before · base mesh</span>
           {baseUrl ? (
             <ModelViewer url={baseUrl} alt="Base mesh" className={styles.viewer} />
           ) : (
             <div className={styles.empty}>Pick a base mesh to preview.</div>
           )}
         </div>
         <div className={styles.pane}>
           <span className={styles.paneLabel}>After · identity graft</span>
           {resultUrl ? (
             <ModelViewer url={resultUrl} alt="Grafted identity head" className={styles.viewer} />
           ) : (
             <div className={styles.empty}>{afterHint(state.phase)}</div>
           )}
           {resultUrl ? (
             <a className={styles.download} href={resultUrl} download={downloadName}>
               <span className={styles.downloadIcon} aria-hidden="true">
                 download
               </span>
               Download GLB
             </a>
           ) : null}
         </div>
       </div>
     );
   }

   function afterHint(phase: GenerateState["phase"]): string {
     switch (phase) {
       case "running":
         return "Grafting the identity face — the result appears here when it lands.";
       case "error":
         return "Graft failed — see the progress panel, then try again.";
       case "cancelled":
         return "Graft cancelled.";
       default:
         return "Run a refine to weld the identity head.";
     }
   }
   ```

8. [ ] **`before_after.css.ts`** (NEW) — a 2-col responsive grid (collapses to 1-col under 760px), `pane` cells with a `paneLabel` mono eyebrow, the `viewer` (strip radius like `preview_stage.css.ts`'s `viewer`), an `empty` placeholder, and a `download` anchor (reuse the `download`/`downloadIcon` treatment from `preview_stage.css.ts`). Use only `vars`. Mirror `preview_stage.css.ts` patterns for the viewport background + download button.

9. [ ] **`src/views/head-refine/head_refine.view.tsx`** (NEW) — composes the surface and wires submit → `startGraft`. Reads `?baseMesh=` from the route for the deep-link CTA. Full content:
   ```tsx
   import { type ReactElement, useCallback, useEffect, useState } from "react";
   import { useSearchParams } from "react-router";
   import { toast } from "sonner";
   import { Button } from "../../components/ui/button";
   import { Panel } from "../../components/ui/panel";
   import { ImageUploader } from "../generate/components/image_uploader";
   import { GenerateProgress } from "../generate/components/generate_progress";
   import { ExtensionApiError } from "../../services/http";
   import { useGenerateRequest } from "../../store/generate_request_store";
   import { BaseMeshSource } from "./components/base_mesh_source";
   import { BeforeAfter } from "./components/before_after";
   import { GraftControls } from "./components/graft_controls";
   import { assembleGraftParams, useGraftForm } from "./use_graft_form";
   import * as styles from "./head_refine.css";

   export function HeadRefineView(): ReactElement {
     const { imageRef, generate, startGraft, resetGenerate } = useGenerateRequest();
     const graftForm = useGraftForm();
     const [baseMeshRef, setBaseMeshRef] = useState<string | null>(null);
     const [baseMeshLabel, setBaseMeshLabel] = useState<string | null>(null);
     const [submitting, setSubmitting] = useState(false);
     const [params] = useSearchParams();

     useEffect(() => {
       const fromUrl = params.get("baseMesh");
       if (fromUrl && !baseMeshRef) {
         setBaseMeshRef(fromUrl);
         setBaseMeshLabel(fromUrl);
       }
     }, [params, baseMeshRef]);

     const busy = generate.phase === "running";
     const blocked = !baseMeshRef || !imageRef || busy;

     const selectBase = useCallback((ref: string, label: string) => {
       setBaseMeshRef(ref);
       setBaseMeshLabel(label);
     }, []);
     const clearBase = useCallback(() => {
       setBaseMeshRef(null);
       setBaseMeshLabel(null);
     }, []);

     const submit = useCallback(async () => {
       if (!baseMeshRef || !imageRef) {
         toast.error("Pick a base mesh and upload a photo before refining.");
         return;
       }
       setSubmitting(true);
       try {
         await startGraft(baseMeshRef, imageRef, assembleGraftParams(graftForm.form));
         toast.success("Head refine started.");
       } catch (err) {
         const message =
           err instanceof ExtensionApiError ? err.message : "Could not start the head refine.";
         toast.error(message);
       } finally {
         setSubmitting(false);
       }
     }, [baseMeshRef, imageRef, graftForm.form, startGraft]);

     return (
       <div className={styles.view}>
         <BeforeAfter baseMeshRef={baseMeshRef} state={generate} />
         <div className={styles.layout}>
           <div className={styles.column}>
             <Panel
               eyebrow="OPERATOR · FACEAVATAR.GRAFT_HEAD"
               title="Refine head"
               description="Weld a photo's identity face onto a base mesh."
             >
               <div className={styles.section}>
                 <BaseMeshSource
                   value={baseMeshRef}
                   label={baseMeshLabel}
                   onSelect={selectBase}
                   onClear={clearBase}
                   disabled={busy}
                 />
                 <span className={styles.sectionLabel}>Identity photo</span>
                 <ImageUploader />
                 <span className={styles.sectionLabel}>Graft controls</span>
                 <GraftControls handle={graftForm} disabled={busy} />
               </div>
               <div className={styles.submitRow}>
                 <Button onClick={() => void submit()} disabled={blocked} loading={submitting}>
                   Refine head
                 </Button>
               </div>
             </Panel>
           </div>
           <div className={styles.column}>
             <Panel elevation="raised" title="Progress" description="Live state mirrors the worker.">
               <GenerateProgress
                 state={generate}
                 onCancel={() => void resetGenerate()}
                 onReset={resetGenerate}
               />
             </Panel>
           </div>
         </div>
       </div>
     );
   }
   ```
   > NOTE: `GenerateProgress`'s `onCancel` here calls `resetGenerate` (the graft path reuses the generate cancel/stop flow; the store's `cancelJob` is also available if a true cancel is wanted — keep `resetGenerate` for the scaffold, since cancel hits the shared `/generate/jobs/{id}/cancel` and is exercised by the generate view).

10. [ ] **`head_refine.css.ts`** (NEW) — reuse `generate.css.ts` layout patterns: `view` (column flex, gap xl), `layout` (2-col grid collapsing under 1040px), `column`, `section` (column flex gap lg), `sectionLabel` (mono eyebrow — copy from `generate_form.css.ts`'s `sectionLabel`), `submitRow` (flex-end). Use only `vars`.

11. [ ] **`global.d.ts`** — no change needed (the `model-viewer` JSX intrinsic + `*.css` module decl already cover the new view; both ModelViewers reuse the same component).

12. [ ] Gate:
    ```bash
    cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
    node node_modules/typescript/bin/tsc --noEmit
    node node_modules/.bin/biome lint src
    node node_modules/vitest/vitest.mjs run
    ```
    Expected: all PASS (no new tests yet — those are P3.6).

13. [ ] **Commit:** `feat(faceavatar): head-refine view (base GLB + photo + graft knobs → before/after)`

---

### Task P3.6 — register/entry: custom element + view routing (recipe → default view, in-app switch)

The entry registers `faceavatar-app` and routes between `generate` and `head-refine`. The deploy-time recipe picks the default view: the host passes the chosen recipe via the `route` attribute (the host already drives `route`/`deployment-id` — see `main.tsx`). We add a `recipe` attribute the host can set (`faceavatar_generate` | `faceavatar_head_refine`) which maps to the default view; an in-app switch (a segmented control in the workspace header) lets the user move between views regardless.

**Files:**
- `extensions/builtin/faceavatar/web/src/routes.ts` (add the `head-refine` route + recipe→view default)
- `extensions/builtin/faceavatar/web/src/main.tsx` (observe a `recipe` attribute; resolve the default entry)
- `extensions/builtin/faceavatar/web/src/views/workspace/workspace.layout.tsx` (header copy + the in-app view switcher)
- `extensions/builtin/faceavatar/web/src/views/workspace/components/view_switcher.tsx` + `.css.ts` (NEW)
- `extensions/builtin/faceavatar/web/dev/main.tsx` + `dev/dev_controls.ts` (preview both recipes)
- delete the trellis2 `dag` view if unused, OR keep it (see step 6)

1. [ ] **`src/routes.ts`** — add the `head-refine` child route and a recipe→default-view redirect. Full content:
   ```ts
   import { type LoaderFunctionArgs, redirect, type RouteObject } from "react-router";
   import { GenerateView } from "./views/generate/generate.view";
   import { HeadRefineView } from "./views/head-refine/head_refine.view";
   import { WorkspaceLayout } from "./views/workspace/workspace.layout";

   /** Map a deploy-time recipe id to its default in-app view path segment. */
   export function defaultViewForRecipe(recipe: string | null): "generate" | "head-refine" {
     return recipe === "faceavatar_head_refine" ? "head-refine" : "generate";
   }

   export function buildRoutes(): RouteObject[] {
     return [
       {
         path: "/",
         loader: () => redirect("/default/generate"),
       },
       {
         path: "/:deploymentId",
         Component: WorkspaceLayout,
         children: [
           {
             index: true,
             loader: ({ params }: LoaderFunctionArgs) =>
               redirect(`/${requireParam(params, "deploymentId")}/generate`),
           },
           { path: "generate", Component: GenerateView },
           { path: "head-refine", Component: HeadRefineView },
         ],
       },
     ];
   }

   function requireParam(params: Record<string, string | undefined>, key: string): string {
     const value = params[key];
     if (!value) {
       throw new Response(`Missing path parameter: ${key}`, { status: 400 });
     }
     return value;
   }
   ```

2. [ ] **`src/main.tsx`** — the rename already set `TAG = "faceavatar-app"`, `FaceAvatarAppElement`, `faceavatar-stylesheet`, `faceavatar.css`. Now make the entry recipe-aware:
   - Add `"recipe"` to `static get observedAttributes()` (alongside `"route"`, `"deployment-id"`).
   - Import `defaultViewForRecipe` from `./routes`.
   - In `resolveInitialEntry()`, when no explicit `route` is set, use the recipe to pick the default segment:
     ```ts
     private resolveInitialEntry(): string {
       const explicit = this.getAttribute("route");
       if (explicit && explicit.length > 0) return explicit;
       const deployment = this.getAttribute("deployment-id");
       const view = defaultViewForRecipe(this.getAttribute("recipe"));
       if (deployment && deployment.length > 0) return `/${deployment}/${view}`;
       return "/";
     }
     ```
   - The existing `attributeChangedCallback` → `paint()` already repaints when `recipe` changes (and `paint()` early-returns if the resolved entry is unchanged, so a no-op recipe set is cheap).

3. [ ] **`src/views/workspace/components/view_switcher.tsx`** (NEW) — a segmented control in the header that navigates between the two views within the current deployment. Full content:
   ```tsx
   import type { ReactElement } from "react";
   import { useNavigate, useParams } from "react-router";
   import * as styles from "./view_switcher.css";

   const VIEWS = [
     { segment: "generate", label: "Generate" },
     { segment: "head-refine", label: "Head refine" },
   ] as const;

   type ViewSegment = (typeof VIEWS)[number]["segment"];

   interface ViewSwitcherProps {
     active: ViewSegment;
   }

   /** In-app switch between the standalone generate and head-refine surfaces.
    * Navigates within the current deployment; the deploy-time recipe only sets
    * the initial view, the user can move freely after. */
   export function ViewSwitcher({ active }: ViewSwitcherProps): ReactElement {
     const navigate = useNavigate();
     const params = useParams();
     const deployment = params.deploymentId ?? "default";
     return (
       <div className={styles.segment} role="tablist" aria-label="View">
         {VIEWS.map((view) => {
           const isActive = view.segment === active;
           return (
             <button
               key={view.segment}
               type="button"
               role="tab"
               aria-selected={isActive}
               className={isActive ? styles.tabActive : styles.tab}
               onClick={() => navigate(`/${deployment}/${view.segment}`)}
             >
               {view.label}
             </button>
           );
         })}
       </div>
     );
   }
   ```

4. [ ] **`view_switcher.css.ts`** (NEW) — mirror the segmented control in `model_viewer.css.ts` (`segment`/`segmentButton`/`segmentButtonActive`). Author `segment`, `tab`, `tabActive` using `vars`. Read `model_viewer.css.ts` and copy the segment treatment.

5. [ ] **`src/views/workspace/workspace.layout.tsx`** — faceavatar header copy + the switcher. The layout needs to know the active segment; derive it from the location. Full content:
   ```tsx
   import type { ReactElement } from "react";
   import { Outlet, useLocation } from "react-router";
   import { Toaster } from "sonner";
   import { GenerateRequestProvider } from "../../store/generate_request_store";
   import { ViewSwitcher } from "./components/view_switcher";
   import * as styles from "./workspace.css";

   export function WorkspaceLayout(): ReactElement {
     const location = useLocation();
     const active = location.pathname.endsWith("/head-refine") ? "head-refine" : "generate";
     return (
       <GenerateRequestProvider>
         <div className={styles.shell}>
           <div className={styles.glow} aria-hidden="true" />
           <header className={styles.header}>
             <div className={styles.titleBlock}>
               <span className={styles.eyebrow}>GENERATIVE SURFACE · PHOTO TO 3D HEAD</span>
               <h1 className={styles.title}>Face Avatar</h1>
               <p className={styles.subtitle}>
                 Turn one photo of a person into an identity-preserving 3D head, or graft that
                 identity face onto an existing base mesh. Non-commercial models (FLAME / Arc2Avatar).
               </p>
             </div>
             <ViewSwitcher active={active} />
           </header>
           <main className={styles.main}>
             <Outlet />
           </main>
         </div>
         <Toaster position="bottom-right" theme="dark" richColors />
       </GenerateRequestProvider>
     );
   }
   ```

6. [ ] **DAG view + `dag` route**: trellis2 ships a `views/dag/` + a `dag` route. faceavatar's spec lists `views/workspace (history), dag` in §2. **Keep** the copied `views/dag/` and add a `dag` route back if the host expects it; otherwise the simplest boundary-clean scaffold drops it. Decision: **drop the `dag` route from `routes.ts`** (it is not in the two recipe-driven views) and delete `src/views/dag/` + its `build_graph.ts`/`dag_node.*` to avoid dead code. If `build_graph.ts` imports the renamed `WORKFLOW_STAGES`, deleting the dir removes a maintenance burden. (If a reviewer wants the DAG, it can be re-added later — it is not on the P3 critical path.)
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   rm -rf src/views/dag
   ```
   Confirm nothing else imports `views/dag` (Grep pattern `views/dag` over `src`).

7. [ ] **`dev/main.tsx`** — preview both recipes. Set the element's `recipe` attribute and default route. Update so the dev shell mounts the generate recipe by default and exposes a way to flip:
   ```tsx
   import { mountDevControls } from "./dev_controls";
   import { installMockBackend } from "./mock_backend";
   import "./harness.css";

   installMockBackend();

   await import("../src/main.tsx");

   const app = document.createElement("faceavatar-app");
   app.setAttribute("deployment-id", "preview");
   app.setAttribute("recipe", "faceavatar_generate");
   (app as unknown as { hostContext: unknown }).hostContext = {
     apiBase: "/api/v1/extensions/nexus.3d.faceavatar",
     themeTokens: {},
   };

   document.getElementById("root")?.appendChild(app);

   mountDevControls(app);
   ```
   And `dev/dev_controls.ts` — add buttons to flip the `recipe` attribute (so offline preview can show both default views) alongside the existing trigger-generate button. The function now takes the `app` element:
   ```ts
   const TRIGGER_GENERATE = "faceavatar:trigger-generate";

   export function mountDevControls(app: HTMLElement): void {
     const bar = document.createElement("div");
     bar.className = "dev-controls";

     const label = document.createElement("span");
     label.className = "dev-controls__label";
     label.textContent = "offline preview";

     const trigger = document.createElement("button");
     trigger.type = "button";
     trigger.className = "dev-controls__btn";
     trigger.textContent = "Trigger mock generate";
     trigger.addEventListener("click", () => {
       window.dispatchEvent(new CustomEvent(TRIGGER_GENERATE));
     });

     const genRecipe = document.createElement("button");
     genRecipe.type = "button";
     genRecipe.className = "dev-controls__btn";
     genRecipe.textContent = "Recipe: generate";
     genRecipe.addEventListener("click", () => {
       app.setAttribute("route", "/preview/generate");
     });

     const graftRecipe = document.createElement("button");
     graftRecipe.type = "button";
     graftRecipe.className = "dev-controls__btn";
     graftRecipe.textContent = "Recipe: head-refine";
     graftRecipe.addEventListener("click", () => {
       app.setAttribute("route", "/preview/head-refine");
     });

     bar.append(label, trigger, genRecipe, graftRecipe);
     document.body.appendChild(bar);
   }
   ```

8. [ ] Gate:
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   node node_modules/typescript/bin/tsc --noEmit
   node node_modules/.bin/biome lint src
   node node_modules/vitest/vitest.mjs run
   ```
   Expected: all PASS.

9. [ ] **Commit:** `feat(faceavatar): register faceavatar-app + view routing (recipe default + in-app switch)`

---

### Task P3.7 — Tests: graft service, graft-param assembly, view switching

Full vitest coverage for the new surfaces. Tests mirror the existing `generate_form.test.tsx`/`media_url.test.ts` style (AAA, hoisted mocks). Verify commands per repo CLAUDE.md.

**Files (all NEW):**
- `extensions/builtin/faceavatar/web/tests/unit/graft_client.test.ts`
- `extensions/builtin/faceavatar/web/tests/unit/graft_params.test.ts`
- `extensions/builtin/faceavatar/web/tests/unit/head_refine_view.test.tsx`
- `extensions/builtin/faceavatar/web/tests/unit/routes.test.ts`

1. [ ] **`tests/unit/graft_client.test.ts`** — asserts the graft POST hits `/graft/start` under the faceavatar mount with the base_mesh + image + params body. Full content:
   ```ts
   import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
   import { startGraft } from "../../src/services/graft_client";
   import { DEFAULT_GRAFT_PARAMS } from "../../src/domain/defaults";

   const PREFIX = "/api/v1/extensions/nexus.3d.faceavatar";

   describe("startGraft", () => {
     beforeEach(() => {
       vi.restoreAllMocks();
     });
     afterEach(() => {
       vi.restoreAllMocks();
     });

     test("POSTs base_mesh + image + params to /graft/start under the faceavatar mount", async () => {
       // Arrange
       const fetchMock = vi.fn(async () =>
         new Response(JSON.stringify({ jobId: "graft-1" }), {
           status: 200,
           headers: { "content-type": "application/json" },
         }),
       );
       vi.stubGlobal("fetch", fetchMock);

       // Act
       const res = await startGraft({
         base_mesh: "mesh-ref-7",
         image: "photo-ref-3",
         params: { ...DEFAULT_GRAFT_PARAMS, seam: "hairline", blend_ring: 0.5 },
       });

       // Assert
       expect(res.jobId).toBe("graft-1");
       const [url, init] = fetchMock.mock.calls[0] ?? [];
       expect(url).toBe(`${PREFIX}/graft/start`);
       expect(init?.method).toBe("POST");
       const body = JSON.parse(String(init?.body));
       expect(body.base_mesh).toBe("mesh-ref-7");
       expect(body.image).toBe("photo-ref-3");
       expect(body.params.seam).toBe("hairline");
       expect(body.params.blend_ring).toBe(0.5);
       expect(body.params.keep_hair).toBe(true);
     });

     test("throws ExtensionApiError on a non-ok response", async () => {
       vi.stubGlobal(
         "fetch",
         vi.fn(async () =>
           new Response(JSON.stringify({ category: "invalid", message: "bad mesh" }), {
             status: 422,
             headers: { "content-type": "application/json" },
           }),
         ),
       );
       await expect(
         startGraft({ base_mesh: "m", image: "i", params: { ...DEFAULT_GRAFT_PARAMS } }),
       ).rejects.toMatchObject({ status: 422, message: "bad mesh" });
     });
   });
   ```

2. [ ] **`tests/unit/graft_params.test.ts`** — asserts `assembleGraftParams` maps form state → wire params, carries defaults, and clamps `blend_ring`. Full content:
   ```ts
   import { describe, expect, test } from "vitest";
   import { DEFAULT_GRAFT_PARAMS } from "../../src/domain/defaults";
   import {
     assembleGraftParams,
     INITIAL_GRAFT_FORM,
   } from "../../src/views/head-refine/use_graft_form";

   describe("assembleGraftParams", () => {
     test("maps the initial form to the operator defaults", () => {
       // Arrange / Act
       const params = assembleGraftParams(INITIAL_GRAFT_FORM);
       // Assert
       expect(params.seam).toBe(DEFAULT_GRAFT_PARAMS.seam);
       expect(params.keep_hair).toBe(DEFAULT_GRAFT_PARAMS.keep_hair);
       expect(params.align).toBe(DEFAULT_GRAFT_PARAMS.align);
       expect(params.texture_blend).toBe(DEFAULT_GRAFT_PARAMS.texture_blend);
       expect(params.blend_ring).toBe(DEFAULT_GRAFT_PARAMS.blend_ring);
       expect(params.arc_iters).toBe(DEFAULT_GRAFT_PARAMS.arc_iters);
       expect(params.residency).toBe(DEFAULT_GRAFT_PARAMS.residency);
     });

     test("carries user edits into the wire shape", () => {
       const params = assembleGraftParams({
         seam: "hairline",
         keepHair: false,
         blendRing: 0.7,
         align: "manual",
         textureBlend: false,
       });
       expect(params.seam).toBe("hairline");
       expect(params.keep_hair).toBe(false);
       expect(params.blend_ring).toBe(0.7);
       expect(params.align).toBe("manual");
       expect(params.texture_blend).toBe(false);
     });

     test("clamps blend_ring into 0..1", () => {
       expect(assembleGraftParams({ ...INITIAL_GRAFT_FORM, blendRing: 1.8 }).blend_ring).toBe(1);
       expect(assembleGraftParams({ ...INITIAL_GRAFT_FORM, blendRing: -0.4 }).blend_ring).toBe(0);
       expect(assembleGraftParams({ ...INITIAL_GRAFT_FORM, blendRing: Number.NaN }).blend_ring).toBe(0);
     });
   });
   ```

3. [ ] **`tests/unit/head_refine_view.test.tsx`** — renders the head-refine view inside a memory router + the request provider, mocks the graft client + history client, and asserts: (a) submit is blocked until both a base mesh and a photo are present, (b) clicking Refine head calls `startGraft` with the assembled params, (c) the base-mesh dropdown lists succeeded generate jobs. Full content:
   ```tsx
   import { fireEvent, render, screen, waitFor } from "@testing-library/react";
   import { createMemoryRouter, RouterProvider } from "react-router";
   import { type ReactElement, useEffect } from "react";
   import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
   import type { GenerationJob } from "../../src/services/types";

   interface GraftBody {
     base_mesh: string;
     image: string;
     params: Record<string, unknown>;
   }

   const { startGraft } = vi.hoisted(() => ({
     startGraft: vi.fn(async (_b: GraftBody) => ({ jobId: "graft-test" })),
   }));
   vi.mock("../../src/services/graft_client", () => ({ startGraft }));
   vi.mock("../../src/services/generate_client", () => ({
     startGenerate: vi.fn(async () => ({ jobId: "g" })),
     cancelGenerate: vi.fn(async () => ({ status: "cancelled" as const })),
     subscribeGenerateStream: vi.fn(() => () => undefined),
   }));

   const sampleMesh: GenerationJob = {
     id: "head-0001",
     kind: "generate",
     inputImageRef: "photo-a",
     baseMeshRef: null,
     params: { seed: 0 },
     status: "succeeded",
     glbRef: "glb-head-0001",
     metadata: { mesh: { vertices: 10_000, faces: 20_000 } },
     errorCode: null,
     errorMessage: null,
     createdAt: new Date().toISOString(),
     updatedAt: new Date().toISOString(),
   };
   vi.mock("../../src/services/history_client", () => ({
     listGenerationJobs: vi.fn(async () => ({ jobs: [sampleMesh] })),
     getGenerationJob: vi.fn(async () => {
       throw new Error("no job");
     }),
     deleteGenerationJob: vi.fn(async () => undefined),
   }));
   vi.mock("../../src/services/upload_client", () => ({
     uploadImage: vi.fn(async () => ({ ref: "photo-up" })),
   }));

   import {
     GenerateRequestProvider,
     useGenerateRequest,
   } from "../../src/store/generate_request_store";
   import { HeadRefineView } from "../../src/views/head-refine/head_refine.view";

   function SeedPhoto(): null {
     const { setImage } = useGenerateRequest();
     useEffect(() => setImage("photo-up", "face.png"), [setImage]);
     return null;
   }

   function renderView(withPhoto: boolean): void {
     const router = createMemoryRouter(
       [
         {
           path: "/:deploymentId/head-refine",
           element: (
             <GenerateRequestProvider>
               {withPhoto ? <SeedPhoto /> : null}
               <HeadRefineView />
             </GenerateRequestProvider>
           ) as ReactElement,
         },
       ],
       { initialEntries: ["/preview/head-refine"] },
     );
     render(<RouterProvider router={router} />);
   }

   describe("HeadRefineView", () => {
     beforeEach(() => {
       startGraft.mockClear();
       sessionStorage.clear();
     });
     afterEach(() => sessionStorage.clear());

     test("lists a recent succeeded head in the base-mesh dropdown", async () => {
       renderView(false);
       await waitFor(() =>
         expect(screen.getByRole("option", { name: /head-0001/ })).toBeTruthy(),
       );
     });

     test("blocks Refine head until base mesh + photo are set", () => {
       renderView(false);
       const btn = screen.getByRole("button", { name: "Refine head" }) as HTMLButtonElement;
       expect(btn.disabled).toBe(true);
     });

     test("submits the graft with assembled params once base + photo are present", async () => {
       renderView(true);
       // pick the base mesh
       const select = screen.getByLabelText("Base mesh") as HTMLSelectElement;
       await waitFor(() => expect(select.querySelectorAll("option").length).toBeGreaterThan(2));
       fireEvent.change(select, { target: { value: "glb-head-0001" } });
       // flip a knob
       const seam = screen.getByLabelText("Seam") as HTMLSelectElement;
       fireEvent.change(seam, { target: { value: "hairline" } });

       const btn = screen.getByRole("button", { name: "Refine head" });
       await waitFor(() => expect((btn as HTMLButtonElement).disabled).toBe(false));
       fireEvent.click(btn);

       await waitFor(() => expect(startGraft).toHaveBeenCalledTimes(1));
       const [body] = startGraft.mock.calls[0] ?? [];
       expect(body?.base_mesh).toBe("glb-head-0001");
       expect(body?.image).toBe("photo-up");
       expect(body?.params.seam).toBe("hairline");
       expect(body?.params.keep_hair).toBe(true);
     });
   });
   ```

4. [ ] **`tests/unit/routes.test.ts`** — asserts the recipe→default-view mapping (the view-switch default). Full content:
   ```ts
   import { describe, expect, test } from "vitest";
   import { defaultViewForRecipe } from "../../src/routes";

   describe("defaultViewForRecipe", () => {
     test("head-refine recipe defaults to the head-refine view", () => {
       expect(defaultViewForRecipe("faceavatar_head_refine")).toBe("head-refine");
     });
     test("generate recipe defaults to the generate view", () => {
       expect(defaultViewForRecipe("faceavatar_generate")).toBe("generate");
     });
     test("unknown / null recipe falls back to generate", () => {
       expect(defaultViewForRecipe(null)).toBe("generate");
       expect(defaultViewForRecipe("something-else")).toBe("generate");
     });
   });
   ```

5. [ ] Final gate:
   ```bash
   cd /d/Workspace/repos/nexus-dnn/extensions/builtin/faceavatar/web
   node node_modules/typescript/bin/tsc --noEmit
   node node_modules/.bin/biome lint src
   node node_modules/vitest/vitest.mjs run
   ```
   Expected: tsc clean, biome clean, ALL vitest PASS (generate_form, media_url, model_viewer, presets, history_list from the copy + the 4 new suites). CRLF noise is not a gate — `biome lint` (not `check`) is the only style gate.

6. [ ] Boundary sanity (faceavatar web never references trellis): Grep pattern `trellis` over `src` + `tests` + `dev` — expect **zero** hits (the SSE namespace, action ids, tags, prefixes are all `faceavatar*` after P3.1/P3.3).

7. [ ] **Commit:** `test(faceavatar): web unit tests for graft service, param assembly, head-refine view, routing`

---

### Phase P3 done-criteria

- `extensions/builtin/faceavatar/web/` builds: `tsc --noEmit` clean, `biome lint src` clean, all vitest green.
- The app registers `faceavatar-app`, serves `generate` + `head-refine` views, defaults to the deploy-time recipe's view, and allows in-app switching.
- The generate view runs photo → head GLB end-to-end against the fake backend (mock + real rust router). The head-refine view runs base-mesh + photo + graft knobs → before/after + GLB end-to-end against the fake backend.
- Service layer targets `/api/v1/extensions/nexus.3d.faceavatar/...` with `/generate/start` + `/graft/start` (shared `/generate/jobs/{id}/events` SSE).
- Zero `trellis` references anywhere under `web/`.
- `dist/` is NOT rebuilt here (install phase: `just ext-build faceavatar`).


---

## Phase P4 — Manifest, catalog, storage registration, and nexus-builtins wiring

> **Scope of this section.** This is the *catalog + host-wiring* slice of the FaceAvatar plan:
> the extension `manifest.yaml`, the two operators, the two recipes + two workflows, the UI layout,
> the README (with the NON-COMMERCIAL license banner), the `.gitignore`, and the **single sanctioned
> host edit** in `crates/nexus-builtins` (Cargo path-dep + `FaceAvatarRouterProvider` in the providers
> vec + a third `ModelArtifactLocator` impl on `ModelStoreLocatorAdapter`).
>
> **Out of this section** (owned by the rust + worker + web sections): the `rust/` crate
> (`faceavatar-extension`) and its `host_contract` module, `storage/migrations/001_jobs.sql` SQL body,
> the `worker/` Python tree (`pyproject.toml` / `uv.lock`), the `backends/{gb10,fake}/versions.yaml`,
> and `web/`. This section *references* those paths (the manifest points at them) but does not author
> their internals.
>
> **Hard dependency / sequencing.** The two host-wiring tasks (P4-T7, P4-T8) **must run after the rust
> section has landed** `extensions/builtin/faceavatar/rust/` with a compiling `faceavatar-extension`
> crate that exposes `FaceAvatarRouterProvider`, `FaceAvatarProviderResources`, `EXTENSION_ID`, and
> `host_contract::ModelArtifactLocator` — otherwise `cargo build -p nexus-builtins` cannot link. The
> manifest/catalog tasks (P4-T1 … P4-T6) are independent of rust and can be authored in parallel.
>
> **Naming contract (frozen — must match every other section):**
> - id `nexus.3d.faceavatar` · name `FaceAvatar — Identity Head` · publisher `nexus` · version `0.1.0`
> - crate `faceavatar-extension` at `../../extensions/builtin/faceavatar/rust`
> - provider types `faceavatar_extension::{FaceAvatarRouterProvider, FaceAvatarProviderResources, EXTENSION_ID}`
> - trait `faceavatar_extension::host_contract::ModelArtifactLocator`
> - env profile var `NEXUS_3D_FACEAVATAR_RUNTIME`
> - backends `nexus.3d.faceavatar.gb10` + `nexus.3d.faceavatar.fake`
> - worker entrypoint `worker/src/faceavatar_worker/__main__.py`
> - operators `faceavatar.generate_head@1.0.0` + `faceavatar.graft_head@1.0.0`
> - recipes `faceavatar_generate` + `faceavatar_head_refine`; workflows of the same names
> - storage alias `faceavatar`, `host_derived`, migration `001` → `storage/migrations/001_jobs.sql`, table `ext_faceavatar__jobs`
> - custom element tag `faceavatar-app`, module `faceavatar.js`, entry `register`, assets root `web/dist`

---

### P4-T1 — Extension scaffold dir + `manifest.yaml`

**Files**
- `extensions/builtin/faceavatar/manifest.yaml` (new)

**Steps**

1. [ ] Create the extension root directory tree (the per-file content is added by this and later tasks):

   ```bash
   mkdir -p extensions/builtin/faceavatar/operators \
            extensions/builtin/faceavatar/recipes \
            extensions/builtin/faceavatar/workflows \
            extensions/builtin/faceavatar/ui/layouts \
            extensions/builtin/faceavatar/storage/migrations \
            extensions/builtin/faceavatar/backends/gb10 \
            extensions/builtin/faceavatar/backends/fake
   ```

2. [ ] Write `extensions/builtin/faceavatar/manifest.yaml` **verbatim**. This mirrors trellis2's structure
   1:1 (extension block, `compatibility`, `runtime`, `dependencies.steps` = python → pkgs(package_set) →
   3× model_artifact → validation, `capabilities`, `backend_runtimes` gb10 + fake, `operators`, `recipes`,
   `ui`, `storage`). The three `model_artifact` family_ids are **placeholders** — see the inline NOTE; exact
   gated-vs-mirror ids are resolved in the GPU spike (mirroring trellis2's `dinov3 → kiennt120` mirror move).

   ```yaml
   spec_version: "0.1"
   extension:
     id: "nexus.3d.faceavatar"
     version: "0.1.0"
     name: "FaceAvatar — Identity Head"
     # NON-COMMERCIAL: FLAME + Arc2Avatar weights are research/non-commercial only.
     # This blocks commercial use of generated heads. See README license banner.
     description: "Single-photo identity-preserving 3D head (Arc2Avatar: FLAME + ArcFace), plus an identity face-graft that welds the likeness face onto an existing base GLB. Outputs GLB. NON-COMMERCIAL license (FLAME/Arc2Avatar)."
     publisher: "nexus"
   compatibility:
     host_api: ">=0.1.0"
     protocol: ">=0.1.0"
   runtime:
     family: "native"
     entrypoint: "bin/nexus-3d-faceavatar-worker${exe_suffix}"
     environment:
       cuda_version: null
       env_vars: {}
   dependencies:
     steps:
       - id: python
         type: runtime
         spec:
           family: python
           # 3.12 to match the vendored cp312 aarch64 rasterizer / pytorch3d wheels
           # resolved during the GPU spike (binaries/linux-aarch64/), no source build.
           version: ">=3.12,<3.13"
           accelerator_profiles: [cpu, cuda13]
       - id: pkgs
         type: package_set
         requires: [python]
         spec:
           manager: uv
           manifest_path: "worker/pyproject.toml"
           lock_path: "worker/uv.lock"
           target: extension_local
           # Base deps alone cover the `fake` backend (torch-free). The `arc2avatar`
           # + `rasterizer` extras add the GPU stack (torch 2.12/cu132 + vendored
           # sm_121 rasterizer wheels) wired during the GPU spike.
           extras: [arc2avatar, rasterizer]
       - id: model_flame
         type: model_artifact
         requires: [python]
         spec:
           # PLACEHOLDER family_id. FLAME is gated (MPI-IS, non-commercial). The exact
           # gated-vs-mirror id is resolved in the GPU spike — mirror trellis2's
           # dinov3 -> kiennt120 non-gated-mirror approach to avoid a runtime token.
           # TODO(gpu-spike): pin real FLAME family_id (gated id or SHA-verified mirror).
           family_id: "huggingface:PLACEHOLDER/FLAME-2020"
           acceleration_match: "matches_runtime_step:python"
       - id: model_arcface
         type: model_artifact
         requires: [python]
         spec:
           # PLACEHOLDER family_id. ArcFace / insightface recognition backbone used by
           # Arc2Avatar's identity loss. insightface buffalo packs are non-gated; the
           # exact repo/files are pinned in the GPU spike.
           # TODO(gpu-spike): pin real ArcFace/insightface family_id + files.
           family_id: "huggingface:PLACEHOLDER/insightface-arcface"
           acceleration_match: "matches_runtime_step:python"
       - id: model_arc2avatar
         type: model_artifact
         requires: [python]
         spec:
           # PLACEHOLDER family_id. Arc2Avatar method checkpoints (non-commercial).
           # The exact gated-vs-mirror id is resolved in the GPU spike.
           # TODO(gpu-spike): pin real Arc2Avatar checkpoint family_id (+ files filter).
           family_id: "huggingface:PLACEHOLDER/arc2avatar-ckpts"
           acceleration_match: "matches_runtime_step:python"
       - id: validate
         type: validation
         requires:
           [
             python,
             pkgs,
             model_flame,
             model_arcface,
             model_arc2avatar,
           ]
         spec:
           kind: worker_handshake
           timeout_seconds: 120
   capabilities:
     - "filesystem.read"
     - "filesystem.write"
     - "process.spawn"
     - "gpu.compute"
     - "huggingface.search"
     - "huggingface.install"
     - "model.registry.read"
     - "storage.schema_contribute"
   backend_runtimes:
     - runtime_id: "nexus.3d.faceavatar.gb10"
       display_name: "FaceAvatar (GB10 / Blackwell sm_121, Arc2Avatar)"
       family: "python"
       transport: "stdio"
       worker_entrypoint: "worker/src/faceavatar_worker/__main__.py"
       version_manifest: "backends/gb10/versions.yaml"
       capability_tags: ["3d-generation", "image-to-3d", "mesh", "face", "identity", "blackwell"]
       supported_roles: ["mesh.generate"]
     - runtime_id: "nexus.3d.faceavatar.fake"
       display_name: "FaceAvatar Fake (CI / development)"
       family: "python"
       transport: "stdio"
       worker_entrypoint: "worker/src/faceavatar_worker/__main__.py"
       version_manifest: "backends/fake/versions.yaml"
       capability_tags: ["3d-generation", "image-to-3d", "fake"]
       supported_roles: ["mesh.generate"]
   operators:
     - file: "operators/generate_head.yaml"
     - file: "operators/graft_head.yaml"
   recipes:
     - file: "recipes/faceavatar_generate.yaml"
     - file: "recipes/faceavatar_head_refine.yaml"
   ui:
     layouts:
       - file: "ui/layouts/main.yaml"
         default: true
     assets:
       root: "web/dist"
     custom_elements:
       - tag: "faceavatar-app"
         module: "faceavatar.js"
         entry: "register"
   storage:
     spec_version: "0.1"
     engine: "sqlite"
     namespace:
       alias: "faceavatar"
       prefix_mode: "host_derived"
     migrations:
       strategy: "sql_file_list"
       files:
         - id: "001_jobs"
           path: "storage/migrations/001_jobs.sql"
     sql_profile:
       profile: "nexus_sqlite_v1"
   ```

3. [ ] **Commit:** `chore(faceavatar): scaffold extension dir + manifest (placeholder model artifacts, NC license)`

---

### P4-T2 — Operators (`generate_head.yaml` + `graft_head.yaml`)

**Files**
- `extensions/builtin/faceavatar/operators/generate_head.yaml` (new)
- `extensions/builtin/faceavatar/operators/graft_head.yaml` (new)

**Steps**

1. [ ] Write `operators/generate_head.yaml` **verbatim** (mirrors trellis2 `generate_3d.yaml` shape; inputs
   match wire-contract §3 `generate_head` params; category `mesh.image_to_3d`):

   ```yaml
   spec_version: "0.1"
   operator:
     id: faceavatar.generate_head
     version: 1.0.0
     display_name: "FaceAvatar — Generate Head"
     description: "Single photo -> identity-preserving 3D head/bust (GLB) via Arc2Avatar (FLAME + ArcFace). Recognizable frontal-to-three-quarter bust; unseen geometry is hallucinated. NON-COMMERCIAL weights."
     category: mesh.image_to_3d
   execution:
     mode: job
     cacheable: false
     resumable: true
   inputs:
     - name: image
       type: string
       required: true
     - name: seed
       type: integer
       required: false
     - name: expression
       type: string
       required: false
       default: neutral
     - name: texture
       type: boolean
       required: false
       default: true
     - name: crop
       type: string
       required: false
       default: bust
     - name: arc_iters
       type: integer
       required: false
     - name: residency
       type: string
       required: false
   outputs:
     - name: mesh_glb
       type: string
     - name: metadata_json
       type: object
   resources:
     gpu: true
     min_vram_mb: 10240
   ```

2. [ ] Write `operators/graft_head.yaml` **verbatim** (mirrors trellis2 `refine_3d.yaml` mesh+image input
   pattern; inputs match wire-contract §3 `graft_head` params + the graft knobs; category `mesh.refine`):

   ```yaml
   spec_version: "0.1"
   operator:
     id: faceavatar.graft_head
     version: 1.0.0
     display_name: "FaceAvatar — Graft Identity Head"
     description: "Welds an Arc2Avatar identity face-shell onto a base GLB (e.g. a TRELLIS head): the base mesh supplies hair/back/body, the identity face supplies the likeness. Landmark-aligned seam weld + Laplacian texture blend. base_mesh is an opaque input artifact; faceavatar never imports the generator that produced it. NON-COMMERCIAL weights."
     category: mesh.refine
   execution:
     mode: job
     cacheable: false
     resumable: true
   inputs:
     - name: base_mesh
       type: string
       required: true
     - name: image
       type: string
       required: true
     - name: seed
       type: integer
       required: false
     - name: seam
       type: string
       required: false
       default: neck
     - name: keep_hair
       type: boolean
       required: false
       default: true
     - name: blend_ring
       type: number
       required: false
     - name: align
       type: string
       required: false
       default: landmark
     - name: texture_blend
       type: boolean
       required: false
       default: true
     - name: arc_iters
       type: integer
       required: false
     - name: residency
       type: string
       required: false
   outputs:
     - name: mesh_glb
       type: string
     - name: metadata_json
       type: object
   resources:
     gpu: true
     min_vram_mb: 10240
   ```

3. [ ] **Commit:** `feat(faceavatar): generate_head + graft_head operator definitions`

---

### P4-T3 — Recipes (`faceavatar_generate` + `faceavatar_head_refine`)

**Files**
- `extensions/builtin/faceavatar/recipes/faceavatar_generate.yaml` (new)
- `extensions/builtin/faceavatar/recipes/faceavatar_head_refine.yaml` (new)

**Steps**

1. [ ] Write `recipes/faceavatar_generate.yaml` **verbatim** (mirrors `trellis2_generate.yaml`: `recipe`
   header, `workflow_template`, `fields[]` with `bind` to the workflow stage, `actions[].operator_invoke`).
   Standalone bust: photo → identity head GLB.

   ```yaml
   spec_version: "0.1"
   recipe:
     id: faceavatar_generate_recipe
     version: 1.0.0
     display_name: "FaceAvatar — Photo to Identity Head"
     summary: "Drop one photo, generate a downloadable identity head/bust GLB. NON-COMMERCIAL."
     category: mesh.image_to_3d
   workflow_template: "workflows/faceavatar_generate.yaml"
   fields:
     - id: image
       type: image
       label: Source photo
       required: true
       bind: generate.image
     - id: seed
       type: integer
       label: Seed
       required: false
       min: 0
       bind: generate.seed
     - id: expression
       type: enum
       label: Expression
       values: [neutral, source]
       default: neutral
       bind: generate.expression
     - id: crop
       type: enum
       label: Crop
       values: [bust, head]
       default: bust
       bind: generate.crop
     - id: arc_iters
       type: integer
       label: Identity-fit iterations
       min: 50
       max: 2000
       step: 50
       default: 500
       bind: generate.arc_iters
     - id: texture
       type: boolean
       label: Back-project photo as texture
       default: true
       bind: generate.texture
     - id: residency
       type: enum
       label: VRAM residency
       values: [low_vram, balanced]
       default: balanced
       bind: generate.residency
   actions:
     - id: generate
       label: Generate head
       operator_invoke:
         operator: faceavatar.generate_head
   ```

2. [ ] Write `recipes/faceavatar_head_refine.yaml` **verbatim**. Head-refine: base GLB (opaque input
   artifact, uploaded or picked from host-owned 3D-mesh artifacts) + photo → identity-grafted head GLB.
   The `base_mesh` field is `type: mesh` so the host renders the generic mesh-artifact picker/uploader;
   the recipe never names trellis.

   ```yaml
   spec_version: "0.1"
   recipe:
     id: faceavatar_head_refine_recipe
     version: 1.0.0
     display_name: "FaceAvatar — Refine Head Identity"
     summary: "Weld a real-photo identity face onto a base 3D head/GLB. Pick or upload the base mesh, add a photo, graft. NON-COMMERCIAL."
     category: mesh.refine
   workflow_template: "workflows/faceavatar_head_refine.yaml"
   fields:
     - id: base_mesh
       type: mesh
       label: Base mesh (GLB)
       required: true
       bind: graft.base_mesh
     - id: image
       type: image
       label: Identity photo
       required: true
       bind: graft.image
     - id: seam
       type: enum
       label: Seam
       values: [neck, hairline]
       default: neck
       bind: graft.seam
     - id: keep_hair
       type: boolean
       label: Keep base hair / back of head
       default: true
       bind: graft.keep_hair
     - id: blend_ring
       type: number
       label: Seam blend width
       min: 0
       max: 1
       step: 0.05
       default: 0.25
       bind: graft.blend_ring
     - id: align
       type: enum
       label: Alignment
       values: [landmark, manual]
       default: landmark
       bind: graft.align
     - id: texture_blend
       type: boolean
       label: Blend textures across seam
       default: true
       bind: graft.texture_blend
     - id: arc_iters
       type: integer
       label: Identity-fit iterations
       min: 50
       max: 2000
       step: 50
       default: 500
       bind: graft.arc_iters
     - id: residency
       type: enum
       label: VRAM residency
       values: [low_vram, balanced]
       default: balanced
       bind: graft.residency
   actions:
     - id: graft
       label: Refine head
       operator_invoke:
         operator: faceavatar.graft_head
   ```

3. [ ] **Commit:** `feat(faceavatar): two single-extension recipes (generate + head-refine)`

---

### P4-T4 — Workflows (single-node, one per recipe)

**Files**
- `extensions/builtin/faceavatar/workflows/faceavatar_generate.yaml` (new)
- `extensions/builtin/faceavatar/workflows/faceavatar_head_refine.yaml` (new)

**Steps**

1. [ ] Write `workflows/faceavatar_generate.yaml` **verbatim** (mirrors `trellis2_generate.yaml`:
   `specVersion`, `workflow` with `inputs`, `stages`, single `node`, `outputs`). One node: `generate_head`.
   The recipe `bind: generate.<field>` targets the `generate` stage; the node maps `input:image` +
   `input:params`.

   ```yaml
   specVersion: "0.1"
   workflow:
     id: "faceavatar_generate"
     version: "1.0.0"
     title: "FaceAvatar — Photo to Identity Head"

     inputs:
       - name: "image"
         type: "string"
       - name: "params"
         type: "object"

     stages:
       - id: "generate"
         label: "Generate head"

     nodes:
       - id: "generate_head"
         operator: "faceavatar.generate_head@1.0.0"
         stage: "generate"
         inputs:
           image:
             from: "input:image"
           params:
             from: "input:params"
         config: {}

     outputs:
       - name: "mesh_glb"
         from: "generate_head:mesh_glb"
       - name: "metadata_json"
         from: "generate_head:metadata_json"
   ```

2. [ ] Write `workflows/faceavatar_head_refine.yaml` **verbatim**. One node: `graft_head`. Two artifact
   inputs (`base_mesh` + `image`) plus `params`; the recipe binds `graft.<field>`.

   ```yaml
   specVersion: "0.1"
   workflow:
     id: "faceavatar_head_refine"
     version: "1.0.0"
     title: "FaceAvatar — Refine Head Identity"

     inputs:
       - name: "base_mesh"
         type: "string"
       - name: "image"
         type: "string"
       - name: "params"
         type: "object"

     stages:
       - id: "graft"
         label: "Refine head"

     nodes:
       - id: "graft_head"
         operator: "faceavatar.graft_head@1.0.0"
         stage: "graft"
         inputs:
           base_mesh:
             from: "input:base_mesh"
           image:
             from: "input:image"
           params:
             from: "input:params"
         config: {}

     outputs:
       - name: "mesh_glb"
         from: "graft_head:mesh_glb"
       - name: "metadata_json"
         from: "graft_head:metadata_json"
   ```

3. [ ] **Commit:** `feat(faceavatar): single-node workflows for generate + head-refine`

---

### P4-T5 — UI layout

**Files**
- `extensions/builtin/faceavatar/ui/layouts/main.yaml` (new)

**Steps**

1. [ ] Write `ui/layouts/main.yaml` **verbatim** (mirrors trellis2 `ui/layouts/main.yaml`: generic
   layout whose `root.type` is the custom-element tag — the host renders any extension's declared UI
   without knowing what it is):

   ```yaml
   id: "faceavatar.layout.main"
   displayName: "FaceAvatar — Identity Head"
   description: "Single photo to identity-preserving 3D head (GLB), or graft a real face onto a base mesh. Recipe view + DAG view."
   icon: "cube"

   root:
     type: faceavatar-app
   ```

2. [ ] **Commit:** `feat(faceavatar): generic UI layout mounting faceavatar-app`

---

### P4-T6 — README (NON-COMMERCIAL banner) + `.gitignore`

**Files**
- `extensions/builtin/faceavatar/README.md` (new)
- `extensions/builtin/faceavatar/.gitignore` (new)

**Steps**

1. [ ] Write `extensions/builtin/faceavatar/README.md` **verbatim**. Leads with the NON-COMMERCIAL
   license banner (FLAME / Arc2Avatar are research/non-commercial), then a scaffold-status note (GPU
   bring-up deferred — mirrors how trellis2's README documents its live stack), UI surface, layout, and
   boundary section:

   ````markdown
   # faceavatar — Identity Head (Arc2Avatar + face-graft) builtin extension

   Single photo → **identity-preserving 3D head** (Arc2Avatar: FLAME + ArcFace), plus an **identity
   face-graft** that welds the likeness face onto an existing base **GLB** so the base mesh supplies
   hair / back / body while the face supplies the likeness. Outputs a downloadable **GLB**.

   > Operators: `faceavatar.generate_head`, `faceavatar.graft_head` · Extension id: `nexus.3d.faceavatar`

   ## ⚠️ License — NON-COMMERCIAL

   This extension depends on **FLAME** (MPI-IS) and **Arc2Avatar** model assets, which are released
   **for non-commercial / research use only**. Generated heads inherit that restriction — **do not use
   them in a commercial product**. Review and accept the upstream FLAME and Arc2Avatar licenses before
   downloading any weights. The extension ships no weights; the `model_artifact` steps fetch them at
   install time (gated, or a SHA-verified non-gated mirror).

   ## Status: scaffold (GPU bring-up deferred)

   This pass is a **boundary-clean, torch-free scaffold with a deterministic `fake` backend** — the same
   way trellis2 shipped its scaffold before its live GB10 bring-up. The `fake` backend returns a
   deterministic placeholder GLB + metadata so the rust shim, web UI, params validation, and storage are
   fully testable offline. Real Arc2Avatar generation + the seam-weld / texture-blend graft are
   `TODO(gpu-spike)` (Arc2Avatar CUDA bring-up on GB10 sm_121: pytorch3d / gaussian-splat rasterizer /
   FLAME / insightface from source, vendored sm_121 wheels under `binaries/linux-aarch64/`, uv
   `override-dependencies` + `environments` pin — reuse the trellis2 GB10 playbook).

   ## What it does

   - **Standalone** (`faceavatar_generate` recipe → `generate_head`) — one photo → identity bust GLB.
     Recognizable **frontal-to-three-quarter** bust; unseen geometry (sides, back, hair, ears) is
     hallucinated. No external generator involved.
   - **Head refinement** (`faceavatar_head_refine` recipe → `graft_head`) — pick a base mesh from the
     host's generic 3D-mesh artifact picker **or upload a GLB**, add a photo, set graft knobs (seam,
     keep-hair, blend-ring, align, texture-blend) → identity-grafted head GLB with a before/after
     preview. The base mesh is an **opaque input artifact**: faceavatar never names, imports, or calls
     whatever produced it (e.g. a TRELLIS head — the coupling is purely a host-owned artifact id).

   ## UI surface (Spectral Graphite)

   The web bundle mounts as the `faceavatar-app` custom element under the host's generic
   `/extensions/:layoutId` route — a persistent **3D preview stage** (`<model-viewer>`, orbit /
   auto-rotate / tone-mapping) paired with the recipe form and run history. The head-refine surface adds
   a **before/after** view (generic base face vs welded identity) and an `align=manual` fallback +
   blend-ring slider, because the graft can fail visibly.

   Build / verify the web bundle:

   ```bash
   just ext-build faceavatar                          # refresh committed web/dist from source
   just web-verify extensions/builtin/faceavatar/web  # tsc + biome lint (+ vitest)
   ```

   ## Layout (mirrors trellis2)

   - `manifest.yaml` — identity, deps, model_artifacts (FLAME / ArcFace / Arc2Avatar — placeholder ids,
     pinned in the GPU spike), backends (`gb10` + `fake`), storage. NON-COMMERCIAL note.
   - `storage/migrations/001_jobs.sql` — `ext_faceavatar__jobs`.
   - `rust/` — `faceavatar-extension` crate (router, dispatcher, lease, storage repo, `/media` route).
   - `worker/` — `faceavatar_worker` (stdio RPC + Arc2Avatar pipeline + graft + `fake` backend).
   - `web/` — extension bundle (Generate + Head-refine surfaces, `<model-viewer>` preview, history).
   - `operators/{generate_head,graft_head}.yaml`, `recipes/`, `workflows/`, `backends/{gb10,fake}/versions.yaml`.

   ## Boundary

   Extension-owned. **No trellis import in faceavatar; no faceavatar logic in trellis.** No extension-id
   literals in host paths; the viewer lives here, not the host shell; `crates/nexus-builtins` is the only
   host crate that may depend on `rust/`. The "combination with TRELLIS" is achieved purely because the
   user feeds head-refine a GLB they happened to generate elsewhere.
   See [`.claude/rules/host-extension-boundary.md`](../../../.claude/rules/host-extension-boundary.md).
   ````

2. [ ] Write `extensions/builtin/faceavatar/.gitignore` **verbatim** (mirrors trellis2's, plus the
   vendored-arc2avatar placeholder and uv artifacts noted in the design spec §2/§8):

   ```gitignore
   # Build/test caches — never commit
   **/__pycache__/
   **/.pytest_cache/
   **/.ruff_cache/
   **/.venv/

   # web deps (committed web/dist is the local-dev + fallback copy, kept)
   web/node_modules/

   # uv build artifacts
   worker/.uv/
   worker/uv-cache/

   # vendored method code — added during the GPU spike, not committed in the scaffold
   worker/src/arc2avatar/
   ```

   > NOTE: the `worker/uv.lock` is NOT ignored (it is committed, like trellis2). Only transient uv
   > caches/build dirs are ignored. The `worker/src/arc2avatar/` ignore is the "vendored arc2avatar
   > placeholder" from the design spec — the GPU spike will replace this ignore with a vendored tree.

3. [ ] **Commit:** `docs(faceavatar): README (NON-COMMERCIAL banner) + .gitignore`

---

### P4-T7 — `nexus-builtins` Cargo path dependency

> **Sequencing gate:** do this **only after** the rust section has landed a compiling
> `faceavatar-extension` crate at `extensions/builtin/faceavatar/rust/`. Until then this dep won't resolve.

**Files**
- `crates/nexus-builtins/Cargo.toml`

**Steps**

1. [ ] Add the `faceavatar-extension` path dependency after the `trellis2-extension` line. The current tail
   of `[dependencies]` is:

   ```toml
   svi2-pro-extension = { path = "../../extensions/builtin/svi2-pro/rust" }
   trellis2-extension = { path = "../../extensions/builtin/trellis2/rust" }
   ```

   Change it to (append one line):

   ```toml
   svi2-pro-extension = { path = "../../extensions/builtin/svi2-pro/rust" }
   trellis2-extension = { path = "../../extensions/builtin/trellis2/rust" }
   faceavatar-extension = { path = "../../extensions/builtin/faceavatar/rust" }
   ```

   Exact edit (Edit tool — `old_string` → `new_string`):

   ```
   old_string:
   trellis2-extension = { path = "../../extensions/builtin/trellis2/rust" }

   new_string:
   trellis2-extension = { path = "../../extensions/builtin/trellis2/rust" }
   faceavatar-extension = { path = "../../extensions/builtin/faceavatar/rust" }
   ```

2. [ ] **Commit:** `chore(nexus-builtins): add faceavatar-extension path dependency` (commit with P4-T8 if
   landing the wiring atomically — they must compile together).

---

### P4-T8 — `nexus-builtins` provider wiring + `ModelArtifactLocator` impl

> **Sequencing gate:** same as P4-T7 — requires the compiling `faceavatar-extension` crate. This is the
> **only** host-source edit in the entire feature. After it lands, the boundary grep for `faceavatar` in
> host paths (excluding `nexus-builtins`) must be **zero**.

**Files**
- `crates/nexus-builtins/src/lib.rs`

**Steps**

1. [ ] **Add `FaceAvatarRouterProvider` to the `providers` vec.** Insert it immediately after the
   `Trellis2RouterProvider` block (the last entry in the vec), copying the Trellis2 block **exactly** —
   `with_directories` (from the registry-resolved extension dir + host data dir), `with_profile` from
   `NEXUS_3D_FACEAVATAR_RUNTIME`, `with_model_locator` (the shared `ModelStoreLocatorAdapter`),
   `with_event_bus`. The Trellis2 block currently ends at the line `})),` (line 124). Insert after it,
   before the closing `];` of the vec.

   Exact edit (Edit tool):

   ```
   old_string:
           res = res.with_model_locator(Arc::new(ModelStoreLocatorAdapter {
               inner: ctx.model_store_client.clone(),
           }));
           res = res.with_event_bus(ctx.event_bus.clone());
           res
       })),
   ];

   new_string:
           res = res.with_model_locator(Arc::new(ModelStoreLocatorAdapter {
               inner: ctx.model_store_client.clone(),
           }));
           res = res.with_event_bus(ctx.event_bus.clone());
           res
       })),
       Arc::new(faceavatar_extension::FaceAvatarRouterProvider::new({
           let mut res = faceavatar_extension::FaceAvatarProviderResources::new(ctx.pool.clone());
           let id = faceavatar_extension::EXTENSION_ID;
           if let Some(ext) = ctx.extension_registry.get_extension(id) {
               res = res.with_directories(ext.directory.clone(), ctx.host_data_dir.clone());
           }
           if let Ok(profile) = std::env::var("NEXUS_3D_FACEAVATAR_RUNTIME") {
               res = res.with_profile(profile);
           }
           res = res.with_model_locator(Arc::new(ModelStoreLocatorAdapter {
               inner: ctx.model_store_client.clone(),
           }));
           res = res.with_event_bus(ctx.event_bus.clone());
           res
       })),
   ];
   ```

   > Why this is unambiguous: the literal `res = res.with_event_bus(ctx.event_bus.clone());\n        res\n    })),\n];`
   > appears **once** in the file — at the end of the providers vec (the Trellis2 block is the final entry).
   > The svi2 block uses the same `with_event_bus` tail but is **not** immediately followed by `];`, so the
   > `];` anchor pins this to the Trellis2 block. (If a later edit reorders the vec, re-anchor on the
   > Trellis2 `with_profile("NEXUS_3D_TRELLIS2_RUNTIME")` block instead.)

2. [ ] **Add the third `ModelArtifactLocator` impl block.** Append a `faceavatar_extension::host_contract::ModelArtifactLocator`
   impl on `ModelStoreLocatorAdapter` after the existing `trellis2_extension` impl (the trellis2 impl is the
   last block in the file, ending at the closing `}` on line 259). Copy the **trellis2 snapshot-root**
   resolution verbatim (FaceAvatar's worker, like trellis2/svi2, addresses artifacts by relative path under
   one merged models directory, so it needs the `model-store-downloads` snapshot ROOT, not the parent-of-file).

   Exact edit (Edit tool) — append at end of file:

   ```
   old_string:
   #[async_trait::async_trait]
   impl trellis2_extension::host_contract::ModelArtifactLocator for ModelStoreLocatorAdapter {
       /// Resolves a family to its snapshot ROOT (the direct child of the
       /// `model-store-downloads` marker dir) because trellis2's worker addresses
       /// artifacts by relative path under one merged models directory.
       async fn locate_family(&self, family_id: &str) -> Option<std::path::PathBuf> {
           let raw = self
               .inner
               .is_family_installed(family_id, None)
               .await
               .ok()
               .flatten()?;
           let mut cursor = raw.as_path();
           while let (Some(parent), candidate) = (cursor.parent(), cursor) {
               if parent
                   .file_name()
                   .is_some_and(|n| n == "model-store-downloads")
               {
                   return Some(candidate.to_path_buf());
               }
               cursor = parent;
           }
           if raw.is_file() {
               raw.parent().map(std::path::Path::to_path_buf)
           } else {
               Some(raw)
           }
       }
   }

   new_string:
   #[async_trait::async_trait]
   impl trellis2_extension::host_contract::ModelArtifactLocator for ModelStoreLocatorAdapter {
       /// Resolves a family to its snapshot ROOT (the direct child of the
       /// `model-store-downloads` marker dir) because trellis2's worker addresses
       /// artifacts by relative path under one merged models directory.
       async fn locate_family(&self, family_id: &str) -> Option<std::path::PathBuf> {
           let raw = self
               .inner
               .is_family_installed(family_id, None)
               .await
               .ok()
               .flatten()?;
           let mut cursor = raw.as_path();
           while let (Some(parent), candidate) = (cursor.parent(), cursor) {
               if parent
                   .file_name()
                   .is_some_and(|n| n == "model-store-downloads")
               {
                   return Some(candidate.to_path_buf());
               }
               cursor = parent;
           }
           if raw.is_file() {
               raw.parent().map(std::path::Path::to_path_buf)
           } else {
               Some(raw)
           }
       }
   }

   #[async_trait::async_trait]
   impl faceavatar_extension::host_contract::ModelArtifactLocator for ModelStoreLocatorAdapter {
       /// Resolves a family to its snapshot ROOT (the direct child of the
       /// `model-store-downloads` marker dir) because faceavatar's worker addresses
       /// artifacts by relative path under one merged models directory.
       async fn locate_family(&self, family_id: &str) -> Option<std::path::PathBuf> {
           let raw = self
               .inner
               .is_family_installed(family_id, None)
               .await
               .ok()
               .flatten()?;
           let mut cursor = raw.as_path();
           while let (Some(parent), candidate) = (cursor.parent(), cursor) {
               if parent
                   .file_name()
                   .is_some_and(|n| n == "model-store-downloads")
               {
                   return Some(candidate.to_path_buf());
               }
               cursor = parent;
           }
           if raw.is_file() {
               raw.parent().map(std::path::Path::to_path_buf)
           } else {
               Some(raw)
           }
       }
   }
   ```

3. [ ] Format the touched crate:

   ```bash
   cargo fmt -p nexus-builtins
   ```

   Expected: no error; the inserted blocks are reflowed to rustfmt defaults.

4. [ ] **Commit:** `feat(nexus-builtins): wire FaceAvatarRouterProvider + ModelArtifactLocator (sole host coupling)`

---

### P4-T9 — Verification

**Files** (no edits — verification only)
- (reads) `crates/nexus-builtins/`, `extensions/builtin/faceavatar/`, `apps/web/src/`

**Steps**

1. [ ] **Host links with the new provider.** From repo root:

   ```bash
   cargo build -p nexus-builtins
   ```

   Expected: `Finished` with no errors. (If `faceavatar_extension::FaceAvatarProviderResources` /
   `FaceAvatarRouterProvider` / `EXTENSION_ID` / `host_contract::ModelArtifactLocator` are missing, the
   rust section has not landed yet — block on it, do not stub them in host paths.)

2. [ ] **Manifest passes the host's manifest-schema gate.** The repo ships a per-extension manifest test
   (`extensions/builtin/trellis2/rust/tests/manifest_schema_test.rs` proves the pattern — it calls
   `nexus_extension::{parse_manifest, validate_manifest_schema}` against the extension's own `manifest.yaml`).
   The faceavatar rust section MUST ship the analogous `extensions/builtin/faceavatar/rust/tests/manifest_schema_test.rs`
   asserting id `nexus.3d.faceavatar`, the python/pkgs/validate steps, the `gpu.compute` /
   `huggingface.install` / `model.registry.read` / `storage.schema_contribute` capabilities, both backend
   runtimes (`nexus.3d.faceavatar.gb10` + `nexus.3d.faceavatar.fake`, family `python`, transport `stdio`,
   role `mesh.generate`), and storage alias `faceavatar` / `host_derived`. Run it once the rust crate exists:

   ```bash
   cargo test -p faceavatar-extension --test manifest_schema_test
   ```

   Expected: all manifest tests pass — this is the canonical manifest-validation command in this repo
   (there is no standalone CLI manifest linter; validation runs through `validate_manifest_schema` in tests).

3. [ ] **Boundary grep — zero faceavatar hits in host paths** (excluding the sanctioned bridge):

   ```bash
   grep -rn "faceavatar" crates/ apps/web/src/ --exclude-dir=nexus-builtins
   ```

   Expected: **zero** matches. (All faceavatar coupling lives in `crates/nexus-builtins` by design.)

   Also confirm the production extension-crate dependency rule from the boundary checklist — the only
   non-dev `extensions/builtin/.../rust` Cargo dep on faceavatar is in `nexus-builtins`:

   ```bash
   grep -rln "extensions/builtin/faceavatar/rust" crates/*/Cargo.toml
   ```

   Expected: exactly `crates/nexus-builtins/Cargo.toml` (and nothing else).

4. [ ] **`just dist-check` note.** `just dist-check` fails if any committed extension `web/dist` drifted from
   its source. This section adds **no** `web/dist` (web is a separate section), so dist-check status for
   faceavatar is N/A here; run it after the web section commits its built dist. Do **not** hand-commit a
   stale `web/dist` from this section.

5. [ ] **Manifest YAML sanity (fast pre-check, optional before the rust crate exists).** Confirm the
   manifest + catalog files are valid YAML:

   ```bash
   node -e "const y=require('js-yaml');const fs=require('fs');for(const f of ['manifest.yaml','operators/generate_head.yaml','operators/graft_head.yaml','recipes/faceavatar_generate.yaml','recipes/faceavatar_head_refine.yaml','workflows/faceavatar_generate.yaml','workflows/faceavatar_head_refine.yaml','ui/layouts/main.yaml']){y.load(fs.readFileSync('extensions/builtin/faceavatar/'+f,'utf8'));console.log('ok '+f)}"
   ```

   Expected: `ok` printed for each of the 8 files. (Uses `js-yaml`; if unavailable, the authoritative gate
   remains `cargo test -p faceavatar-extension --test manifest_schema_test` in step 2.)

6. [ ] **Commit (if any verification-driven fixes were needed):**
   `chore(faceavatar): manifest/catalog verification fixes` — otherwise this task produces no commit.


---

## Phase P5 — Review gate (before any merge)

**Files:** none (review only) — produces fixes across P1–P4.

- [ ] **Step 1: Run all green-gates together**

```bash
cd D:/Workspace/repos/nexus-dnn
cargo test -p faceavatar-extension
cargo fmt -p faceavatar-extension -- --check
cargo clippy -p faceavatar-extension -- -D warnings
cargo build -p nexus-builtins
( cd extensions/builtin/faceavatar/worker && python -m pytest -q )
( cd extensions/builtin/faceavatar/web && node node_modules/typescript/bin/tsc --noEmit && node node_modules/.bin/biome lint src && node node_modules/vitest/vitest.mjs run )
```
Expected: all PASS.

- [ ] **Step 2: Boundary grep gate (must be ZERO hits in host paths)**

```bash
grep -rn "faceavatar" crates/ apps/web/src/ --exclude-dir=nexus-builtins
grep -rn "trellis" extensions/builtin/faceavatar/rust/src extensions/builtin/faceavatar/worker/src extensions/builtin/faceavatar/web/src
```
Expected: first command → zero hits (faceavatar appears only in `crates/nexus-builtins`). Second → zero hits (faceavatar never names trellis). Any hit is a merge blocker — fix it.

- [ ] **Step 3: Dispatch the review panel (subagents)**

Dispatch in parallel, each reviewing only the faceavatar diff against `main`:
- a Rust reviewer (ownership, error handling, the two render handlers, lease refcount safety, the `operation`/`kind` plumbing).
- a Python reviewer (params fail-fast validation, fake determinism, the GPU stubs' contract checks).
- a security reviewer (path traversal on `base_mesh`/`image` refs — confirm both flow through `resolve_under_root`; client path-alias stripping in `prepare_*_params`; no secrets; SSE replay).
- an adversarial pass: "what breaks if `base_mesh` is a 2GB file / a non-GLB / a path with `..` / an empty string / a deleted artifact?"

- [ ] **Step 4: Triage + fix**

Fix every CRITICAL and HIGH. Record MEDIUM/LOW in the PR description. Re-run Step 1 + Step 2 until green.

- [ ] **Step 5: Commit fixes**

```bash
git add -A
git -c user.name="Lazar Dilov" -c user.email="ldilov@yahoo.com" commit -m "fix(faceavatar): address P5 review (CRIT/HIGH)"
```

---

## Phase P6/P7 — Deferred GPU work (NOT in this pass — tracked, do not start without a GPU session)

Everything below is marked `TODO(gpu-spike)` in code and is out of scope for the scaffold. It is the roadmap's P0 (contract authority) + P6/P7. Listed so it is not silently dropped.

- **P0 spike (contract authority):** on a scratch GB10 devel container, build Arc2Avatar's CUDA deps for sm_121 from source (`pytorch3d`, gaussian-splat rasterizer, FLAME, insightface; `--no-build-isolation`, `TORCH_CUDA_ARCH_LIST="12.1"`, ninja on PATH). Reuse the trellis2 GB10 playbook (devel CUDA base, vendored wheels under `binaries/linux-aarch64/`, uv `override-dependencies` + `environments` pin; nvdiffrast prebuilt `_nvdiffrast_c` sm_121 wheel already proven). Run ONE photo → head end-to-end. Capture VRAM, runtime, exact build recipe, every gotcha. **The contract in P0.5 may be revised by what this spike learns — the rust/web are built to absorb param/output changes.**
- **`pipeline_arc2avatar.py`:** real `generate_head` (ArcFace-optimized FLAME head, photo back-projected texture, GLB export). Replaces the stub.
- **`graft.py`:** real `graft_head` — Arc2Avatar fit → align FLAME head to base mesh (landmark/inter-pupil/neck-ring) → cut at seam → boundary stitch + Laplacian blend over `blend_ring` → keep base hair/back → texture blend → export fused GLB. Replaces the stub. (Spec §4.)
- **Vendored method code** under `worker/src/arc2avatar/` + sm_121 wheels; commit `worker/uv.lock`.
- **model_artifact downloads** wired in the manifest (FLAME, ArcFace/insightface, Arc2Avatar ckpts) — resolve exact gated-vs-mirror family ids (mirror trellis2's dinov3 → kiennt120 approach for any gated weight).
- **Dockerfile builder** rebuilds faceavatar web from source (best-effort); `web/pnpm-workspace.yaml` `allowBuilds:` declares every build-script dep.
- **Deploy + live verify:** `just dgx-deploy`, then self-trigger the generate + graft recipes via API and verify identity quality / seam realism before handing back.

---

## Final verification checklist (whole-plan)

- [ ] `extensions/builtin/faceavatar/` exists with manifest, operators (2), recipes (2), workflows (2), ui/layouts, storage/migrations, rust/, worker/, web/, README (NC banner), .gitignore.
- [ ] Worker fake path green for both `generate` and `graft` (`python -m pytest -q`).
- [ ] Rust crate builds, tests + boundary test green, fmt + clippy clean.
- [ ] Web tsc + biome lint + vitest green; both views render against the fake backend.
- [ ] `cargo build -p nexus-builtins` green; faceavatar provider registered; one `ModelArtifactLocator` impl added.
- [ ] Boundary grep: zero faceavatar hits in host paths (outside `nexus-builtins`); zero trellis hits inside faceavatar.
- [ ] All GPU work marked `TODO(gpu-spike)`; nothing real-model wired this pass.
- [ ] Frozen contract (P0.5) literals consistent across worker / rust / web.
