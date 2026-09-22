#!/usr/bin/env bash
# Verify the raised upload limit: POST a 40 MB file (over the old 32 MB cap) to
# faceavatar /uploads and expect a {"ref":...} instead of ERR_CONNECTION_ABORTED.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
docker exec nexusdnn bash -lc 'head -c 40000000 /dev/urandom > /tmp/big.glb && ls -la /tmp/big.glb'
RESP=$(docker exec nexusdnn curl -s -m 60 -w '\nHTTP:%{http_code}' \
  -F 'file=@/tmp/big.glb;filename=test.glb' \
  localhost:3000/api/v1/extensions/nexus.3d.faceavatar/uploads)
echo "upload resp: $RESP"
docker exec nexusdnn rm -f /tmp/big.glb
