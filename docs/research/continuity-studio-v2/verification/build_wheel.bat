@echo off
REM Build a ltx-kernels WHEEL for the WORKER venv (python 3.11.14) from the
REM already-patched clone, using the proven recipe. A wheel (not editable)
REM lets the worker's uv install it without re-cloning from git (which would
REM lose the Windows patch in packages/ltx-kernels/setup.py).
REM
REM Environment constraints (learned the hard way, see WINDOWS-NVFP4-BUILD.md):
REM   CUDA 12.8 + MSVC 14.44 + vcvars64 pre-activated in ONE cmd process.
REM   nvcc 12.8 hard-#errors on MSVC >= 19.40 and VS18's STL wants CUDA 13.2+.

set "SCRATCH=C:\Users\lazar\AppData\Local\hermes\cache\scratch\ltx25"
set "KDIR=%SCRATCH%\LTX-2\packages\ltx-kernels"
set "PY=D:\Workspace\repos\nexus-dnn\extensions\builtin\nexus-video-ltx23\worker\.venv\Scripts\python.exe"
set "OUT=%SCRATCH%\wheelhouse"
set "UV=C:\Users\lazar\.local\bin\uv.exe"

call "C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat" >nul 2>&1
if errorlevel 1 ( echo VCVARS_FAILED & exit /b 1 )
echo VCToolsVersion=%VCToolsVersion%
echo VSCMD_ARG_TGT_ARCH=%VSCMD_ARG_TGT_ARCH%

set "CUDA_HOME=C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v12.8"
set "CUDA_PATH=%CUDA_HOME%"
set "TORCH_CUDA_ARCH_LIST=12.0a"
set "LTX_KERNELS_CACHE_DIR=%SCRATCH%\cutlass-cache"
set "NEXUS_LTX_CCCL_INCLUDE=%SCRATCH%\cuda-include-shim"
set "MAX_JOBS=4"
set "OMP_NUM_THREADS=4"
set "SETUPTOOLS_ENABLE_FEATURES="
set "DISTUTILS_USE_SDK=1"
set "MSSdk=1"
set "NEXUS_LTX_CCBIN="

if not exist "%KDIR%\setup.py" ( echo KDID_MISSING & exit /b 1 )
if not exist "%NEXUS_LTX_CCCL_INCLUDE%\nv\target" ( echo CCCL_SHIM_MISSING & exit /b 1 )
if not exist "%PY%" ( echo WORKER_PY_MISSING & exit /b 1 )

if not exist "%OUT%" mkdir "%OUT%"

cd /d "%KDIR%"
if exist build rmdir /s /q build
if exist ltx_kernels.egg-info rmdir /s /q ltx_kernels.egg-info

echo === WHEEL BUILD START ===
REM uv venvs ship no pip; drive the build through the uv binary instead.
REM `uv pip` has no `wheel` subcommand in 0.12.x; `uv build --wheel` is the
REM equivalent. --no-build-isolation is implied by uv build using the
REM --python interpreter, which already has torch + setuptools + ninja.
"%UV%" build --wheel --out-dir "%OUT%" --python "%PY%" .
echo WHEEL_RC=%ERRORLEVEL%

echo === WHEELS ===
dir /b "%OUT%\ltx_kernels*.whl"