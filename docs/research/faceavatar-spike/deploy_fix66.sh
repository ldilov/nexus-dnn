#!/usr/bin/env bash
# Swap to dgx-fix66 and re-provision the venv (swap wipes the container-local uv python).
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
EXT=nexus.3d.faceavatar
VENV=/data/extensions/$EXT/runtime/packages/.venv
docker tag ldilov/nexusdnn:faceavatar-rc ldilov/nexusdnn:dgx-fix66
docker stop nexusdnn >/dev/null 2>&1 || true; docker rm nexusdnn >/dev/null 2>&1 || true
docker run -d --name nexusdnn --restart unless-stopped --gpus all -p 3000:3000 -v nexusdata:/data ldilov/nexusdnn:dgx-fix66 >/dev/null
echo "started dgx-fix66"
for i in $(seq 1 40); do curl -sf localhost:3000/ >/dev/null 2>&1 && { echo "host up ~$((i*3))s"; break; }; sleep 3; done
docker exec nexusdnn rm -rf "$VENV"
docker exec nexusdnn curl -s -m 30 -X POST "localhost:3000/api/v1/extensions/$EXT/install" -w '\nHTTP:%{http_code}'; echo
for i in $(seq 1 40); do
  if docker exec nexusdnn test -x "$VENV/bin/python" && docker exec nexusdnn "$VENV/bin/python" -c "import torch,diff_gaussian_rasterization" 2>/dev/null; then
    echo "venv ready ~$((i*10))s"; break; fi
  sleep 10
done
docker ps --filter name=nexusdnn --format "{{.Names}} {{.Status}} {{.Image}}"
