import { useEffect, useRef, useState } from "react";
import { AudioPlayback } from "./AudioPlayback";
import { Action, Numeric } from "./controls";
import * as s from "./editor.css";
import { atFrame, clipEnd, evaluate, sourceAt, totalFrames } from "./model";
import { exportSubtitles } from "./subtitles";
import type { EditorCommand } from "./shortcuts";
import { compare, floor, frameLabel, mul, number, rational } from "./time";
import type { Asset, EditorDocument } from "./types";

export function Preview({
  document: doc,
  assets,
  frame,
  setFrame,
  playing,
  setPlaying,
  togglePlayback,
  first,
  previous,
  next,
  available,
  mediaUrl,
}: {
  document: EditorDocument;
  assets: Asset[];
  frame: number;
  setFrame: (frame: number) => void;
  playing: boolean;
  setPlaying: (value: boolean) => void;
  togglePlayback: () => void;
  first: () => void;
  previous: () => void;
  next: () => void;
  available: Record<EditorCommand, boolean>;
  mediaUrl: (asset: Asset) => string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const stage = useRef<HTMLElement>(null);
  const [stageWidth, setStageWidth] = useState(640);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [videoRunning, setVideoRunning] = useState<string | null>(null);
  const active = atFrame(doc, frame);
  const clip = active?.clip;
  const asset = assets.find((value) => value.id === clip?.asset_id);
  const source = clip && active ? sourceAt(clip, active.local, doc.canvas.fps) : null;
  const count = totalFrames(doc);
  const frameRef = useRef(frame);
  frameRef.current = frame;
  const [trackUrl, setTrackUrl] = useState<string | undefined>();
  useEffect(() => {
    if (!clip || !asset) {
      setTrackUrl(undefined);
      return;
    }
    const captionDoc = {
      ...doc,
      clips: [
        {
          ...clip,
          source_start: rational(0),
          speed: rational(1),
          frame_count: floor(mul(asset.duration, doc.canvas.fps)),
        },
      ],
    };
    const url = URL.createObjectURL(
      new Blob([exportSubtitles(captionDoc, "vtt")], { type: "text/vtt" }),
    );
    setTrackUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [clip, asset, doc]);
  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setStageWidth(entry.contentRect.width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const element = video.current;
    if (!element || !clip || !asset) return;
    if (!playing) {
      element.pause();
      return;
    }
    const from = atFrame(doc, frameRef.current);
    if (!from || from.clip.id !== clip.id) return;
    const start = from.start;
    const end = number(clipEnd(clip, doc.canvas.fps));
    const desired = number(sourceAt(clip, from.local, doc.canvas.fps));
    let animation = 0;
    let finished = false;
    function advance() {
      if (finished) return;
      finished = true;
      element?.pause();
      const next = start + (clip?.frame_count ?? 0);
      if (next >= count) {
        setFrame(Math.max(0, count - 1));
        setPlaying(false);
      } else setFrame(next);
    }
    function tick() {
      if (finished || !element || !clip) return;
      if (element.currentTime >= end - 0.000001 || element.ended) {
        advance();
        return;
      }
      const local = Math.floor(
        ((element.currentTime - number(clip.source_start)) / number(clip.speed)) *
          number(doc.canvas.fps) +
          0.000001,
      );
      setFrame(start + Math.max(0, Math.min(clip.frame_count - 1, local)));
      animation = requestAnimationFrame(tick);
    }
    function startPlayback() {
      if (!element) return;
      if (Math.abs(element.currentTime - desired) > 0.002) element.currentTime = desired;
      element.playbackRate = number(clip?.speed ?? rational(1));
      void element.play().catch((failure: unknown) => {
        if (!finished) {
          setPlaying(false);
          setMediaError(String(failure));
        }
      });
      animation = requestAnimationFrame(tick);
    }
    if (element.readyState >= 1) startPlayback();
    else element.addEventListener("loadedmetadata", startPlayback, { once: true });
    element.addEventListener("ended", advance);
    return () => {
      finished = true;
      cancelAnimationFrame(animation);
      element.removeEventListener("loadedmetadata", startPlayback);
      element.removeEventListener("ended", advance);
      element.pause();
    };
  }, [playing, count, doc, clip, asset, setFrame, setPlaying]);
  useEffect(() => {
    const element = video.current;
    if (!element || !source || !clip || playing) return;
    const seconds = number(source);
    const sync = () => {
      if (Math.abs(element.currentTime - seconds) > 0.002) {
        element.currentTime = seconds;
      }
      element.playbackRate = number(clip.speed);
      element.pause();
    };
    if (element.readyState >= 1) sync();
    element.addEventListener("loadedmetadata", sync);
    return () => element.removeEventListener("loadedmetadata", sync);
  }, [source, clip, playing]);
  const values = (property: Parameters<typeof evaluate>[1]) =>
    clip && source ? evaluate(clip, property, source) : 1;
  const ratio = doc.canvas.width / doc.canvas.height;
  const height = stageWidth / ratio;
  let width = stageWidth;
  let videoHeight = height;
  let left = 0;
  let top = 0;
  if (asset && clip) {
    const scale =
      (clip.fit === "fit"
        ? Math.min(stageWidth / asset.width, height / asset.height)
        : Math.max(stageWidth / asset.width, height / asset.height)) * values("zoom");
    width = asset.width * scale;
    videoHeight = asset.height * scale;
    left = (stageWidth - width) * (width > stageWidth ? values("x") : 0.5);
    top = (height - videoHeight) * (videoHeight > height ? values("y") : 0.5);
  }
  const captions =
    clip && source
      ? clip.captions.filter(
          (cue) => compare(source, cue.start) >= 0 && compare(source, cue.end) < 0,
        )
      : [];
  return (
    <div className={s.previewColumn}>
      <section
        ref={stage}
        className={s.preview}
        style={{ aspectRatio: String(ratio) }}
        aria-label="Interactive video preview"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: This region accepts playback keyboard commands.
        tabIndex={0}
        data-editor-shortcuts="surface"
        onPointerDown={(event) => event.currentTarget.focus({ preventScroll: true })}
      >
        {asset && clip ? (
          <video
            key={asset.id}
            ref={video}
            className={s.video}
            src={mediaUrl(asset)}
            playsInline
            muted={clip.muted ?? false}
            onPlaying={() => setVideoRunning(clip.id)}
            onWaiting={() => setVideoRunning(null)}
            onSeeking={() => setVideoRunning(null)}
            onSeeked={(event) => {
              if (!event.currentTarget.paused && event.currentTarget.readyState >= 3)
                setVideoRunning(clip.id);
            }}
            onPause={() => setVideoRunning(null)}
            onEnded={() => setVideoRunning(null)}
            preload="metadata"
            style={{
              width,
              height: videoHeight,
              left,
              top,
              opacity: values("opacity"),
              filter: `brightness(${2 ** values("exposure")}) contrast(${values("contrast")}) saturate(${values("saturation")})`,
            }}
            onLoadedMetadata={() => setMediaError(null)}
            onError={() => {
              setPlaying(false);
              setMediaError(
                "Browser playback failed. Use Render preview to inspect the server-rendered result.",
              );
            }}
          >
            <track kind="captions" src={trackUrl} srcLang="und" label="Editable captions" />
          </video>
        ) : (
          <div className={s.empty}>
            Your canvas is ready.
            <br />
            Import footage, then add it to the timeline.
          </div>
        )}
        {captions.length > 0 && (
          <div
            className={s.caption}
            style={{
              fontSize: (doc.caption_style.size * stageWidth) / doc.canvas.width,
              color: doc.caption_style.color,
              textShadow: doc.caption_style.outline
                ? "1px 1px 2px #000, -1px -1px 2px #000, 1px -1px 2px #000, -1px 1px 2px #000"
                : undefined,
              background: doc.caption_style.background ? "rgba(0,0,0,.65)" : "transparent",
              ...(doc.caption_style.position === "bottom"
                ? { bottom: "7%" }
                : doc.caption_style.position === "top"
                  ? { top: "7%" }
                  : { top: "50%", transform: "translateY(-50%)" }),
            }}
          >
            {captions.map((cue) => cue.text).join("\n")}
          </div>
        )}
      </section>
      <AudioPlayback
        document={doc}
        assets={assets}
        frame={frame}
        playing={playing && videoRunning === clip?.id}
        mediaUrl={mediaUrl}
        onError={(message) => {
          setPlaying(false);
          setMediaError(message);
        }}
      />
      {mediaError && (
        <div className={s.notice} role="alert">
          {mediaError}
        </div>
      )}
      <div className={s.transport}>
        <Action
          icon="first_page"
          title="Go to first frame"
          shortcut="first"
          disabled={!available.first}
          onClick={first}
        />
        <Action
          icon="chevron_left"
          title="Previous frame"
          shortcut="stepBackward"
          disabled={!available.stepBackward}
          onClick={previous}
        />
        <Action
          icon={playing ? "pause" : "play_arrow"}
          title={playing ? "Pause" : "Play"}
          shortcut="togglePlayback"
          disabled={!available.togglePlayback}
          onClick={togglePlayback}
        />
        <Action
          icon="chevron_right"
          title="Next frame"
          shortcut="stepForward"
          disabled={!available.stepForward}
          onClick={next}
        />
        <span className={s.mono}>
          {frameLabel(frame, doc.canvas.fps)} / {frameLabel(count, doc.canvas.fps)}
        </span>
        <Numeric
          label="Frame"
          value={frame}
          min={0}
          max={Math.max(0, count - 1)}
          onCommit={(text) => {
            setPlaying(false);
            setFrame(Math.max(0, Math.min(count - 1, Math.round(Number(text) || 0))));
          }}
        />
      </div>
      <input
        className={s.range}
        type="range"
        aria-label="Timeline playhead"
        min={0}
        max={Math.max(0, count - 1)}
        step={1}
        value={frame}
        onChange={(event) => {
          setPlaying(false);
          setFrame(Number(event.target.value));
        }}
        disabled={!count}
      />
      <p className={s.small}>
        Interactive preview. Render preview uses the export engine for authoritative color, framing
        and caption review. Sounds mix within the video duration.
      </p>
    </div>
  );
}
