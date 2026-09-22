#!/usr/bin/env bash
# FaceAvatar integration I4c: validate run_graft (generate + align/slice/composite onto
# a base GLB). Uses the prior head.glb as a stand-in base; 100 iters. -> stageI4c.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageI4c.log" 2>&1
echo "=== STAGE I4c START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev libgl1 libglib2.0-0 >/dev/null 2>&1 || true
source "$WS/venv/bin/activate"
export FACEAVATAR_VENDOR_DIR="$WS/repo" HF_HOME="$WS/hf_cache" TORCH_CUDA_ARCH_LIST="12.1"
BASE=/data/_spike/_val2/head.glb
[ -s "$BASE" ] || BASE="$WS/repo/subjects/spike/head.glb"
rm -rf /data/_spike/_val3
python /data/_spike/arc2avatar_runner.py \
  --image "$WS/repo/subjects/spike/face.jpg" --base-glb "$BASE" \
  --out /data/_spike/_val3/grafted.glb --iters 100 \
  --models-dir "$WS/repo/models" --workdir /data/_spike/_val3/run 2>&1 | tail -30
echo "rc=${PIPESTATUS[0]}"
ls -la /data/_spike/_val3/*.glb 2>/dev/null
echo "=== STAGE I4c END $(date -u +%FT%TZ) ==="
