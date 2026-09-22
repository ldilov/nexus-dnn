#!/usr/bin/env bash
# FaceAvatar spike Stage A: build Arc2Avatar CUDA exts for GB10 sm_121/CUDA13/torch2.12.
# Idempotent; persists to nexusdata (/data/_spike/arc2avatar); all output -> stageA.log.
set -x
WS=/data/_spike/arc2avatar
mkdir -p "$WS"
exec > "$WS/stageA.log" 2>&1

echo "=== STAGE A START $(date -u +%FT%TZ) ==="
uname -m
nvidia-smi || echo "!!! nvidia-smi FAILED — GPU not visible in container"
nvcc --version || echo "!!! nvcc missing"
python3 --version

echo "=== apt deps ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends \
  git python3-venv python3-dev build-essential cmake ninja-build \
  libgl1 libglib2.0-0 || echo "!!! apt install issue"

echo "=== venv + torch (cu132, proven on this box) ==="
cd "$WS"
[ -d venv ] || python3 -m venv venv
source venv/bin/activate
python -m pip install -q -U pip wheel setuptools ninja
if ! python -c "import torch" 2>/dev/null; then
  pip install torch torchvision --index-url https://download.pytorch.org/whl/cu132
fi
echo "--- torch probe ---"
python - <<'PY'
import torch
print("torch", torch.__version__, "cuda", torch.version.cuda)
print("is_available", torch.cuda.is_available())
if torch.cuda.is_available():
    print("device", torch.cuda.get_device_name(0))
    print("capability", torch.cuda.get_device_capability(0))
PY

echo "=== clone Arc2Avatar + submodules ==="
[ -d repo ] || git clone --depth 1 https://github.com/dimgerogiannis/Arc2Avatar.git repo
cd repo
mkdir -p submodules
[ -d submodules/diff-gaussian-rasterization ] || \
  git clone --recursive https://github.com/YixunLiang/diff-gaussian-rasterization.git submodules/diff-gaussian-rasterization
[ -d submodules/simple-knn ] || \
  git clone --recursive https://github.com/YixunLiang/simple-knn.git submodules/simple-knn

echo "=== build CUDA exts for sm_121 (the pivotal gamble) ==="
export TORCH_CUDA_ARCH_LIST="12.1"
export MAX_JOBS=4
set +e
echo "--- build diff-gaussian-rasterization ---"
pip install ./submodules/diff-gaussian-rasterization --no-build-isolation -v
DGR_RC=$?
echo "--- build simple-knn ---"
pip install ./submodules/simple-knn --no-build-isolation -v
SKNN_RC=$?
set -e

echo "=== import check ==="
python - <<'PY'
ok = True
for m in ("diff_gaussian_rasterization", "simple_knn._C"):
    try:
        __import__(m); print("import OK:", m)
    except Exception as e:
        ok = False; print("import FAIL:", m, "->", repr(e))
print("CUDA_EXTS_OK" if ok else "CUDA_EXTS_FAIL")
PY

echo "dgr_rc=$DGR_RC sknn_rc=$SKNN_RC"
echo "=== STAGE A END $(date -u +%FT%TZ) ==="
