#!/usr/bin/env bash
# FaceAvatar spike Stage B3: neutralize enable_xformers calls (SDPA is the torch2.x
# default in diffusers 0.31), then rerun the 400-iter render. -> stageB3.log.
set -x
WS=/data/_spike/arc2avatar
export HF_HOME="$WS/hf_cache"
exec > "$WS/stageB3.log" 2>&1
echo "=== STAGE B3 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev git curl libgl1 libglib2.0-0 >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"
export TORCH_CUDA_ARCH_LIST="12.1"

echo "=== find + neutralize enable_xformers call sites ==="
grep -rln "enable_xformers_memory_efficient_attention" . --include=*.py | while read -r f; do
  echo "patching $f"
  sed -i -E 's/^([[:space:]]*)[^#]*enable_xformers_memory_efficient_attention\(.*/\1pass  # xformers disabled (SDPA default)/' "$f"
done
grep -rn "enable_xformers_memory_efficient_attention" . --include=*.py || echo "no enable_xformers calls remain"

echo "=== RUN train.py (400 iters, SD cached) ==="
set +e
timeout 2700 python train.py --opt configs/config.yaml --subject subjects/spike --batch_size 1 2>&1 | grep -vE "it/s\]$" | tail -250
RUN_RC=${PIPESTATUS[0]}
set -e
echo "train_rc=$RUN_RC"

echo "=== artifacts ==="
find subjects -maxdepth 4 -name "*.ply" -printf "%p %s bytes\n" 2>/dev/null
echo "=== STAGE B3 END $(date -u +%FT%TZ) ==="
