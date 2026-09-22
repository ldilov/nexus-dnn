#!/usr/bin/env bash
# FaceAvatar spike Stage B0: install adapted Arc2Avatar runtime deps, fetch non-gated
# weights, and inspect train.py's real imports + FLAME/smplx usage. -> stageB0.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageB0.log" 2>&1
echo "=== STAGE B0 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends \
  python3 python3-venv python3-dev build-essential cmake ninja-build \
  libgl1 libglib2.0-0 git curl || echo "!!! apt issue"

cd "$WS/repo"
source "$WS/venv/bin/activate"
python --version

echo "=== install adapted runtime deps (drop xformers; ORT cpu) ==="
set +e
pip install \
  diffusers transformers accelerate safetensors "huggingface_hub>=0.26" \
  insightface onnxruntime smplx plyfile opencv-python-headless \
  scipy einops kornia trimesh tqdm pyyaml yacs fire dacite
echo "pip_deps_rc=$?"

echo "=== versions ==="
python - <<'PY'
import importlib
for m in ("torch","diffusers","transformers","insightface","onnxruntime","smplx","cv2","plyfile"):
    try:
        mod = importlib.import_module(m)
        print(m, getattr(mod, "__version__", "?"))
    except Exception as e:
        print(m, "IMPORT FAIL", repr(e))
PY

echo "=== download_models.py (insightface antelopev2 + Arc2Face, non-gated) ==="
python download_models.py
echo "download_models_rc=$?"
set -e

echo "=== repo inspection ==="
echo "--- top of train.py ---"; sed -n '1,70p' train.py
echo "--- imports across repo referencing flame/smplx/arc2face/mean_face ---"
grep -rnE "import|from" train.py | grep -iE "flame|smplx|arc2face|mean_face|diffus|insight" || true
grep -rniE "generic_model|FLAME_masks|landmark_embedding|smplx|flame_model|mean_face|model_key|arc2face" \
  train.py scene 2>/dev/null | head -40 || true
echo "--- models/ tree ---"; find models -maxdepth 3 2>/dev/null | head -60
echo "--- subjects/ ---"; find subjects -maxdepth 3 2>/dev/null | head -30
echo "--- configs/config.yaml ---"; sed -n '1,120p' configs/config.yaml
echo "--- argparse in train.py ---"; grep -nE "add_argument|argparse|--subject|--opt|--batch_size" train.py | head -30
echo "=== STAGE B0 END $(date -u +%FT%TZ) ==="
