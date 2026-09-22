#!/usr/bin/env bash
# FaceAvatar spike Stage A2: patch diff-gaussian-rasterization for GCC14/CUDA13.
# Injects <cstdint>, rebuilds DGR, re-probes (torch imported first). -> stageA2.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageA2.log" 2>&1
echo "=== STAGE A2 START $(date -u +%FT%TZ) ==="
cd "$WS/repo"
source "$WS/venv/bin/activate"
export TORCH_CUDA_ARCH_LIST="12.1" MAX_JOBS=4

DGR=submodules/diff-gaussian-rasterization
echo "=== inject <cstdint> into headers/sources using fixed-width ints ==="
for f in $(grep -rlE 'uint(8|16|32|64)_t|uintptr_t|size_t' "$DGR" \
            --include=*.h --include=*.cuh --include=*.cu --include=*.cpp 2>/dev/null); do
  if ! grep -q '#include <cstdint>' "$f"; then
    sed -i '1i #include <cstdint>\n#include <cstddef>' "$f"
    echo "patched: $f"
  fi
done

echo "=== rebuild diff-gaussian-rasterization ==="
rm -rf "$DGR/build" "$DGR"/*.egg-info
set +e
pip install ./"$DGR" --no-build-isolation -v
DGR_RC=$?
set -e

echo "=== import check (torch first so libc10.so resolves) ==="
python - <<'PY'
import torch  # noqa: F401  loads libc10.so onto the process
ok = True
for m in ("diff_gaussian_rasterization", "simple_knn._C"):
    try:
        __import__(m); print("import OK:", m)
    except Exception as e:
        ok = False; print("import FAIL:", m, "->", repr(e))
print("CUDA_EXTS_OK" if ok else "CUDA_EXTS_FAIL")
PY
echo "dgr_rc=$DGR_RC"
echo "=== STAGE A2 END $(date -u +%FT%TZ) ==="
