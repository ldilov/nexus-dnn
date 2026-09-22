#!/usr/bin/env bash
# Swap the live nexusdnn container to :faceavatar-rc (retagged dgx-fix65),
# replicating the live run config (--gpus all -p3000 -v nexusdata --restart).
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
docker tag ldilov/nexusdnn:faceavatar-rc ldilov/nexusdnn:dgx-fix65
echo "tagged dgx-fix65"
docker stop nexusdnn >/dev/null 2>&1 || true
docker rm nexusdnn >/dev/null 2>&1 || true
docker run -d --name nexusdnn --restart unless-stopped --gpus all \
  -p 3000:3000 -v nexusdata:/data ldilov/nexusdnn:dgx-fix65 >/dev/null
echo "started new nexusdnn:dgx-fix65"
up=""
for i in $(seq 1 40); do
  if curl -sf localhost:3000/ >/dev/null 2>&1; then up="yes"; echo "live up after ~$((i*3))s"; break; fi
  sleep 3
done
[ -n "$up" ] || echo "WARN: host not responding on :3000 in 120s"
docker ps --filter name=nexusdnn --format "{{.Names}} {{.Status}} {{.Image}}"
curl -s localhost:3000/api/v1/extensions 2>/dev/null | grep -o "nexus.3d.faceavatar" | head -1 \
  && echo "FACEAVATAR LIVE" || echo "faceavatar not in catalog yet"
