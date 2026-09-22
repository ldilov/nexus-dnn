#!/usr/bin/env bash
# Swap to dgx-fix67, reprovision the venv, generate at 2500 iters, stage the GLB.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
EXT=nexus.3d.faceavatar
VENV=/data/extensions/$EXT/runtime/packages/.venv
docker tag ldilov/nexusdnn:faceavatar-rc ldilov/nexusdnn:dgx-fix67
docker stop nexusdnn >/dev/null 2>&1 || true; docker rm nexusdnn >/dev/null 2>&1 || true
docker run -d --name nexusdnn --restart unless-stopped --gpus all -p 3000:3000 -v nexusdata:/data ldilov/nexusdnn:dgx-fix67 >/dev/null
for i in $(seq 1 40); do curl -sf localhost:3000/ >/dev/null 2>&1 && break; sleep 3; done
echo "swapped dgx-fix67"
docker exec nexusdnn rm -rf "$VENV"
docker exec nexusdnn curl -s -m 30 -X POST "localhost:3000/api/v1/extensions/$EXT/install" >/dev/null
for i in $(seq 1 40); do
  if docker exec nexusdnn test -x "$VENV/bin/python" && docker exec nexusdnn "$VENV/bin/python" -c "import torch,diff_gaussian_rasterization,scipy" 2>/dev/null; then echo "venv ready"; break; fi
  sleep 10
done
RESP=$(docker exec nexusdnn curl -s -X POST -H 'content-type: application/json' \
  -d '{"image":"face.jpg","params":{"arc_iters":2500}}' \
  "localhost:3000/api/v1/extensions/$EXT/generate/start")
JOB=$(echo "$RESP" | grep -o '"jobId":"[^"]*"' | cut -d'"' -f4); echo "job $JOB"
for i in $(seq 1 100); do
  J=$(docker exec nexusdnn curl -s "localhost:3000/api/v1/extensions/$EXT/generate/jobs/$JOB")
  echo "[$i ~$((i*20))s] $(echo "$J" | grep -o '"status":"[^"]*"' | head -1)"
  echo "$J" | grep -qiE '"status":"(succeeded|failed)"' && break
  sleep 20
done
L=$(docker exec nexusdnn bash -lc "ls -dt /data/extensions/$EXT/workspace/meshes/*/ | head -1" | tr -d '\r')
docker exec nexusdnn cp "${L}out.glb" /tmp/gen2500.glb
docker cp nexusdnn:/tmp/gen2500.glb /tmp/gen2500.glb
ls -la /tmp/gen2500.glb
