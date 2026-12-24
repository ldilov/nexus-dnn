import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import type { CharacterMapping } from "../../../../services/mappings_client";
import { voiceById, type EmotionOption, type Voice } from "./storyboard_data";
import {
  assignBtnStyle,
  CAST_ROLE_STYLE,
  CAST_SEARCH_ICON,
  CAST_SUB_STYLE,
  castMonoStyle,
  castNameStyle,
  castRowStyle,
  emoBtnStyle,
} from "./storyboard_styles";
import * as css from "./storyboard.css";

export type CastMode = "voice" | "character";

export interface PopoverPosition {
  top: number;
  left: number;
}

export interface CastChoice {
  voiceId: string;
  emotion: string;
}

interface CastPopoverProps {
  position: PopoverPosition;
  isEditing: boolean;
  voices: readonly Voice[];
  emotions: readonly EmotionOption[];
  mappings: ReadonlyMap<string, CharacterMapping> | undefined;
  mode: CastMode;
  onModeChange: (mode: CastMode) => void;
  choice: CastChoice;
  onChoiceChange: (choice: CastChoice) => void;
  /** The words being cast. */
  preview: string;
  /** False while there is no voice to cast with. */
  canConfirm: boolean;
  onConfirm: () => void;
  onRemove: () => void;
  onClose: () => void;
}

/** One pickable row: a voice, or a character that brings its voice. */
interface CastRow {
  key: string;
  name: string;
  detail: string;
  voiceId: string;
  voice: Voice;
}

function voiceRows(voices: readonly Voice[]): CastRow[] {
  return voices.map((voice) => ({
    key: voice.id,
    name: voice.name,
    detail: voice.role,
    voiceId: voice.id,
    voice,
  }));
}

function characterRows(
  mappings: ReadonlyMap<string, CharacterMapping> | undefined,
  voices: readonly Voice[],
): CastRow[] {
  const active = [...(mappings?.values() ?? [])].filter((mapping) => mapping.isActive);
  return active.map((mapping) => {
    const voice = voiceById(voices, mapping.speakerVoiceAssetId);
    return {
      key: mapping.mappingId,
      name: mapping.characterName,
      detail: voice.name,
      voiceId: mapping.speakerVoiceAssetId,
      voice,
    };
  });
}

function matches(row: CastRow, query: string): boolean {
  const needle = query.trim().toLowerCase();
  return row.name.toLowerCase().includes(needle) || row.detail.toLowerCase().includes(needle);
}

function countLabel(count: number, noun: string): string {
  if (count === 1) {
    return `1 ${noun}`;
  }
  return `${count} ${noun}s`;
}

const NOUN: Record<CastMode, string> = { voice: "voice", character: "character" };
const LIST_LABEL: Record<CastMode, string> = { voice: "Voice", character: "Character" };
const NOTHING_YET: Record<CastMode, string> = {
  voice: "No voices yet — add voice assets.",
  character: "No characters mapped yet.",
};

const MODES: readonly { mode: CastMode; label: string }[] = [
  { mode: "voice", label: "Voices" },
  { mode: "character", label: "Characters" },
];

function modeClass(isActive: boolean): string {
  if (isActive) {
    return css.castModeBtnActive;
  }
  return css.castModeBtn;
}

/** -1 or 1 for the arrow keys that move through a radio group, otherwise 0. */
function arrowStep(key: string): number {
  if (key === "ArrowRight" || key === "ArrowDown") {
    return 1;
  }
  if (key === "ArrowLeft" || key === "ArrowUp") {
    return -1;
  }
  return 0;
}

function neighbour<T>(items: readonly T[], current: number, step: number): T | undefined {
  if (items.length === 0) {
    return undefined;
  }
  return items[(current + step + items.length) % items.length];
}

/** Only one option of a radio group is a tab stop; arrows reach the rest. */
function tabIndexFor(isTabStop: boolean): number {
  if (isTabStop) {
    return 0;
  }
  return -1;
}

function stopPropagation(event: MouseEvent): void {
  event.stopPropagation();
}

