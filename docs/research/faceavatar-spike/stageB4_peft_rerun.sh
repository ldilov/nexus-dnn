#!/usr/bin/env bash
# FaceAvatar spike Stage B4: diffusers 0.31 LoRA needs the PEFT backend — install peft,
# rerun the 400-iter render. -> stageB4.log.
set -x
WS=/data/_spike/arc2avatar
export HF_HOME="$WS/hf_cache"
exec > "$WS/stageB4.log" 2>&1
echo "=== STAGE B4 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev git curl libgl1 libglib2.0-0 >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"
export TORCH_CUDA_ARCH_LIST="12.1"

echo "=== install peft ==="
pip install -q peft
python -c "import peft; print('peft', peft.__version__)"

echo "=== RUN train.py (400 iters) ==="
set +e
timeout 2700 python train.py --opt configs/config.yaml --subject subjects/spike --batch_size 1 2>&1 | grep -vE "it/s\]$" | tail -250
RUN_RC=${PIPESTATUS[0]}
set -e
echo "train_rc=$RUN_RC"

echo "=== artifacts ==="
find subjects -maxdepth 4 -name "*.ply" -printf "%p %s bytes\n" 2>/dev/null
echo "=== STAGE B4 END $(date -u +%FT%TZ) ==="
