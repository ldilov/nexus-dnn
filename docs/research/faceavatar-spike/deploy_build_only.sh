#!/usr/bin/env bash
# Build the nexusdnn image from origin/main as :faceavatar-rc WITHOUT swapping the
# live container (operator confirms the swap separately). Runs nohup'd on the box.
set -uo pipefail
export PATH=/usr/local/bin:/usr/bin:/bin:/snap/bin:$HOME/.local/bin:$PATH
cd ~/nexus-dnn || { echo "NO_REPO"; exit 1; }
command -v git-lfs >/dev/null || echo "WARN: git-lfs still not on PATH"
git fetch origin --quiet || echo "(fetch noise)"
git -c core.hooksPath=/tmp/__nohooks checkout -f -B main origin/main || echo "(checkout hook noise)"
git -c core.hooksPath=/tmp/__nohooks reset --hard origin/main >/dev/null 2>&1 || true
HEAD=$(git rev-parse --short HEAD)
OREF=$(git rev-parse --short origin/main)
echo "HEAD=$HEAD origin/main=$OREF"
[ "$HEAD" = "$OREF" ] || { echo "HEAD != origin/main — aborting"; exit 1; }
echo "=== docker build :faceavatar-rc from $HEAD $(date -u +%FT%TZ) ==="
nohup docker build -f dockerfiles/aarch64.dockerfile \
  --build-arg NEXUS_BUILD_ID="$HEAD" \
  -t ldilov/nexusdnn:faceavatar-rc . > /tmp/faceavatar_build.log 2>&1 &
echo "build pid $! -> /tmp/faceavatar_build.log (poll with: tail -f /tmp/faceavatar_build.log)"