export function CastPopover({
  position,
  isEditing,
  voices,
  emotions,
  mappings,
  mode,
  onModeChange,
  choice,
  onChoiceChange,
  preview,
  canConfirm,
  onConfirm,
  onRemove,
  onClose,
}: CastPopoverProps): JSX.Element {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const draftVoice = voiceById(voices, choice.voiceId);
  let title = "Cast voice";
  let confirmLabel = "Cast";
  if (isEditing) {
    title = "Edit casting";
    confirmLabel = "Update";
  }

  useEffect(() => {
    const active = rootRef.current?.querySelector<HTMLElement>("[data-row][aria-checked='true']");
    active?.focus({ preventScroll: true });
  }, []);

  const closeOnEscape = (event: KeyboardEvent): void => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    }
  };

  return (
    <div
      ref={rootRef}
      className={css.popover}
      role="dialog"
      aria-label={title}
      style={{ top: position.top, left: position.left }}
      onClick={stopPropagation}
      onMouseDown={stopPropagation}
      onKeyDown={closeOnEscape}
    >
      <div className={css.popHead}>
        <span className={css.popTitle}>{title}</span>
        <button
          type="button"
          className={css.iconBtn}
          style={{ width: 24, height: 24 }}
          aria-label="Cancel"
          onClick={onClose}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 17 }} aria-hidden="true">
            close
          </span>
        </button>
      </div>

      <SpeakerPicker
        voices={voices}
        mappings={mappings}
        mode={mode}
        onModeChange={onModeChange}
        voiceId={choice.voiceId}
        onPick={(voiceId) => onChoiceChange({ ...choice, voiceId })}
      />

      <div className={css.divider} />

      <EmotionPicker
        emotions={emotions}
        emotion={choice.emotion}
        voice={draftVoice}
        onPick={(emotion) => onChoiceChange({ ...choice, emotion })}
      />

      <div className={css.popPreview}>
        <span className={css.popPreviewText}>{preview}</span>
      </div>

      <div className={css.popActions}>
        {isEditing && (
          <button type="button" className={css.removeBtn} aria-label="Remove casting" onClick={onRemove}>
            <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
              delete
            </span>
          </button>
        )}
        <button
          type="button"
          className={css.assignBtn}
          style={assignBtnStyle(draftVoice)}
          disabled={!canConfirm}
          onClick={onConfirm}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 17 }} aria-hidden="true">
            check
          </span>
          {confirmLabel}
        </button>
      </div>
    </div>
  );
}

interface SpeakerPickerProps {
  voices: readonly Voice[];
  mappings: ReadonlyMap<string, CharacterMapping> | undefined;
  mode: CastMode;
  onModeChange: (mode: CastMode) => void;
  voiceId: string;
  onPick: (voiceId: string) => void;
}

