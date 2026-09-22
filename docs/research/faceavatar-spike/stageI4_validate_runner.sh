#!/usr/bin/env bash
# FaceAvatar integration I4: validate arc2avatar_runner.py end-to-end (generate + graft)
# against the spike venv/models/SD-cache via FACEAVATAR_VENDOR_DIR. -> stageI4.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageI4.log" 2>&1
echo "=== STAGE I4 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev libgl1 libglib2.0-0 >/dev/null 2>&1 || true
source "$WS/venv/bin/activate"
export FACEAVATAR_VENDOR_DIR="$WS/repo"
export HF_HOME="$WS/hf_cache"
export TORCH_CUDA_ARCH_LIST="12.1"
FACE="$WS/repo/subjects/spike/face.jpg"
RUNNER=/data/_spike/arc2avatar_runner.py
mkdir -p /data/_spike/_val

echo "=== GENERATE (600 iters) ==="
set +e
python "$RUNNER" --image "$FACE" --out /data/_spike/_val/head.glb --iters 600 \
  --models-dir "$WS/repo/models" --workdir /data/_spike/_val/gen 2>&1 | tail -40
echo "generate_rc=${PIPESTATUS[0]}"

echo "=== GRAFT (head.glb as stand-in base; 300 iters) ==="
python "$RUNNER" --image "$FACE" --base-glb /data/_spike/_val/head.glb \
  --out /data/_spike/_val/grafted.glb --iters 300 \
  --models-dir "$WS/repo/models" --workdir /data/_spike/_val/graft 2>&1 | tail -40
echo "graft_rc=${PIPESTATUS[0]}"
set -e

echo "=== artifacts ==="
ls -la /data/_spike/_val/*.glb 2>/dev/null
echo "=== STAGE I4 END $(date -u +%FT%TZ) ==="
