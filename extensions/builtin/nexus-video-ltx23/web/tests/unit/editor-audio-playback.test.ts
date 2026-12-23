import { describe, expect, it, vi } from "vitest";
import {
  AudioPlaybackController,
  audioPlaybackTarget,
  audioPlaybackUrl,
  shouldSeekAudio,
} from "../../src/editor/audio_playback";
import { rational } from "../../src/editor/time";
import type { Asset, AudioClip } from "../../src/editor/types";

const clip: AudioClip = {
  id: "sound",
  asset_id: "source",
  start_frame: 30,
  source_start: rational(3, 2),
  frame_count: 90,
  muted: false,
};

function deferred() {
  let resolve = () => {};
  let reject = (_failure: unknown) => {};
  const promise = new Promise<void>((accept, fail) => {
    resolve = accept;
    reject = fail;
  });
  return { promise, resolve, reject };
}

class AudioElement extends EventTarget {
  currentTime = 0;
  playbackRate = 1;
  paused = true;
  readyState = 1;
  error: { code: number; message: string } | null = null;
  playResult = Promise.resolve();
  play = vi.fn(() => {
    this.paused = false;
    return this.playResult;
  });
  pause = vi.fn(() => {
    this.paused = true;
  });
}

describe("audio playback timing", () => {
  it("plays ready audio-bearing video sources and dedicated audio sources", () => {
    const asset: Asset = {
      id: "source",
      name: "Source",
      deployment_id: null,
      sha256: "hash",
      status: "ready",
      duration: rational(10),
      width: 1920,
      height: 1080,
      fps: rational(30),
      has_audio: true,
      audio_stream_index: 1,
      origin_run_id: null,
      error: null,
      media_url: "/video-proxy",
    };
    const mediaUrl = (source: Asset) => `scoped:${source.media_url}`;
    expect(audioPlaybackUrl(asset, mediaUrl)).toBe("scoped:/video-proxy");
    expect(audioPlaybackUrl({ ...asset, kind: "audio" }, mediaUrl)).toBe("scoped:/video-proxy");
    expect(audioPlaybackUrl({ ...asset, has_audio: false }, mediaUrl)).toBeUndefined();
    expect(audioPlaybackUrl({ ...asset, status: "processing" }, mediaUrl)).toBeUndefined();
    expect(audioPlaybackUrl(undefined, mediaUrl)).toBeUndefined();
  });

  it("maps project frames into normal-speed source time at fractional fps", () => {
    const target = audioPlaybackTarget(clip, rational(30000, 1001), 60, 200, true);
    expect(target.seconds).toBeCloseTo(2.501, 10);
    expect(target.playing).toBe(true);
  });

  it("uses half-open sound bounds and stops at the video endpoint", () => {
    const target = (frame: number, videoEnd = 200) =>
      audioPlaybackTarget(clip, rational(30), frame, videoEnd, true);
    expect(target(29).playing).toBe(false);
    expect(target(30).playing).toBe(true);
    expect(target(119).playing).toBe(true);
    expect(target(120).playing).toBe(false);
    expect(target(80, 80).playing).toBe(false);
    expect(target(30, 0).playing).toBe(false);
  });

  it("keeps paused and muted clips silent while preserving the seek target", () => {
    const paused = audioPlaybackTarget(clip, rational(30), 60, 200, false);
    const muted = audioPlaybackTarget({ ...clip, muted: true }, rational(30), 60, 200, true);
    expect(paused).toEqual({ seconds: 2.5, playing: false });
    expect(muted).toEqual(paused);
    expect(audioPlaybackTarget(clip, rational(30), 0, 200, false).seconds).toBe(1.5);
    expect(audioPlaybackTarget(clip, rational(30), 200, 200, false).seconds).toBe(4.5);
  });

  it("tolerates frame-clock jitter during playback but seeks precisely while paused", () => {
    expect(shouldSeekAudio(2.45, 2.5, true)).toBe(false);
    expect(shouldSeekAudio(2.3, 2.5, true)).toBe(true);
    expect(shouldSeekAudio(2.45, 2.5, false)).toBe(true);
    expect(shouldSeekAudio(2.499, 2.5, false)).toBe(false);
  });
});