function SpeakerPicker({
  voices,
  mappings,
  mode,
  onModeChange,
  voiceId,
  onPick,
}: SpeakerPickerProps): JSX.Element {
  const [query, setQuery] = useState("");
  const [pickedKey, setPickedKey] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const allRows = useMemo(() => {
    if (mode === "character") {
      return characterRows(mappings, voices);
    }
    return voiceRows(voices);
  }, [mode, mappings, voices]);
  const rows = allRows.filter((row) => matches(row, query));
  const noun = NOUN[mode];

  const isActive = (row: CastRow): boolean => {
    if (mode === "character") {
      return row.key === pickedKey;
    }
    return row.voiceId === voiceId;
  };
  const pick = (row: CastRow): void => {
    setPickedKey(row.key);
    onPick(row.voiceId);
  };
  const moveWithArrows = (event: KeyboardEvent): void => {
    const step = arrowStep(event.key);
    const next = neighbour(rows, rows.findIndex(isActive), step);
    if (step === 0 || !next) {
      return;
    }
    event.preventDefault();
    pick(next);
    listRef.current?.querySelectorAll<HTMLElement>("[data-row]")[rows.indexOf(next)]?.focus();
  };
  const switchMode = (nextMode: CastMode): void => {
    onModeChange(nextMode);
    setQuery("");
  };
  let emptyMessage = `No matches for “${query}”`;
  if (allRows.length === 0) {
    emptyMessage = NOTHING_YET[mode];
  }

  return (
    <>
      <div className={css.castModeRow}>
        <div className={css.castModeBar} role="radiogroup" aria-label="Cast source">
          {MODES.map((option) => (
            <button
              key={option.mode}
              type="button"
              role="radio"
              aria-checked={mode === option.mode}
              className={modeClass(mode === option.mode)}
              onClick={() => switchMode(option.mode)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <span className={css.castCount}>{countLabel(rows.length, noun)}</span>
      </div>

      <div className={css.castSearchWrap}>
        <span className="material-symbols-outlined" aria-hidden="true" style={CAST_SEARCH_ICON}>
          search
        </span>
        <input
          className={css.castSearch}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={`Search ${noun}s…`}
          aria-label={`Search ${noun}s`}
        />
      </div>

      <div
        ref={listRef}
        className={css.castList}
        role="radiogroup"
        aria-label={LIST_LABEL[mode]}
        onKeyDown={moveWithArrows}
      >
        {rows.map((row) => (
          <SpeakerRow key={row.key} row={row} mode={mode} isActive={isActive(row)} onPick={pick} />
        ))}
        {rows.length === 0 && <div className={css.castEmpty}>{emptyMessage}</div>}
      </div>
    </>
  );
}

interface SpeakerRowProps {
  row: CastRow;
  mode: CastMode;
  isActive: boolean;
  onPick: (row: CastRow) => void;
}

const DETAIL_STYLE = { voice: CAST_ROLE_STYLE, character: CAST_SUB_STYLE };

function SpeakerRow({ row, mode, isActive, onPick }: SpeakerRowProps): JSX.Element {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={isActive}
      data-row=""
      className={css.castRow}
      style={castRowStyle(row.voice, isActive)}
      onClick={() => onPick(row)}
    >
      <span style={castMonoStyle(row.voice)}>{row.voice.initial}</span>
      <span className={css.castRowText}>
        <span style={castNameStyle(isActive)}>{row.name}</span>
        <span style={DETAIL_STYLE[mode]}>{row.detail}</span>
      </span>
      {isActive && (
        <span
          className="material-symbols-outlined"
          aria-hidden="true"
          style={{ fontSize: 18, color: row.voice.color, flexShrink: 0 }}
        >
          check
        </span>
      )}
    </button>
  );
}

interface EmotionPickerProps {
  emotions: readonly EmotionOption[];
  emotion: string;
  voice: Voice;
  onPick: (emotion: string) => void;
}

function EmotionPicker({ emotions, emotion, voice, onPick }: EmotionPickerProps): JSX.Element {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const chosen = emotions.find((option) => option.id === emotion);
  const tabStop = (chosen ?? emotions[0])?.id;
  const moveWithArrows = (event: KeyboardEvent): void => {
    const step = arrowStep(event.key);
    const current = emotions.findIndex((option) => option.id === emotion);
    const next = neighbour(emotions, current, step);
    if (step === 0 || !next) {
      return;
    }
    event.preventDefault();
    onPick(next.id);
    rowRef.current?.querySelector<HTMLElement>(`[data-emotion="${next.id}"]`)?.focus();
  };
  return (
    <div className={css.emotionGroup}>
      <span className={css.caption} style={{ fontSize: 9.5, marginBottom: 0 }}>
        Emotion
      </span>
      <div
        ref={rowRef}
        className={css.emotionRow}
        role="radiogroup"
        aria-label="Emotion"
        onKeyDown={moveWithArrows}
      >
        {emotions.map((option) => {
          const isActive = option.id === emotion;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              data-emotion={option.id}
              className={css.emoBtn}
              tabIndex={tabIndexFor(option.id === tabStop)}
              style={emoBtnStyle(voice, isActive)}
              onClick={() => onPick(option.id)}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
