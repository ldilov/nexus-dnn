import { add, div, number, rational } from "./time";
import type { Asset, AudioClip, Rational } from "./types";

export type AudioPlaybackTarget = { seconds: number; playing: boolean };
export function audioPlaybackUrl(
  asset: Asset | undefined,
  mediaUrl: (asset: Asset) => string,
): string | undefined {
  return asset?.status === "ready" && asset.has_audio ? mediaUrl(asset) : undefined;
}

type AudioElement = {
  currentTime: number;
  playbackRate: number;
  readonly paused: boolean;
  readonly readyState: number;
  readonly error: { code: number; message: string } | null;
  play: () => Promise<void>;
  pause: () => void;
  addEventListener: (type: string, listener: () => void) => void;
  removeEventListener: (type: string, listener: () => void) => void;
};

export function audioPlaybackTarget(
  clip: AudioClip,
  fps: Rational,
  frame: number,
  videoFrames: number,
  playing: boolean,
): AudioPlaybackTarget {
  const local = Math.max(0, Math.min(clip.frame_count, frame - clip.start_frame));
  return {
    seconds: number(add(clip.source_start, div(rational(local), fps))),
    playing:
      playing &&
      !clip.muted &&
      frame >= clip.start_frame &&
      frame < clip.start_frame + clip.frame_count &&
      frame < videoFrames,
  };
}

export function shouldSeekAudio(current: number, desired: number, playing: boolean): boolean {
  return Math.abs(current - desired) > (playing ? 0.1 : 0.002);
}

export class AudioPlaybackController {
  private target: AudioPlaybackTarget | null = null;
  private scope: object | undefined;
  private generation = 0;
  private pending: number | null = null;
  private disposed = false;
  private failed = false;
  private readonly metadata = () => this.synchronize(true);
  private readonly mediaError = () => {
    const error = this.element.error;
    this.fail(error?.message || `Browser media error ${error?.code ?? "unknown"}`);
  };

  constructor(
    private readonly element: AudioElement,
    private readonly onError: (message: string) => void,
  ) {
    element.addEventListener("loadedmetadata", this.metadata);
    element.addEventListener("error", this.mediaError);
  }

  update(target: AudioPlaybackTarget, scope?: object) {
    if (this.disposed) return;
    const previous = this.target;
    const scopeChanged = scope !== this.scope;
    if (scopeChanged) {
      this.stop();
      this.failed = false;
      this.scope = scope;
    }
    this.target = target;
    if (!target.playing) {
      if (previous?.playing || this.pending !== null || !this.element.paused) this.stop();
      this.failed = false;
    }
    this.synchronize(scopeChanged || !previous?.playing);
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.element.removeEventListener("loadedmetadata", this.metadata);
    this.element.removeEventListener("error", this.mediaError);
    this.stop();
  }

  private stop() {
    this.generation++;
    this.pending = null;
    this.element.pause();
  }

  private fail(failure: unknown) {
    if (this.disposed || this.failed) return;
    this.failed = true;
    this.stop();
    const detail = failure instanceof Error ? failure.message : String(failure);
    this.onError(`Sound playback failed: ${detail}`);
  }

  private synchronize(forceSeek = false) {
    const target = this.target;
    if (this.disposed || this.failed || !target || this.element.readyState < 1) return;
    try {
      if (shouldSeekAudio(this.element.currentTime, target.seconds, target.playing && !forceSeek)) {
        this.element.currentTime = target.seconds;
      }
      this.element.playbackRate = 1;
    } catch (failure) {
      this.fail(failure);
      return;
    }
    if (!target.playing) {
      this.element.pause();
      return;
    }
    if (!this.element.paused || this.pending !== null) return;
    const request = ++this.generation;
    this.pending = request;
    try {
      void this.element.play().then(
        () => {
          if (this.pending === request) this.pending = null;
          if (this.disposed || this.failed || !this.target?.playing) this.element.pause();
        },
        (failure: unknown) => {
          if (this.pending === request) this.pending = null;
          if (this.generation === request && this.target?.playing) this.fail(failure);
        },
      );
    } catch (failure) {
      this.fail(failure);
    }
  }
}
