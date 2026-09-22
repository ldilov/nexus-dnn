#!/usr/bin/env bash
# Stage the latest 1500-iter splat .ply for pull.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
L=$(docker exec nexusdnn bash -lc 'ls -dt /data/extensions/nexus.3d.faceavatar/workspace/meshes/*/ | head -1' | tr -d '\r')
P=$(docker exec nexusdnn bash -lc "ls ${L}_run/subjects/spike/splat/point_cloud/iteration_*/point_cloud.ply | tail -1" | tr -d '\r')
echo "ply=$P"
docker cp nexusdnn:"$P" /tmp/spike1500.ply
ls -la /tmp/spike1500.ply
