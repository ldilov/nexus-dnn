import type { OutputSpec, StudioState } from "./types";

const BASE_WIDTH = 1536;
const BASE_HEIGHT = 896;
const BASE_OUTPUT_FPS = 24;
const TARGET_HEIGHTS = { "1080p": 1080, "1440p": 1440, "2160p": 2160 } as const;
const BITS_PER_PIXEL = 0.1;

function evenWidthFor(height: number): number {
  return Math.round((height * BASE_WIDTH) / BASE_HEIGHT / 2) * 2;
}

export function computeOutputSpec(
  s: Pick<StudioState, "rife" | "outputFps" | "upscale" | "upscaleTarget">,
): OutputSpec {
  const height = s.upscale ? TARGET_HEIGHTS[s.upscaleTarget] : BASE_HEIGHT;
  const width = s.upscale ? evenWidthFor(height) : BASE_WIDTH;
  const fps = s.rife ? s.outputFps : BASE_OUTPUT_FPS;
  return { width, height, fps, label: `${width}x${height} @ ${fps} fps` };
}

export function estimateFileSizeMb(
  spec: { width: number; height: number; fps: number },
  seconds: number,
): number {
  if (seconds <= 0) return 0;
  const bits = spec.width * spec.height * spec.fps * BITS_PER_PIXEL * seconds;
  return Math.round((bits / 8 / 1e6) * 10) / 10;
}
