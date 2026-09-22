#!/usr/bin/env bash
# FaceAvatar integration I2: splat->mesh->GLB against the existing iteration_1000 .ply.
# 3DGS ply -> opacity-filtered colored points -> Poisson -> density-crop -> GLB. -> stageI2.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageI2.log" 2>&1
echo "=== STAGE I2 START $(date -u +%FT%TZ) ==="
export DEBIAN_FRONTEND=noninteractive
apt-get update -qq
apt-get install -y --no-install-recommends python3 python3-venv python3-dev git curl libgl1 libglib2.0-0 libgomp1 >/dev/null 2>&1 || true
cd "$WS/repo"
source "$WS/venv/bin/activate"
pip install -q open3d trimesh || echo "open3d/trimesh install issue"

python - <<'PY'
import numpy as np, open3d as o3d, trimesh
from plyfile import PlyData
src = "subjects/spike/splat/point_cloud/iteration_1000/point_cloud.ply"
ply = PlyData.read(src); v = ply["vertex"]
xyz = np.stack([v["x"], v["y"], v["z"]], 1).astype(np.float64)
C0 = 0.28209479177387814
rgb = np.stack([v["f_dc_0"], v["f_dc_1"], v["f_dc_2"]], 1) * C0 + 0.5
rgb = np.clip(rgb, 0, 1)
op = 1/(1+np.exp(-np.asarray(v["opacity"])))
keep = op > 0.2
xyz, rgb = xyz[keep], rgb[keep]
print("gaussians total", len(v["x"]), "kept(op>0.2)", len(xyz))

pcd = o3d.geometry.PointCloud()
pcd.points = o3d.utility.Vector3dVector(xyz)
pcd.colors = o3d.utility.Vector3dVector(rgb)
pcd.estimate_normals(o3d.geometry.KDTreeSearchParamKNN(knn=30))
pcd.orient_normals_towards_camera_location(xyz.mean(0) + np.array([0,0,1e3]))

mesh, dens = o3d.geometry.TriangleMesh.create_from_point_cloud_poisson(pcd, depth=9)
dens = np.asarray(dens)
mesh.remove_vertices_by_mask(dens < np.quantile(dens, 0.05))
mesh.compute_vertex_normals()
print("poisson mesh verts", len(mesh.vertices), "faces", len(mesh.triangles))

V = np.asarray(mesh.vertices); F = np.asarray(mesh.triangles)
VC = (np.clip(np.asarray(mesh.vertex_colors), 0, 1) * 255).astype(np.uint8)
VC = np.concatenate([VC, np.full((len(VC),1), 255, np.uint8)], 1)
tm = trimesh.Trimesh(vertices=V, faces=F, vertex_colors=VC, process=False)
out = "subjects/spike/head.glb"
tm.export(out)
import os
print("GLB", out, os.path.getsize(out), "bytes; verts", len(V), "faces", len(F))
PY
echo "=== artifacts ==="
ls -la subjects/spike/head.glb 2>/dev/null
echo "=== STAGE I2 END $(date -u +%FT%TZ) ==="
