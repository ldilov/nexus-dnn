#!/usr/bin/env bash
# FaceAvatar spike Stage B0.5: resolve the arc2face package, test guidance imports
# against diffusers 0.38, patch SD mirror, find the subject-image loader. -> stageB05.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageB05.log" 2>&1
echo "=== STAGE B0.5 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev git curl libgl1 libglib2.0-0 >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"

echo "=== resolve arc2face package ==="
if ! python -c "import arc2face" 2>/dev/null; then
  echo "arc2face NOT importable — cloning FoivosPar/Arc2Face"
  [ -d "$WS/arc2face_src" ] || git clone --depth 1 https://github.com/FoivosPar/Arc2Face.git "$WS/arc2face_src"
  ls "$WS/arc2face_src"
  export PYTHONPATH="$WS/arc2face_src:$PYTHONPATH"
fi
python -c "import arc2face, inspect; print('arc2face OK from', arc2face.__file__); print('has project_face_embs:', hasattr(arc2face,'project_face_embs'))" || echo "arc2face IMPORT FAIL"

echo "=== patch SD mirror in config (runwayml repo is gone) ==="
sed -i "s#runwayml/stable-diffusion-v1-5#stable-diffusion-v1-5/stable-diffusion-v1-5#g" configs/config.yaml
grep -n "model_key" configs/config.yaml
echo "--- hardcoded model ids in guidance/ ---"
grep -rnE "from_pretrained|stable-diffusion|runwayml|model_key" guidance 2>/dev/null | head -30

echo "=== test guidance StableDiffusion import vs diffusers 0.38 ==="
python - <<'PY'
import traceback
try:
    from guidance.sd_utils import StableDiffusion
    print("StableDiffusion IMPORT OK")
except Exception:
    print("StableDiffusion IMPORT FAIL:")
    traceback.print_exc()
PY

echo "=== how is the subject image loaded? ==="
grep -rnE "subject|\.jpg|\.png|imread|Image.open|FaceAnalysis|get\(|glob" scene 2>/dev/null | grep -iE "jpg|png|open|imread|subject|glob|faceanal" | head -30
echo "--- scene dir ---"; ls scene
echo "--- where train.py reads the input face (insightface app.get) ---"
grep -nE "app.get|imread|Image.open|subject|\.jpg|\.png|cv2|FaceAnalysis|project_face_embs" train.py | head -30
echo "=== STAGE B0.5 END $(date -u +%FT%TZ) ==="
