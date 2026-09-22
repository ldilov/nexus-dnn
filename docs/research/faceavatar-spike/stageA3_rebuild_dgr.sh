#!/usr/bin/env bash
# FaceAvatar spike Stage A3: fresh cuda-devel lacks python3 — apt it, then rebuild
# the already-<cstdint>-patched DGR against the persisted venv. -> stageA3.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageA3.log" 2>&1
echo "=== STAGE A3 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends \
  python3 python3-venv python3-dev build-essential cmake ninja-build \
  libgl1 libglib2.0-0 git || echo "!!! apt issue"

cd "$WS/repo"
source "$WS/venv/bin/activate"
python --version
export TORCH_CUDA_ARCH_LIST="12.1" MAX_JOBS=4
DGR=submodules/diff-gaussian-rasterization
rm -rf "$DGR/build" "$DGR"/*.egg-info
set +e
pip install ./"$DGR" --no-build-isolation -v
DGR_RC=$?
set -e

echo "=== import check (torch first) ==="
python - <<'PY'
import torch  # noqa: F401
ok = True
for m in ("diff_gaussian_rasterization", "simple_knn._C"):
    try:
        __import__(m); print("import OK:", m)
    except Exception as e:
        ok = False; print("import FAIL:", m, "->", repr(e))
print("CUDA_EXTS_OK" if ok else "CUDA_EXTS_FAIL")
PY
echo "dgr_rc=$DGR_RC"
echo "=== STAGE A3 END $(date -u +%FT%TZ) ==="
