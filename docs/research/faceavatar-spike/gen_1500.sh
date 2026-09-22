#!/usr/bin/env bash
# Generate an identity head at the new 1500-iter default, poll, stage the GLB for pull.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
EXT=nexus.3d.faceavatar
RESP=$(docker exec nexusdnn curl -s -X POST -H 'content-type: application/json' \
  -d '{"image":"face.jpg","params":{"arc_iters":1500}}' \
  "localhost:3000/api/v1/extensions/$EXT/generate/start")
JOB=$(echo "$RESP" | grep -o '"jobId":"[^"]*"' | cut -d'"' -f4)
echo "job $JOB"
for i in $(seq 1 70); do
  J=$(docker exec nexusdnn curl -s "localhost:3000/api/v1/extensions/$EXT/generate/jobs/$JOB")
  ST=$(echo "$J" | grep -o '"status":"[^"]*"' | head -1)
  echo "[$i ~$((i*20))s] $ST"
  echo "$J" | grep -qiE '"status":"(succeeded|failed)"' && break
  sleep 20
done
LATEST=$(docker exec nexusdnn bash -lc "ls -dt /data/extensions/$EXT/workspace/meshes/*/ | head -1" | tr -d '\r')
docker exec nexusdnn cp "${LATEST}out.glb" /tmp/gen1500.glb
docker cp nexusdnn:/tmp/gen1500.glb /tmp/gen1500.glb
ls -la /tmp/gen1500.glb
