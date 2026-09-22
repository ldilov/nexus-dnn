#!/usr/bin/env bash
# FaceAvatar integration I4b: fast generate (100 iters) to surface the real train.py
# error now that the runner retains its output tail. -> stageI4b.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageI4b.log" 2>&1
echo "=== STAGE I4b START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev libgl1 libglib2.0-0 >/dev/null 2>&1 || true
source "$WS/venv/bin/activate"
export FACEAVATAR_VENDOR_DIR="$WS/repo" HF_HOME="$WS/hf_cache" TORCH_CUDA_ARCH_LIST="12.1"
rm -rf /data/_spike/_val2
python /data/_spike/arc2avatar_runner.py \
  --image "$WS/repo/subjects/spike/face.jpg" \
  --out /data/_spike/_val2/head.glb --iters 100 \
  --models-dir "$WS/repo/models" --workdir /data/_spike/_val2/gen 2>&1 | tail -60
echo "rc=${PIPESTATUS[0]}"
echo "=== run_config + workdir ==="
cat /data/_spike/_val2/gen/run_config.yaml 2>/dev/null | head -30
ls -la /data/_spike/_val2/gen 2>/dev/null
echo "=== STAGE I4b END $(date -u +%FT%TZ) ==="
