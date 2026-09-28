# ltx-kernels on native Windows — verified build recipe

**Status: VERIFIED WORKING.** `ltx_kernels` imports, `nvfp4.is_available() == True`, and a
real NVFP4 quantize + block-scaled GEMM + dequant round-trip executes on the RTX 5070 Ti.

Target: LTX-2 @ `a95ab856bf29407b6b066ede0abe1846050db56c` (v1.3.0 release commit),
`packages/ltx-kernels`, extension `nvfp4_cpp`.

This overturns the earlier conclusion in `docs/research/continuity-studio-v2/` that NVFP4
is dead on Windows. That conclusion rested on two premises, both of which fail here:

1. It cited the `ltx_pipelines` guard at `packages/ltx-pipelines/src/ltx_pipelines/utils/blocks.py:384-388`
   (block streaming rejects any quantization whose fuse rule is not fp8-cast). That guard
   lives in **ltx_pipelines**, so it does not bind a caller that drives `ltx_core`
   directly with its own loader and denoise loop — which is what this extension does.
2. It called `ltx-kernels` "Linux-only". It is a plain `torch.utils.cpp_extension`
   CUDAExtension and builds on Windows with the patches below.

## Environment that works

```
CUDA        12.8  (must match torch's cu128; 13.0 mismatches and nvcc rejects it)
MSVC        14.44.35207  (VS2022 Community) — NOT VS18/14.51
torch       2.11.0+cu128
Python      3.11
TORCH_CUDA_ARCH_LIST=12.0a
```

### Why MSVC 14.44 and not VS18 (14.51)

Two independent hard walls:
- `nvcc` 12.8 `crt/host_config.h:170` hard-`#error`s on `_MSC_VER >= 1950` (VS18 = 14.51).
- VS18's STL (`yvals_core.h:911`) asserts `"expected CUDA 13.2 or newer"`. Mixing VS18
  headers with the 14.44 toolset makes `cudafe++` die with `0xC0000005 ACCESS_VIOLATION`.

So the whole build must run inside a **VS2022 vcvars64** environment. Critically, torch
auto-detects VS18 and injects *its* include dirs, so a bare `PATH` prefix is not enough —
you must pre-activate vcvars so `VSCMD_ARG_TGT_ARCH` is set (torch skips its own detection
at `cpp_extension.py:1220,2747`) and then set `DISTUTILS_USE_SDK=1` (torch raises a
`UserWarning` at `cpp_extension.py:1224` otherwise).

## Required source patches to `packages/ltx-kernels/setup.py`

Six hunks, all Windows-only (`os.name == "nt"` guarded). See `ltx-kernels-windows.patch`.

1. **`_msvc_cxx()` flag translator.** `extra_compile_args["cxx"]` is handed straight to
   `cl.exe`, but the flags are GCC spellings. `cl` rejects `-Wall -Wextra -Werror -Wno-*`
   with `D8021: invalid numeric argument '/Wextra'` and treats `-O3`/`-std=c++17` as file
   `/permissive-` is prepended **unconditionally**: the sources use the C++ alternative
   tokens (`not`, `and`, `or`), which `cl` only accepts in conforming mode. Verified: the
   same file fails without it and compiles with it.
2. **`_nvcc_ccbin()`** returns `["-allow-unsupported-compiler", "-Xcompiler", "/permissive-"]`.
   - `-allow-unsupported-compiler`: needed for the MSVC version gate. `-ccbin` alone is
     **not** usable because torch prepends its own detected `cl.exe` to PATH and nvcc
     hard-errors when PATH and `-ccbin` disagree.
   - `-Xcompiler /permissive-`: without it, `torch/csrc/dynamo/compiled_autograd.h:1143`
     fails `error C2872: 'std': ambiguous symbol` (libcu++/`cuda::std` vs `::std`).
     Verified: identical nvcc command fails without, produces a 4.5 MB object with it.
3. **`_cccl_include()`** resolves the cutlass/CCCL include dir, honouring
   `NEXUS_LTX_CCCL_INCLUDE`. `setup.py` hardcodes `f"{CUDA_HOME}/include/cccl"`, but CUDA
   12.8 ships those headers at `include/{nv,cub,thrust}`, and the toolkit dir is often not
   user-writable. Prepare a shim dir and point the env var at it.
4. **blockwise extension → C++20 on the cxx side only.** `csrc/blockwise/api.cpp:16` uses a
   lambda with an explicit template parameter list (`error C7563` without C++20). The
   **nvcc** side stays C++17: C++20 on the nvcc path pulls in libcu++ and reintroduces the
   `std` ambiguity.
5. **nvfp4 extension** gets the same `_nvcc_ccbin()` treatment.
6. `libraries=["cublasLt"]` and `library_dirs` are fine as-is on Windows — CUDA 12.8 ships
   `lib/x64/cublasLt.lib`. The `_pip_cuda_link_dirs()` `.so`-symlink staging is harmless
   (it just finds nothing); `_system_cuda_stub_dirs()` finding no `libcuda.so` is harmless.

## Build steps

```bash
# 1. cccl shim (CUDA 12.8 ships nv/cub/thrust at include/, setup.py wants include/cccl)
SHIM=$SCRATCH/cuda-include-shim
mkdir -p "$SHIM"
for h in nv cub thrust; do cp -r "$CUDA_HOME/include/$h" "$SHIM/$h"; done

# 2. cutlass (setup.py fetches it itself; pre-seeding avoids a network dependency)
#    pinned ref afa1772203677c5118fcd82537a9c8fefbcc7008 (v3.8.0), sparse-checkout include/

# 3. build inside a single cmd process with vcvars64 pre-activated
#    (see build_win.bat — the key env vars are listed below)
```

