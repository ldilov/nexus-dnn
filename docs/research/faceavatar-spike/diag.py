import glob
import os

import numpy as np
import trimesh

ws = "/data/extensions/nexus.3d.faceavatar/workspace/meshes"
dirs = sorted(glob.glob(ws + "/*/"), key=os.path.getmtime)
d = dirs[-1].rstrip("/")
print("job dir:", d)

glb = os.path.join(d, "out.glb")
scene = trimesh.load(glb, process=False)
meshes = scene.geometry.values() if isinstance(scene, trimesh.Scene) else [scene]
for i, m in enumerate(meshes):
    vis = type(m.visual).__name__
    vc = getattr(m.visual, "vertex_colors", None)
    line = f"mesh[{i}] verts={len(m.vertices)} faces={len(m.faces)} visual={vis}"
    if vc is not None and len(vc):
        vc = np.asarray(vc)
        line += f" vcolor_mean={vc[:, :3].mean(0).round(1)} min={vc[:, :3].min(0)} max={vc[:, :3].max(0)}"
    else:
        line += " NO_VERTEX_COLORS"
    print(line)

plys = sorted(glob.glob(d + "/_run/subjects/spike/splat/point_cloud/iteration_*/point_cloud.ply"))
print("splat iters:", [os.path.basename(os.path.dirname(p)) for p in plys])
if plys:
    from plyfile import PlyData

    g = PlyData.read(plys[-1])["vertex"]
    c0 = 0.28209479177387814
    rgb = np.clip(np.stack([g["f_dc_0"], g["f_dc_1"], g["f_dc_2"]], 1) * c0 + 0.5, 0, 1)
    print("gaussians", len(g["x"]), "gRGB_mean", (rgb.mean(0) * 255).round(1),
          "gRGB_std", (rgb.std(0) * 255).round(1))
