#!/usr/bin/env bash
# Check faceavatar package_set install progress on the live nexusdnn container.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
V=/data/extensions/nexus.3d.faceavatar/runtime/packages/.venv
echo "=== uv sync running? ==="
docker exec nexusdnn bash -lc 'pgrep -af uv | grep -i sync || echo "no uv sync process"'
echo "=== key packages installed in venv ==="
docker exec nexusdnn bash -lc "ls $V/lib/python3.12/site-packages 2>/dev/null | grep -iE 'torch|diff_gaussian|simple_knn|diffusers|transformers|insightface|peft|trimesh|onnxruntime' | sort | uniq" || echo "(site-packages not readable)"
echo "=== install log tail ==="
docker logs --tail 150 nexusdnn 2>&1 | grep -iE 'faceavatar|uv sync|package_set|Installed [0-9]|Resolved [0-9]|step: (enter|done|fail)|error|Failed' | tail -22
