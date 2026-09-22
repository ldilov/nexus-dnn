#!/usr/bin/env bash
# FaceAvatar spike Stage B2: pin transformers<5/diffusers (arc2face-era APIs), use a
# valid insightface sample face, persist HF cache to /data, rerun 400-iter. -> stageB2.log.
set -x
WS=/data/_spike/arc2avatar
export HF_HOME="$WS/hf_cache"
exec > "$WS/stageB2.log" 2>&1
echo "=== STAGE B2 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev git curl libgl1 libglib2.0-0 >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"
export TORCH_CUDA_ARCH_LIST="12.1"

echo "=== pin arc2face-era transformers/diffusers ==="
pip install -q "transformers==4.46.3" "diffusers==0.31.0" "huggingface_hub<1.0" matplotlib
python -c "import transformers,diffusers; print('transformers',transformers.__version__,'diffusers',diffusers.__version__)"

echo "=== write a valid face from insightface bundled sample ==="
python - <<'PY'
import cv2, os
from insightface.data import get_image as ins_get_image
os.makedirs("subjects/spike", exist_ok=True)
for name in ("Tom_Hanks_54745", "t1"):
    try:
        img = ins_get_image(name)
        if img is not None:
            cv2.imwrite("subjects/spike/face.jpg", img)
            print("wrote face from sample:", name, img.shape)
            break
    except Exception as e:
        print("sample", name, "failed:", repr(e))
from PIL import Image
print("verify:", Image.open("subjects/spike/face.jpg").convert("RGB").size)
PY

echo "=== RUN train.py (real render, 400 iters) ==="
sed -i 's/^  iterations: .*/  iterations: 400/' configs/config.yaml
sed -i 's/^  save_process: .*/  save_process: False/' configs/config.yaml
set +e
timeout 2700 python train.py --opt configs/config.yaml --subject subjects/spike --batch_size 1 2>&1 | grep -vE "it/s\]$" | tail -200
RUN_RC=${PIPESTATUS[0]}
set -e
echo "train_rc=$RUN_RC"

echo "=== artifacts ==="
find subjects -maxdepth 4 -name "*.ply" -printf "%p %s bytes\n" 2>/dev/null
echo "=== STAGE B2 END $(date -u +%FT%TZ) ==="
