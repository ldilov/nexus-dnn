#!/usr/bin/env bash
# FaceAvatar spike Stage B6: locate the splat artifact + inspect the save logic. -> stageB6.log.
set -x
WS=/data/_spike/arc2avatar
exec > "$WS/stageB6.log" 2>&1
echo "=== STAGE B6 START $(date -u +%FT%TZ) ==="
cd "$WS/repo"
echo "=== all .ply under subjects (unbounded) ==="
find subjects -type f -name "*.ply" -printf "%p %s bytes\n" 2>/dev/null
echo "=== subjects/spike tree ==="
find subjects/spike -maxdepth 6 2>/dev/null | head -60
echo "=== save logic in train.py ==="
grep -nE "save|saving_iterations|point_cloud|save_ply|\.ply|scene\.save|gaussians\.save|capture" train.py 2>/dev/null | head -40
echo "=== save_iterations defaults in arguments ==="
grep -rnE "save_iterations|saving_iterations|save_ply|\.ply|point_cloud" arguments scene 2>/dev/null | head -30
echo "=== STAGE B6 END $(date -u +%FT%TZ) ==="