describe("audio playback lifecycle", () => {
  it("does not restart or seek sound on every project frame", async () => {
    const element = new AudioElement();
    const controller = new AudioPlaybackController(element, vi.fn());
    controller.update({ seconds: 1.5, playing: true });
    await Promise.resolve();
    element.currentTime = 1.54;
    controller.update({ seconds: 1.5333, playing: true });
    expect(element.play).toHaveBeenCalledTimes(1);
    expect(element.currentTime).toBe(1.54);
    expect(element.playbackRate).toBe(1);
    controller.dispose();
  });

  it("waits for metadata and seeks to the latest paused frame", () => {
    const element = new AudioElement();
    element.readyState = 0;
    const controller = new AudioPlaybackController(element, vi.fn());
    controller.update({ seconds: 2, playing: true });
    controller.update({ seconds: 3, playing: false });
    expect(element.play).not.toHaveBeenCalled();
    element.readyState = 1;
    element.dispatchEvent(new Event("loadedmetadata"));
    expect(element.currentTime).toBe(3);
    expect(element.paused).toBe(true);
    expect(element.play).not.toHaveBeenCalled();
    controller.dispose();
  });

  it("pauses immediately and again if an earlier play resolves after pause", async () => {
    const element = new AudioElement();
    const play = deferred();
    element.playResult = play.promise;
    const controller = new AudioPlaybackController(element, vi.fn());
    controller.update({ seconds: 2, playing: true });
    controller.update({ seconds: 3, playing: false });
    expect(element.currentTime).toBe(3);
    expect(element.paused).toBe(true);
    element.paused = false;
    play.resolve();
    await Promise.resolve();
    expect(element.paused).toBe(true);
    controller.dispose();
  });

  it("does not let an obsolete play result interrupt a later resume", async () => {
    const element = new AudioElement();
    const oldPlay = deferred();
    element.playResult = oldPlay.promise;
    const controller = new AudioPlaybackController(element, vi.fn());
    controller.update({ seconds: 2, playing: true });
    controller.update({ seconds: 2, playing: false });
    element.playResult = Promise.resolve();
    controller.update({ seconds: 2, playing: true });
    await Promise.resolve();
    oldPlay.resolve();
    await Promise.resolve();
    expect(element.paused).toBe(false);
    expect(element.play).toHaveBeenCalledTimes(2);
    controller.dispose();
  });

  it("invalidates playback and seeks precisely when the document changes", async () => {
    const element = new AudioElement();
    const controller = new AudioPlaybackController(element, vi.fn());
    controller.update({ seconds: 2, playing: true }, {});
    await Promise.resolve();
    controller.update({ seconds: 2.05, playing: true }, {});
    expect(element.currentTime).toBe(2.05);
    expect(element.play).toHaveBeenCalledTimes(2);
    controller.dispose();
  });

  it("surfaces a current play rejection and pauses sound", async () => {
    const element = new AudioElement();
    const play = deferred();
    element.playResult = play.promise;
    const report = vi.fn();
    const controller = new AudioPlaybackController(element, report);
    controller.update({ seconds: 2, playing: true });
    play.reject(new Error("Playback denied"));
    await Promise.resolve();
    expect(element.paused).toBe(true);
    expect(report).toHaveBeenCalledWith(expect.stringContaining("Playback denied"));
    controller.dispose();
  });

  it("handles expected abort rejections after pause without reporting a false failure", async () => {
    const element = new AudioElement();
    const play = deferred();
    element.playResult = play.promise;
    const report = vi.fn();
    const controller = new AudioPlaybackController(element, report);
    controller.update({ seconds: 2, playing: true });
    controller.update({ seconds: 2, playing: false });
    play.reject(new Error("Playback interrupted by pause"));
    await Promise.resolve();
    expect(report).not.toHaveBeenCalled();
    controller.dispose();
  });

  it("disposes listeners and prevents late play completion from escaping cleanup", async () => {
    const element = new AudioElement();
    const play = deferred();
    element.playResult = play.promise;
    const report = vi.fn();
    const controller = new AudioPlaybackController(element, report);
    controller.update({ seconds: 2, playing: true });
    controller.dispose();
    element.currentTime = 5;
    element.paused = false;
    element.dispatchEvent(new Event("loadedmetadata"));
    element.dispatchEvent(new Event("error"));
    play.resolve();
    await Promise.resolve();
    expect(element.currentTime).toBe(5);
    expect(element.paused).toBe(true);
    expect(report).not.toHaveBeenCalled();
  });

  it("surfaces metadata seek failures and browser media errors", () => {
    const element = new AudioElement();
    const report = vi.fn();
    const controller = new AudioPlaybackController(element, report);
    Object.defineProperty(element, "currentTime", {
      get: () => 0,
      set: () => {
        throw new Error("Source is not seekable");
      },
    });
    controller.update({ seconds: 2, playing: true });
    expect(report).toHaveBeenCalledWith(expect.stringContaining("Source is not seekable"));
    expect(element.paused).toBe(true);
    controller.dispose();

    const broken = new AudioElement();
    broken.error = { code: 3, message: "Decode failed" };
    const next = new AudioPlaybackController(broken, report);
    broken.dispatchEvent(new Event("error"));
    expect(report).toHaveBeenLastCalledWith(expect.stringContaining("Decode failed"));
    next.dispose();
  });
});
