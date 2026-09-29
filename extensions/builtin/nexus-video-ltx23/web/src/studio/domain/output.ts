import { classDims, fitMismatch, isUpscaled, ratioNumber, roundEvenHalfUp } from "./delivered";
import { FRAME_PRESETS } from "./frame";
import type { FrameDims, OutputSpec, ResolvedFrame, StudioState, UpscaleTarget } from "./types";

const BASE_OUTPUT_FPS = 24;
const TARGET_SHORT_SIDE: Readonly<Record<UpscaleTarget, number>> = { "1080p": 1080, "1440p": 1440, "2160p": 2160 };
const BITS_PER_PIXEL = 0.1;
const PROFILE_D_FRAME = FRAME_PRESETS["16:9"].standard;

/** Short-side upscale class; never downscales. Mirrors worker `ltx25_post.fit_dims`. */
export function upscaleDims(frame: FrameDims, target: UpscaleTarget): FrameDims {
  const short = TARGET_SHORT_SIDE[target];
  const landscape = frame.width >= frame.height;
  const [frameShort, frameLong] = landscape ? [frame.height, frame.width] : [frame.width, frame.height];
  if (frameShort >= short) return { width: frame.width, height: frame.height };
  const long = roundEvenHalfUp((short * frameLong) / frameShort);
  return landscape ? { width: long, height: short } : { width: short, height: long };
}

/** False when the frame already meets the target's short side, so the worker skips the upscale. */
export function upscaleApplies(frame: FrameDims, target: UpscaleTarget): boolean {
  const out = upscaleDims(frame, target);
  return out.width !== frame.width || out.height !== frame.height;
}

type SpecFields = Pick<StudioState, "rife" | "outputFps" | "upscale"> & {
  upscaleTarget: UpscaleTarget;
} & Partial<Pick<StudioState, "aspect" | "customRatio" | "deliveredExact" | "exactWidth" | "exactHeight">>;

type SpecFrame = FrameDims & { aspect?: ResolvedFrame["aspect"] };

const NO_CUSTOM_RATIO = { w: 1, h: 1 };

/** Size the file is delivered at: Native, a short-side class, or the typed Exact size. */
export function deliveredDims(s: SpecFields, frame: SpecFrame): FrameDims {
  if (!s.upscale) return { width: frame.width, height: frame.height };
  if (s.deliveredExact && s.exactWidth !== undefined && s.exactHeight !== undefined) {
    return { width: s.exactWidth, height: s.exactHeight };
  }
  const ratio = ratioNumber({ aspect: s.aspect ?? "auto", customRatio: s.customRatio ?? NO_CUSTOM_RATIO }, frame);
  return ratio === null ? upscaleDims(frame, s.upscaleTarget) : classDims(ratio, TARGET_SHORT_SIDE[s.upscaleTarget]);
}

export function computeOutputSpec(s: SpecFields, frame: SpecFrame = PROFILE_D_FRAME): OutputSpec {
  const { width, height } = deliveredDims(s, frame);
  const fps = s.rife ? s.outputFps : BASE_OUTPUT_FPS;
  const render = { width: frame.width, height: frame.height };
  return {
    width,
    height,
    fps,
    label: `${width}x${height} @ ${fps} fps`,
    render,
    upscaled: isUpscaled(render, { width, height }),
    fit: fitMismatch(render, { width, height }),
  };
}

export function estimateFileSizeMb(
  spec: { width: number; height: number; fps: number },
  seconds: number,
): number {
  if (seconds <= 0) return 0;
  const bits = spec.width * spec.height * spec.fps * BITS_PER_PIXEL * seconds;
  return Math.round((bits / 8 / 1e6) * 10) / 10;
}
