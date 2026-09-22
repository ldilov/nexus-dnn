#!/usr/bin/env bash
# Remove spike test artifacts (containers, redundant tag, /data/_spike scratch).
# Keeps dgx-fix63 (rollback) + dgx-fix64 (live). Wheels already harvested to the repo.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
echo "=== remove spike containers ==="
docker ps -aq --filter name=faceavatar-spike | xargs -r docker rm -f
docker ps -aq --filter name=spike | xargs -r docker rm -f
echo "=== untag redundant faceavatar-rc (same image as dgx-fix64) ==="
docker rmi ldilov/nexusdnn:faceavatar-rc 2>/dev/null || true
echo "=== reclaim /data/_spike scratch ==="
docker exec nexusdnn bash -lc 'du -sh /data/_spike 2>/dev/null; rm -rf /data/_spike && echo removed-_spike'
echo "=== final state ==="
docker ps --filter name=nexusdnn --format "{{.Names}} {{.Status}} {{.Image}}"
echo "--- images ---"; docker images ldilov/nexusdnn --format "{{.Tag}}" | sort
echo "--- live out.glb ---"; docker exec nexusdnn bash -lc "find /data/extensions/nexus.3d.faceavatar/workspace/meshes -name out.glb -printf '%p %s bytes\n' | tail -3"
