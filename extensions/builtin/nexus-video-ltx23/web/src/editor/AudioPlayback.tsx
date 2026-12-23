import { useEffect, useRef } from "react";
import { AudioPlaybackController, audioPlaybackTarget, audioPlaybackUrl } from "./audio_playback";
import { totalFrames } from "./model";
import type { Asset, AudioClip, EditorDocument } from "./types";

type Props = {
  document: EditorDocument;
  assets: Asset[];
  frame: number;
  playing: boolean;
  mediaUrl: (asset: Asset) => string;
  onError: (message: string) => void;
};

function SoundPlayback({
  document: doc,
  clip,
  asset,
  frame,
  playing,
  url,
  onError,
}: Omit<Props, "assets" | "mediaUrl"> & {
  clip: AudioClip;
  asset: Asset | undefined;
  url: string | undefined;
}) {
  const audio = useRef<HTMLAudioElement>(null);
  const controller = useRef<AudioPlaybackController | null>(null);
  const report = useRef(onError);
  const unavailable = useRef(false);
  report.current = onError;
  const target = audioPlaybackTarget(clip, doc.canvas.fps, frame, totalFrames(doc), playing);

  useEffect(() => {
    const element = audio.current;
    if (!element || !url) return;
    const playback = new AudioPlaybackController(element, (message) => report.current(message));
    controller.current = playback;
    return () => {
      controller.current = null;
      playback.dispose();
    };
  }, [url]);

  useEffect(() => {
    controller.current?.update(target, doc);
    if (!target.playing) unavailable.current = false;
    else if (!url && !unavailable.current) {
      unavailable.current = true;
      report.current(`Sound "${asset?.name ?? clip.asset_id}" is unavailable for playback.`);
    }
  });

  return url ? (
    <audio key={url} ref={audio} src={url} hidden preload="auto" muted={clip.muted} />
  ) : null;
}

export function AudioPlayback({ document: doc, assets, frame, playing, mediaUrl, onError }: Props) {
  return (doc.audio_clips ?? []).slice(0, 32).map((clip) => {
    const asset = assets.find((value) => value.id === clip.asset_id);
    const url = audioPlaybackUrl(asset, mediaUrl);
    return (
      <SoundPlayback
        key={clip.id}
        document={doc}
        clip={clip}
        asset={asset}
        frame={frame}
        playing={playing}
        url={url}
        onError={onError}
      />
    );
  });
}
