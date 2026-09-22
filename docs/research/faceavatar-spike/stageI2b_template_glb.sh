#!/usr/bin/env bash
# FaceAvatar integration I2b: splat->mesh via FLAME template + nearest-gaussian color
# transfer (trimesh+scipy, no open3d) -> vertex-colored head GLB. -> stageI2b.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageI2b.log" 2>&1
echo "=== STAGE I2b START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev libgl1 libglib2.0-0 >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"
pip install -q trimesh scipy >/dev/null 2>&1 || true
ls -la scene/template/

python - <<'PY'
import numpy as np, trimesh, os
from plyfile import PlyData
from scipy.spatial import cKDTree

splat = "subjects/spike/splat/point_cloud/iteration_1000/point_cloud.ply"
g = PlyData.read(splat)["vertex"]
gxyz = np.stack([g["x"], g["y"], g["z"]], 1).astype(np.float64)
C0 = 0.28209479177387814
grgb = np.clip(np.stack([g["f_dc_0"], g["f_dc_1"], g["f_dc_2"]], 1) * C0 + 0.5, 0, 1)
op = 1/(1+np.exp(-np.asarray(g["opacity"]))); keep = op > 0.15
gxyz, grgb = gxyz[keep], grgb[keep]
print("kept gaussians", len(gxyz))

tmpl = None
for cand in ("scene/template/long_masked_template.ply", "scene/template/masked_template.ply"):
    if os.path.exists(cand):
        m = trimesh.load(cand, force="mesh", process=False)
        if hasattr(m, "faces") and len(m.faces) > 0:
            tmpl = m; print("template", cand, "V", len(m.vertices), "F", len(m.faces)); break
assert tmpl is not None, "no template mesh with faces"

V = np.asarray(tmpl.vertices, np.float64)
tree = cKDTree(gxyz)
_, idx = tree.query(V, k=1)
VC = (grgb[idx] * 255).astype(np.uint8)
VC = np.concatenate([VC, np.full((len(VC), 1), 255, np.uint8)], 1)
out = trimesh.Trimesh(vertices=V, faces=np.asarray(tmpl.faces), vertex_colors=VC, process=False)
dst = "subjects/spike/head.glb"
out.export(dst)
print("GLB", dst, os.path.getsize(dst), "bytes; verts", len(V), "faces", len(tmpl.faces))
print("bbox", V.min(0).round(3).tolist(), V.max(0).round(3).tolist())
PY
echo "=== artifacts ==="; ls -la subjects/spike/head.glb 2>/dev/null
echo "=== STAGE I2b END $(date -u +%FT%TZ) ==="
