#!/usr/bin/env bash
# Boot :faceavatar-rc in a throwaway volume-less container on :3001 (no nexusdata
# contention), confirm the host boots + faceavatar registers, then tear down.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
docker rm -f faceavatar-rc-test >/dev/null 2>&1 || true
docker run -d --name faceavatar-rc-test --device nvidia.com/gpu=all -p 3001:3000 \
  ldilov/nexusdnn:faceavatar-rc >/dev/null
up=""
for i in $(seq 1 30); do
  if curl -sf localhost:3001/ >/dev/null 2>&1; then up="yes"; echo "host up after ~$((i*5))s"; break; fi
  sleep 5
done
[ -n "$up" ] || echo "host did NOT come up in 150s"
echo "=== extension catalog probes ==="
for path in /api/v1/extensions /api/host/extensions /api/v1/extensions/catalog; do
  body="$(curl -s "localhost:3001$path" 2>/dev/null)"
  if echo "$body" | grep -q "faceavatar"; then
    echo "FACEAVATAR REGISTERED via $path"
    echo "$body" | tr ',' '\n' | grep -iE "faceavatar|name|status" | head -8
    break
  fi
done
echo "=== container logs (faceavatar / errors) ==="
docker logs --tail 60 faceavatar-rc-test 2>&1 | grep -iE "faceavatar|registr|listen|started|panic|error" | tail -20
docker rm -f faceavatar-rc-test >/dev/null 2>&1 || true
echo "=== temp container removed ==="
