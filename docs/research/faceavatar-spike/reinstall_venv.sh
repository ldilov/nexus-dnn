#!/usr/bin/env bash
# Swap wiped the venv's container-local uv python; the pkgs probe only checks the .venv
# dir, so it skips re-provision. Delete the stale venv, trigger reinstall, poll python.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
EXT=nexus.3d.faceavatar
VENV=/data/extensions/$EXT/runtime/packages/.venv
docker exec nexusdnn rm -rf "$VENV" && echo "removed stale venv"
echo "=== trigger reinstall ==="
docker exec nexusdnn curl -s -m 30 -X POST "localhost:3000/api/v1/extensions/$EXT/install" -w '\nHTTP:%{http_code}'
echo
echo "=== poll venv python (uv cache on /data -> fast re-sync) ==="
for i in $(seq 1 40); do
  if docker exec nexusdnn test -x "$VENV/bin/python" && docker exec nexusdnn "$VENV/bin/python" -c "import torch, diff_gaussian_rasterization" 2>/dev/null; then
    echo "[poll $i ~$((i*15))s] PYTHON-OK + torch/rasterizer import OK"; break
  fi
  echo "[poll $i ~$((i*15))s] not ready"; sleep 15
done
docker logs --tail 40 nexusdnn 2>&1 | grep -iE 'faceavatar.*(pkgs|Installed [0-9]|reconcile|step: (done|fail))' | tail -8
