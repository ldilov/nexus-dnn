#!/usr/bin/env bash
# FaceAvatar integration I1: build redistributable sm_121 wheels for the two CUDA
# exts (cp312/linux_aarch64) so the extension package_set can vendor them. -> stageI1.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageI1.log" 2>&1
echo "=== STAGE I1 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev build-essential ninja-build git >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"
export TORCH_CUDA_ARCH_LIST="12.1" MAX_JOBS=4
mkdir -p "$WS/wheels"
pip install -q build wheel
set +e
pip wheel ./submodules/diff-gaussian-rasterization --no-build-isolation --no-deps -w "$WS/wheels"
pip wheel ./submodules/simple-knn --no-build-isolation --no-deps -w "$WS/wheels"
set -e
echo "=== built wheels ==="
ls -la "$WS/wheels"
echo "=== STAGE I1 END $(date -u +%FT%TZ) ==="
