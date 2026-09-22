#!/usr/bin/env bash
# FaceAvatar spike Stage B7: save fires at iter%1000 — bump to 1000 iters so the
# splat .ply is written, then confirm the artifact. -> stageB7.log.
set -x
WS=/data/_spike/arc2avatar
export HF_HOME="$WS/hf_cache"
exec > "$WS/stageB7.log" 2>&1
echo "=== STAGE B7 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev git curl libgl1 libglib2.0-0 >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"
export TORCH_CUDA_ARCH_LIST="12.1"

sed -i 's/^  iterations: .*/  iterations: 1000/' configs/config.yaml
grep -n "iterations:" configs/config.yaml

echo "=== RUN train.py (1000 iters -> saves splat at 1000) ==="
set +e
timeout 2700 python train.py --opt configs/config.yaml --subject subjects/spike --batch_size 1 2>&1 | grep -vE "it/s\]$" | tail -60
RUN_RC=${PIPESTATUS[0]}
set -e
echo "train_rc=$RUN_RC"

echo "=== splat artifacts (unbounded) ==="
find subjects/spike -type f \( -name "*.ply" -o -name "*.pth" \) -printf "%p %s bytes\n" 2>/dev/null
echo "=== STAGE B7 END $(date -u +%FT%TZ) ==="