Env inside the cmd process:

```
call "...\VS2022\Community\VC\Auxiliary\Build\vcvars64.bat"
set CUDA_HOME=...\CUDA\v12.8
set TORCH_CUDA_ARCH_LIST=12.0a
set DISTUTILS_USE_SDK=1
set MSSdk=1
set NEXUS_LTX_CCCL_INCLUDE=%SCRATCH%\cuda-include-shim
set MAX_JOBS=4
"%PY%" -m pip install -e . --no-build-isolation --no-deps
```

Also required in the venv: `wheel`, `setuptools`, `ninja`, `numpy`.

## Install into the worker venv (DO THIS — `uv sync` cannot)

`uv sync` fails with *"CUDA toolkit not found (CUDA_HOME is None)"*: `ltx-kernels` is a
compiled CUDA extension and needs `vcvars64` + `CUDA_HOME` + `TORCH_CUDA_ARCH_LIST` alive in
one process, which `uv`'s isolated build does not provide. Build a wheel instead, then
install it — the wheel needs no compiler.

A **prebuilt wheel is committed** at `verification/wheels/` (942 KB,
`ltx_kernels-1.3.0-cp311-cp311-win_amd64.whl`) so this is usually a one-liner:

```bash
ext=extensions/builtin/nexus-video-ltx23
uv pip install --python "$ext/worker/.venv/Scripts/python.exe" \
  docs/research/continuity-studio-v2/verification/wheels/ltx_kernels-1.3.0-cp311-cp311-win_amd64.whl
```

Verify (must print `IS_AVAILABLE: True` and the 3.11 interpreter):

```bash
"$ext/worker/.venv/Scripts/python.exe" -c \
  "import sys,ltx_kernels.nvfp4 as n; print(sys.version.split()[0], n.is_available(), n.unavailable_reason())"
```

To rebuild from source, run `verification/build_wheel.bat`. Two gotchas it already encodes:
`uv pip` has **no `wheel` subcommand** in 0.12.x (`uv build --wheel --out-dir ... --python ...`
is the equivalent), and the worker venv has **no `pip`** because uv creates it without one.

### ABI pin — the worker MUST be Python 3.11

The built modules are `*.cp311-win_amd64.pyd`, and Python extension modules are ABI-bound to
`<major>.<minor>`. Under 3.12 the import fails with a **misleading**
`ModuleNotFoundError: No module named 'all2all_cpp'` rather than an ABI error, because
`ltx_kernels/__init__.py` imports `all_to_all` first. Hence the worker's
`requires-python = ">=3.11,<3.12"`. Rebuild the kernels before lifting that bound.

## Verified result

```
PIP_RC=0
ltx_kernels OK
unavailable_reason: None
is_available: True
```

Real GPU round-trip (RTX 5070 Ti, sm_120):

```
weight quant rel err: 0.08949
gemm rel err (dynamic act scale): 0.13438
gemm rel err (fixed act scale) : 0.13470
  M=121   K=4096  N=4096   rel=0.13442
  M=512   K=4096  N=11008  rel=0.13430
  M=2048  K=2048  N=2048   rel=0.13422
```

The ~13% relative error is **inherent to FP4**, not a bug: E2M1 has 3 mantissa bits, so
per-element relative error is ~10%, and the dot-product error is stable across every shape
tested. Note `act_scale=None` uses a *fixed* per-tensor activation scale of 1.0
(`functional.py:291-310`), which is only correct for roughly unit-scaled activations —
pass a real `act_scale` from `per_tensor_decode_scale(x)` for the general path.

## Policy API (for a direct ltx_core integration)

```python
from ltx_core.quantization.nvfp4 import build_nvfp4_prequant_policy, ActScale
policy = build_nvfp4_prequant_policy(checkpoint_path, act_scale=ActScale.STATIC)
```

`Lightricks/LTX-2.5` publishes `diffusion_models/ltx-2.5-22b-distilled-transformer-nvfp4.safetensors`
(18,721,548,408 bytes) — the smallest real LTX-2.5 transformer. `nvfp4-prequant` expects the
checkpoint in the default `hi_first=True` nibble order (see `packages/ltx-kernels/docs/NVFP4.md`).

`ltx_pipelines`' own dispatch is at `utils/quantization_factory.py:QuantizationKind.NVFP4_PREQUANT`.

## Gotchas

- **`cudafe++` ACCESS_VIOLATION** almost always means mixed MSVC headers/toolset, not a
  code bug. Check which `cl.exe` and which STL include dirs the build actually used.
- `-O3` is not a valid `cl` flag; `/O2` is its maximum. `setup.py` passes `-O3` everywhere.
- Do **not** set `SETUPTOOLS_ENABLE_FEATURES=legacy-editable` — it removes the PEP 660
  `build_editable` hook and pip then refuses the editable install.
- `MAX_JOBS` above ~4 on this box can trip `OMP: Error #135: Cannot set thread affinity mask`
  during metadata generation. Set `OMP_NUM_THREADS=4` too.
- `torch` must stay `--no-deps` for ltx-core: its own `pyproject.toml` pins `torch~=2.7`,
  which would downgrade the cu128 build that sm_120 needs.