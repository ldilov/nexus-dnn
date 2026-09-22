#!/usr/bin/env bash
# FaceAvatar spike Stage B1: first real photo->splat. matplotlib + test face + short
# 400-iter Arc2Avatar run; reports the produced gaussian .ply. -> stageB1.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageB1.log" 2>&1
echo "=== STAGE B1 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev git curl libgl1 libglib2.0-0 >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"
export TORCH_CUDA_ARCH_LIST="12.1"

echo "=== install matplotlib (only missing guidance dep) ==="
pip install -q matplotlib || echo "matplotlib install issue"

echo "=== shorten run for proof-of-life (iterations 7000->400, save_process off) ==="
sed -i 's/^  iterations: .*/  iterations: 400/' configs/config.yaml
sed -i 's/^  save_process: .*/  save_process: False/' configs/config.yaml
grep -nE "iterations:|save_process:|model_key:" configs/config.yaml

echo "=== fetch a test face (GAN face; no real-person identity) ==="
mkdir -p subjects/spike
if [ ! -s subjects/spike/face.jpg ]; then
  curl -fsSL -A "Mozilla/5.0" https://thispersondoesnotexist.com/ -o subjects/spike/face.jpg \
    || curl -fsSL "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/YoungWomanFace.jpg/512px-YoungWomanFace.jpg" -o subjects/spike/face.jpg
fi
ls -la subjects/spike/ ; file subjects/spike/face.jpg 2>/dev/null || true
python -c "from PIL import Image; im=Image.open('subjects/spike/face.jpg').convert('RGB'); print('face image', im.size)"

echo "=== RUN train.py (the real render) ==="
set +e
timeout 2400 python train.py --opt configs/config.yaml --subject subjects/spike --batch_size 1
RUN_RC=$?
set -e
echo "train_rc=$RUN_RC"

echo "=== artifacts ==="
find subjects -maxdepth 4 -name "*.ply" -printf "%p %s bytes\n" 2>/dev/null
find subjects -maxdepth 4 -type d 2>/dev/null | head -30
echo "=== STAGE B1 END $(date -u +%FT%TZ) ==="
