@echo off
REM Build ltx-kernels on native Windows. Everything runs inside ONE cmd process so the
REM vcvars environment (MSVC 14.44) is consistent for torch, nvcc and cl.exe alike.
REM
REM Why 14.44 and not VS18/14.51: nvcc 12.8 hard-#errors on MSVC >= 19.40, and VS18's
REM STL headers assert "expected CUDA 13.2 or newer". Mixing them crashes cudafe++.

set "SCRATCH=C:\Users\lazar\AppData\Local\hermes\cache\scratch\ltx25"
set "KDIR=%SCRATCH%\LTX-2\packages\ltx-kernels"
set "PY=%SCRATCH%\kvenv\Scripts\python.exe"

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
REM torch requires this when vcvars is already active (cpp_extension.py:1224)
set "DISTUTILS_USE_SDK=1"
set "MSSdk=1"
set "NEXUS_LTX_CCBIN="

if not exist "%NEXUS_LTX_CCCL_INCLUDE%\nv\target" ( echo CCCL_SHIM_MISSING & exit /b 1 )
echo cccl shim OK: %NEXUS_LTX_CCCL_INCLUDE%

cd /d "%KDIR%"
if exist build rmdir /s /q build
if exist ltx_kernels.egg-info rmdir /s /q ltx_kernels.egg-info

echo === BUILD START ===
"%PY%" -m pip install -e . --no-build-isolation --no-deps
echo PIP_RC=%ERRORLEVEL%

echo === IMPORT CHECK ===
"%PY%" -c "import ltx_kernels; print('ltx_kernels OK'); import ltx_kernels.nvfp4 as n; print('unavailable_reason:', repr(n.unavailable_reason())); print('is_available:', n.is_available())"
echo IMPORT_RC=%ERRORLEVEL%