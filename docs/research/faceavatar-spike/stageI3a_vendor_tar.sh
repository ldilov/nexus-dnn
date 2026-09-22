#!/usr/bin/env bash
# FaceAvatar integration I3a: tar the patched Arc2Avatar source subset (code + configs
# + FLAME templates + mean_face init) for vendoring; exclude weights/.git/build. -> stageI3a.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageI3a.log" 2>&1
echo "=== STAGE I3a START $(date -u +%FT%TZ) ==="
cd "$WS/repo"
tar czf "$WS/faceavatar_vendor.tgz" \
  --exclude='.git' --exclude='submodules' --exclude='models' \
  --exclude='subjects' --exclude='__pycache__' --exclude='*.egg-info' \
  --exclude='build' --exclude='*.mp4' \
  .
echo "=== tarball ==="
ls -la "$WS/faceavatar_vendor.tgz"
echo "=== contents (top dirs) ==="
tar tzf "$WS/faceavatar_vendor.tgz" | sed 's#/.*##' | sort -u | head -40
echo "=== STAGE I3a END $(date -u +%FT%TZ) ==="
