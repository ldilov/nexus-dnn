#!/usr/bin/env bash
# Inspect the latest faceavatar output GLB (vertex colors?) + its source splat
# (gaussian color stats, iteration) to explain the white/featureless head.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
V=/data/extensions/nexus.3d.faceavatar/runtime/packages/.venv
WS=/data/extensions/nexus.3d.faceavatar/workspace/meshes
LATEST=$(docker exec nexusdnn bash -lc "ls -dt $WS/*/ 2>/dev/null | head -1" | tr -d '\r')
echo "latest job dir: $LATEST"
docker exec nexusdnn env LATEST="$LATEST" "$V/bin/python" - <<'PY'
import os, glob, numpy as np, trimesh
d = os.environ["LATEST"].strip().rstrip("/")
glb = os.path.join(d, "out.glb")
m = trimesh.load(glb, force="mesh", process=False)
print("GLB verts", len(m.vertices), "faces", len(m.faces), "visual", type(m.visual).__name__)
vc = getattr(m.visual, "vertex_colors", None)
if vc is not None:
    vc = np.asarray(vc)
    print("vertex_colors", vc.shape, "mean", vc[:, :3].mean(0).round(1),
          "min", vc[:, :3].min(0), "max", vc[:, :3].max(0))
else:
    print("NO vertex_colors")
plys = sorted(glob.glob(os.path.join(d, "_run", "subjects", "spike", "splat",
              "point_cloud", "iteration_*", "point_cloud.ply")))
print("splat iters:", [os.path.basename(os.path.dirname(p)) for p in plys])
if plys:
    from plyfile import PlyData
    g = PlyData.read(plys[-1])["vertex"]
    C0 = 0.28209479177387814
    rgb = np.clip(np.stack([g["f_dc_0"], g["f_dc_1"], g["f_dc_2"]], 1) * C0 + 0.5, 0, 1)
    op = 1/(1+np.exp(-np.asarray(g["opacity"])))
    print("gaussians", len(g["x"]), "kept(op>.15)", int((op > .15).sum()),
          "gRGB mean", (rgb.mean(0)*255).round(1), "std", (rgb.std(0)*255).round(1))
PY
echo "--- run_config iterations ---"
docker exec nexusdnn bash -lc "grep -i 'iterations:' $LATEST/_run/run_config.yaml 2>/dev/null"
