#!/usr/bin/env bash
# Live end-to-end verify: drop a test face into faceavatar's workspace, POST
# generate/start, poll the job to completion. First run self-downloads models + SD.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
WS=/data/extensions/nexus.3d.faceavatar/workspace
EXT=nexus.3d.faceavatar
docker exec nexusdnn bash -lc "mkdir -p $WS && cp /data/_spike/arc2avatar/repo/subjects/spike/face.jpg $WS/face.jpg && ls -la $WS/face.jpg"
RESP=$(docker exec nexusdnn curl -s -X POST -H 'content-type: application/json' \
  -d '{"image":"face.jpg","params":{"arc_iters":400,"residency":"balanced"}}' \
  "localhost:3000/api/v1/extensions/$EXT/generate/start")
echo "start resp: $RESP"
JOB=$(echo "$RESP" | grep -o '"jobId":"[^"]*"' | cut -d'"' -f4)
echo "job: $JOB"
[ -n "$JOB" ] || { echo "no jobId — start failed"; exit 1; }
for i in $(seq 1 45); do
  J=$(docker exec nexusdnn curl -s "localhost:3000/api/v1/extensions/$EXT/generate/jobs/$JOB")
  ST=$(echo "$J" | grep -o '"status":"[^"]*"' | head -1)
  echo "[poll $i ~$((i*30))s] $ST"
  if echo "$J" | grep -qiE '"status":"(completed|failed)"'; then
    echo "=== final job ==="; echo "$J" | tr ',' '\n' | grep -iE 'status|glb|mesh|error|bytes|output' | head -20
    break
  fi
  sleep 30
done
echo "=== output GLBs in workspace ==="
docker exec nexusdnn bash -lc "find $WS/meshes -name '*.glb' -printf '%p %s bytes\n' 2>/dev/null | tail -5"
