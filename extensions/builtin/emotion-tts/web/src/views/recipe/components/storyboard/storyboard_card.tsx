import { memo, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";
import type { PlacedLine } from "../../lib/lines";
import { STATUS_META, type JobStatus, type Voice } from "./storyboard_data";
import {
  AUDIO_STYLE,
  BROKEN_HINT,
  brokenCardStyle,
  cardStyle,
  emotionChipStyle,
  scanStyle,
  statusDotStyle,
  statusLabelStyle,
} from "./storyboard_styles";
import * as css from "./storyboard.css";

interface StoryboardCardProps {
  line: PlacedLine;
  voice: Voice;
  isVoiceMissing: boolean;
  status: JobStatus;
  isActive: boolean;
  isPlaying: boolean;
  label: string;
  emotionText: string;
  text: string;
  previewUrl: string | null;
  onOpen: (line: PlacedLine) => void;
  onRemove: (lineId: string) => void;
  onTogglePlay: (lineId: string) => void;
  onHover: (lineId: string | null) => void;
  onFocusLine: (lineId: string | null) => void;
  onPlaybackEnded: (lineId: string) => void;
}

function frameStyle(voice: Voice, isVoiceMissing: boolean, isActive: boolean): CSSProperties {
  if (isVoiceMissing) {
    return brokenCardStyle(isActive);
  }
  return cardStyle(voice, isActive);
}

/** One cast line in the carousel. Memoised, with stable callbacks from the
 * parent, so progress on one line does not re-render the others. */
export const StoryboardCard = memo(function StoryboardCard({
  line,
  voice,
  isVoiceMissing,
  status,
  isActive,
  isPlaying,
  label,
  emotionText,
  text,
  previewUrl,
  onOpen,
  onRemove,
  onTogglePlay,
  onHover,
  onFocusLine,
  onPlaybackEnded,
}: StoryboardCardProps): JSX.Element {
  const meta = STATUS_META[status];
  let statusText = meta.label;
  if (isVoiceMissing) {
    statusText = "voice removed — recast";
  }
  const openWithKeyboard = (event: KeyboardEvent): void => {
    const isOwnKey = event.target === event.currentTarget;
    if (isOwnKey && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onOpen(line);
    }
  };
  const remove = (event: MouseEvent): void => {
    event.stopPropagation();
    onRemove(line.id);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${voice.name} ${label} — ${emotionText} — ${statusText}`}
      className={css.card}
      data-broken={isVoiceMissing}
      style={frameStyle(voice, isVoiceMissing, isActive)}
      onClick={() => onOpen(line)}
      onKeyDown={openWithKeyboard}
      onMouseEnter={() => onHover(line.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onFocusLine(line.id)}
    >
      <div className={css.cardTop}>
        <div className={css.cardVoice}>
          <span
            className="material-symbols-outlined"
            aria-hidden="true"
            style={{ fontSize: 17, color: voice.color }}
          >
            {voice.icon}
          </span>
          <span className={css.cardVoiceName}>{voice.name}</span>
        </div>
        <span className={css.cardSegLabel}>{label}</span>
      </div>
      <span className={css.cardText}>{text}</span>
      <div className={css.cardMeta}>
        <span style={emotionChipStyle(voice)}>{emotionText}</span>
        <span className={css.statusWrap}>
          <span style={statusDotStyle(meta)} />
          <span style={statusLabelStyle(meta, status)}>{meta.label}</span>
        </span>
      </div>
      {isVoiceMissing && (
        <span style={BROKEN_HINT} role="status">
          <span className="material-symbols-outlined" style={{ fontSize: 14 }} aria-hidden="true">
            error
          </span>
          voice removed — recast
        </span>
      )}
      <div className={css.cardFoot}>
        <PreviewButton
          isPlaying={isPlaying}
          canPlay={previewUrl !== null}
          onToggle={() => onTogglePlay(line.id)}
        />
        <button type="button" className={css.cardRemove} aria-label={`Remove ${label}`} onClick={remove}>
          <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
            close
          </span>
        </button>
      </div>
      {isPlaying && previewUrl !== null && (
        <>
          <audio
            src={previewUrl}
            controls
            autoPlay
            preload="auto"
            style={AUDIO_STYLE}
            onEnded={() => onPlaybackEnded(line.id)}
          >
            <track kind="captions" />
          </audio>
          <div className={css.scanRail}>
            <div style={scanStyle(voice)} />
          </div>
        </>
      )}
    </div>
  );
});

interface PreviewButtonProps {
  isPlaying: boolean;
  canPlay: boolean;
  onToggle: () => void;
}

function PreviewButton({ isPlaying, canPlay, onToggle }: PreviewButtonProps): JSX.Element {
  let label = "Preview audio";
  let text = "Preview";
  let icon = "play_circle";
  if (isPlaying) {
    label = "Pause preview";
    text = "Playing";
    icon = "pause_circle";
  }
  const toggle = (event: MouseEvent): void => {
    event.stopPropagation();
    onToggle();
  };
  return (
    <button
      type="button"
      className={css.playBtn}
      aria-label={label}
      disabled={!canPlay && !isPlaying}
      onClick={toggle}
    >
      <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
        {icon}
      </span>
      {text}
    </button>
  );
}
