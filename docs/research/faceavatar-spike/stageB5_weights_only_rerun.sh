#!/usr/bin/env bash
# FaceAvatar spike Stage B5: torch 2.12 defaults weights_only=True — monkeypatch
# torch.load to weights_only=False (trusted bundled init), rerun. -> stageB5.log.
set -x
WS=/data/_spike/arc2avatar
export HF_HOME="$WS/hf_cache"
exec > "$WS/stageB5.log" 2>&1
echo "=== STAGE B5 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev git curl libgl1 libglib2.0-0 >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"
export TORCH_CUDA_ARCH_LIST="12.1"

echo "=== inject torch.load weights_only=False shim (idempotent) ==="
if ! grep -q "weights_only=False) shim" train.py; then
  sed -i '0,/^import torch$/s//import torch\nimport functools as _ff; torch.load = _ff.partial(torch.load, weights_only=False)  # weights_only=False) shim/' train.py
fi
grep -n "weights_only=False) shim" train.py || echo "shim not inserted!"

echo "=== RUN train.py (400 iters) ==="
set +e
timeout 2700 python train.py --opt configs/config.yaml --subject subjects/spike --batch_size 1 2>&1 | grep -vE "it/s\]$" | tail -250
RUN_RC=${PIPESTATUS[0]}
set -e
echo "train_rc=$RUN_RC"

echo "=== artifacts ==="
find subjects -maxdepth 4 -name "*.ply" -printf "%p %s bytes\n" 2>/dev/null
echo "=== STAGE B5 END $(date -u +%FT%TZ) ==="
