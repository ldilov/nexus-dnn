import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { toast } from "sonner";
import type { VoiceAsset } from "../../../../services/voice_assets_client";
import type { VectorPreset } from "../../../../services/presets_client";
import type { CharacterMapping } from "../../../../services/mappings_client";
import { EXTENSION_PREFIX } from "../../../../services/http";
import type { LineTakes } from "../../lib/line_takes";
import {
  castRange,
  detachedLines,
  isRangeFree,
  lineLabels,
  linesByWord,
  lineText,
  placedLines,
  splitScript,
  wordRange,
  wordsOf,
  type Line,
  type PlacedLine,
  type Word,
} from "../../lib/lines";
import { CastPopover, type CastChoice, type CastMode, type PopoverPosition } from "./cast_popover";
import { DetachedLines } from "./detached_lines";
import { SceneActions } from "./scene_actions";
import { StoryCanvas, type WordSelection } from "./story_canvas";
import { StoryboardCard } from "./storyboard_card";
import {
  buildEmotions,
  buildVoices,
  cardStatus,
  emotionLabel,
  liveStatusByLine,
  statusSummary,
  voiceById,
  type RunProgress,
} from "./storyboard_data";
import { HEADER_ROW, TEXTAREA_STYLE } from "./storyboard_styles";
import * as css from "./storyboard.css";

const POPOVER_WIDTH_PX = 318;
const POPOVER_GAP_PX = 10;
const CARD_STEP_PX = 280;
const UNDO_MS = 5000;
const DEFAULT_POSITION: PopoverPosition = { top: 60, left: 0 };

/** The lines' audio and what can be done with it. */
export interface StoryboardTakes {
  /** The audio of every placed line; null while it is being looked up. */
  described: readonly LineTakes[] | null;
  /** True when a requested render would start right now. */
  canRetake: boolean;
  /** Renders new readings of one line, or of every line when no id is given. */
  onRetake: (lineId: string | null, readings: number) => void;
  onKeepTake: (lineId: string, takeId: string | null) => void;
}

export interface StoryboardProps extends StoryboardTakes {
  voiceAssets: readonly VoiceAsset[];
  presets: readonly VectorPreset[];
  storyText: string;
  onStoryTextChange: (next: string) => void;
  lines: readonly Line[];
  onLinesChange: Dispatch<SetStateAction<Line[]>>;
  /** Undoes a removal, given the story text at the time of the removal. */
  onRestoreLine: (removed: Line, textThen: string) => void;
  /** Deployment character mappings for the popover's Characters tab. */
  mappings?: ReadonlyMap<string, CharacterMapping>;
  /** False while voices are loading, so saved lines are not flagged as broken. */
  isLibraryLoaded?: boolean;
  /** Live progress by job id, streamed from the run panel. */
  jobProgress?: ReadonlyMap<string, RunProgress> | undefined;
  deploymentId: string;
}

interface OpenPopover {
  position: PopoverPosition;
  /** Set when an existing line is being recast. */
  lineId: string | null;
}


function positionBelow(canvas: HTMLElement | null, element: HTMLElement | null): PopoverPosition {
  if (!canvas || !element) {
    return DEFAULT_POSITION;
  }
  const word = element.getBoundingClientRect();
  const frame = canvas.getBoundingClientRect();
  const maxLeft = Math.max(0, canvas.clientWidth - POPOVER_WIDTH_PX);
  const left = Math.min(Math.max(0, word.left - frame.left + canvas.scrollLeft), maxLeft);
  return { top: word.bottom - frame.top + canvas.scrollTop + POPOVER_GAP_PX, left };
}

export function Storyboard({
  voiceAssets,
  presets,
  storyText,
  onStoryTextChange,
  lines,
  onLinesChange,
  onRestoreLine,
  mappings,
  isLibraryLoaded = true,
  jobProgress,
  deploymentId,
  described,
  canRetake,
  onRetake,
  onKeepTake,
}: StoryboardProps): JSX.Element {
  const voices = useMemo(() => buildVoices(voiceAssets), [voiceAssets]);
  const emotions = useMemo(() => buildEmotions(presets), [presets]);
  const paragraphs = useMemo(() => splitScript(storyText), [storyText]);
  const words = useMemo(() => wordsOf(paragraphs), [paragraphs]);
  const sortedLines = useMemo(() => placedLines(lines), [lines]);
  const lineByWord = useMemo(() => linesByWord(words, sortedLines), [words, sortedLines]);
  const labels = useMemo(() => lineLabels(sortedLines), [sortedLines]);

  const [selection, setSelection] = useState<WordSelection | null>(null);
  const [popover, setPopover] = useState<OpenPopover | null>(null);
  const [castMode, setCastMode] = useState<CastMode>("voice");
  const [draft, setDraft] = useState<CastChoice>({ voiceId: "", emotion: "" });
  const [hoveredLineId, setHoveredLineId] = useState<string | null>(null);
  const [focusedLineId, setFocusedLineId] = useState<string | null>(null);
  const [playingLineId, setPlayingLineId] = useState<string | null>(null);
  const [isEditingText, setEditingText] = useState(false);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  // Voices and presets arrive after mount, so an unset choice means "the first one".
  const choice = useMemo<CastChoice>(() => {
    const voice = voices.find((candidate) => candidate.id === draft.voiceId) ?? voices[0];
    const emotion = emotions.find((candidate) => candidate.id === draft.emotion) ?? emotions[0];
    return { voiceId: voice?.id ?? "", emotion: emotion?.id ?? "" };
  }, [voices, emotions, draft]);
  const activeLineIds = useMemo(
    () => new Set([hoveredLineId, focusedLineId].filter((id) => id !== null)),
    [hoveredLineId, focusedLineId],
  );
  const entryByLine = useMemo(
    () => new Map((described ?? []).map((entry) => [entry.lineId, entry])),
    [described],
  );
  const liveByLine = useMemo(() => liveStatusByLine(jobProgress), [jobProgress]);
  const statuses = sortedLines.map((line) =>
    cardStatus(entryByLine.get(line.id)?.state ?? "checking", liveByLine.get(line.id)),
  );
  const audioUrlOf = useCallback(
    (takeId: string) =>
      `${EXTENSION_PREFIX}/deployments/${deploymentId}/artifacts/${takeId}/download`,
    [deploymentId],
  );

  const closePopover = useCallback(() => {
    setSelection(null);
    setPopover(null);
  }, []);

  const openLine = useCallback(
    (line: PlacedLine, element?: HTMLElement) => {
      const covered = words.filter((word) => lineByWord.get(word.index)?.id === line.id);
      const first = covered[0];
      const last = covered.at(-1);
      if (!first || !last) {
        return;
      }
      const anchor = canvasRef.current?.querySelector<HTMLElement>(`[data-word="${first.index}"]`);
      setSelection({ from: first.index, to: last.index });
      setDraft({ voiceId: line.voiceId, emotion: line.emotion });
      setPopover({
        position: positionBelow(canvasRef.current, element ?? anchor ?? null),
        lineId: line.id,
      });
      setFocusedLineId(line.id);
    },
    [words, lineByWord],
  );

  const pickWord = useCallback(
    (word: Word, element: HTMLElement, isExtending: boolean) => {
      const line = lineByWord.get(word.index);
      if (line) {
        openLine(line, element);
        return;
      }
      let from = word.index;
      const canExtend = isExtending && selection !== null && popover?.lineId == null;
      if (canExtend && isRangeFree(sortedLines, wordRange(words, selection.from, word.index))) {
        from = selection.from;
      }
      setSelection({ from, to: word.index });
      setPopover({ position: positionBelow(canvasRef.current, element), lineId: null });
    },
    [lineByWord, openLine, selection, popover, sortedLines, words],
  );

  const recast = (lineId: string): void => {
    onLinesChange((current) =>
      current.map((line) => {
        if (line.id !== lineId) {
          return line;
        }
        return { ...line, ...choice };
      }),
    );
    closePopover();
  };

  const castSelection = (picked: WordSelection): void => {
    const range = wordRange(words, picked.from, picked.to);
    if (range.end <= range.start || !isRangeFree(sortedLines, range)) {
      return;
    }
    const result = castRange(storyText, lines, range, choice);
    onLinesChange(result.lines);
    setFocusedLineId(result.lineId);
    closePopover();
  };

  const confirmCast = (): void => {
    if (popover?.lineId) {
      recast(popover.lineId);
      return;
    }
    if (selection) {
      castSelection(selection);
    }
  };

  const storyRef = useRef({ text: storyText, lines });
  storyRef.current = { text: storyText, lines };
  const removeLine = useCallback(
    (lineId: string | null) => {
      const { text, lines: currentLines } = storyRef.current;
      const removed = currentLines.find((line) => line.id === lineId);
      if (!removed) {
        return;
      }
      onLinesChange((current) => current.filter((line) => line.id !== lineId));
      setFocusedLineId((current) => unless(current, lineId));
      setPlayingLineId((current) => unless(current, lineId));
      closePopover();
      toast("Cast removed", {
        duration: UNDO_MS,
        action: {
          label: "Undo",
          onClick: () => onRestoreLine(removed, text),
        },
      });
    },
    [onLinesChange, onRestoreLine, closePopover],
  );

  const togglePlay = useCallback((lineId: string) => {
    setPlayingLineId((current) => {
      if (current === lineId) {
        return null;
      }
      return lineId;
    });
  }, []);

  const endPlayback = useCallback((lineId: string) => {
    setPlayingLineId((current) => unless(current, lineId));
  }, []);

  // The popover belongs to the words on screen, which editing can change.
  const toggleEditing = (): void => {
    closePopover();
    setEditingText((current) => !current);
  };

  const scrollCarousel = (direction: number): void => {
    carouselRef.current?.scrollBy({ left: direction * CARD_STEP_PX, behavior: "smooth" });
  };

  const hasReadyLine = described?.some((entry) => entry.state === "ready") ?? false;
  let preview = "";
  if (selection) {
    const range = wordRange(words, selection.from, selection.to);
    preview = storyText.slice(range.start, range.end);
  }

  return (
    <div className={css.root}>
      <StoryHeader
        castCount={lineByWord.size}
        wordCount={words.length}
        isEditingText={isEditingText}
        onToggleEditing={toggleEditing}
      />

      {isEditingText && (
        <textarea
          value={storyText}
          onChange={(event) => onStoryTextChange(event.target.value)}
          placeholder="Paste or write your script, then switch back to cast each phrase."
          aria-label="Storyboard script text"
          style={TEXTAREA_STYLE}
        />
      )}
      {!isEditingText && (
        <StoryCanvas
          canvasRef={canvasRef}
          paragraphs={paragraphs}
          lineByWord={lineByWord}
          voices={voices}
          selection={selection}
          activeLineIds={activeLineIds}
          onPickWord={pickWord}
          onHoverLine={setHoveredLineId}
          onDismiss={closePopover}
        >
          {popover && (
            <CastPopover
              key={popover.lineId ?? `word-${selection?.from}`}
              position={popover.position}
              isEditing={popover.lineId !== null}
              voices={voices}
              emotions={emotions}
              mappings={mappings}
              mode={castMode}
              onModeChange={setCastMode}
              choice={choice}
              onChoiceChange={setDraft}
              preview={preview}
              canConfirm={choice.voiceId !== ""}
              onConfirm={confirmCast}
              onRemove={() => removeLine(popover.lineId)}
              onClose={closePopover}
            />
          )}
        </StoryCanvas>
      )}

      <DetachedLines lines={detachedLines(lines)} onRemove={removeLine} />

      <div className={css.carouselSection}>
        <div className={css.carouselHead}>
          <div className={css.carouselTitleRow}>
            <span className={css.caption} style={{ marginBottom: 0 }}>
              Assigned segments
            </span>
            <span className={css.countPill}>{sortedLines.length}</span>
            {statuses.length > 0 && <span className={css.summary}>{statusSummary(statuses)}</span>}
          </div>
          <div className={css.carouselTools}>
            {hasReadyLine && (
              <button
                type="button"
                className={css.editBtn}
                disabled={!canRetake}
                onClick={() => onRetake(null, 1)}
              >
                Render all again
              </button>
            )}
            <CarouselNav isDisabled={sortedLines.length === 0} onScroll={scrollCarousel} />
          </div>
        </div>

        <div ref={carouselRef} className={css.carousel}>
          {sortedLines.map((line, index) => (
            <StoryboardCard
              key={line.id}
              line={line}
              entry={entryByLine.get(line.id) ?? null}
              canRetake={canRetake}
              voice={voiceById(voices, line.voiceId)}
              isVoiceMissing={isLibraryLoaded && !voices.some((voice) => voice.id === line.voiceId)}
              status={statuses[index] ?? "checking"}
              isActive={activeLineIds.has(line.id)}
              isPlaying={playingLineId === line.id}
              label={labels.get(line.id) ?? line.id}
              emotionText={emotionLabel(emotions, line.emotion)}
              text={lineText(storyText, line)}
              audioUrlOf={audioUrlOf}
              onRetake={onRetake}
              onKeepTake={onKeepTake}
              onOpen={openLine}
              onRemove={removeLine}
              onTogglePlay={togglePlay}
              onHover={setHoveredLineId}
              onFocusLine={setFocusedLineId}
              onPlaybackEnded={endPlayback}
            />
          ))}

          {sortedLines.length === 0 && (
            <div className={css.empty}>
              <span className={css.emptyZero}>0</span>
              <span className={css.emptyCopy}>No segments cast yet. Select a phrase above to begin.</span>
            </div>
          )}
        </div>
        <SceneActions deploymentId={deploymentId} described={described ?? []} />
      </div>
    </div>
  );
}

/** Clears a remembered line id when that line is the one given. */
function unless(current: string | null, lineId: string | null): string | null {
  if (current === lineId) {
    return null;
  }
  return current;
}

interface StoryHeaderProps {
  castCount: number;
  wordCount: number;
  isEditingText: boolean;
  onToggleEditing: () => void;
}

function StoryHeader({
  castCount,
  wordCount,
  isEditingText,
  onToggleEditing,
}: StoryHeaderProps): JSX.Element {
  let icon = "edit";
  let label = "Edit text";
  if (isEditingText) {
    icon = "check";
    label = "Done";
  }
  return (
    <div style={HEADER_ROW}>
      <span className={css.counters}>
        <span>
          <strong>{castCount}</strong> cast
        </span>
        <span>
          <strong>{wordCount}</strong> words
        </span>
      </span>
      <button type="button" className={css.editBtn} aria-pressed={isEditingText} onClick={onToggleEditing}>
        <span className="material-symbols-outlined" style={{ fontSize: 16 }} aria-hidden="true">
          {icon}
        </span>
        {label}
      </button>
    </div>
  );
}

interface CarouselNavProps {
  isDisabled: boolean;
  onScroll: (direction: number) => void;
}

const SCROLL_BUTTONS = [
  { direction: -1, label: "Scroll segments left", icon: "chevron_left" },
  { direction: 1, label: "Scroll segments right", icon: "chevron_right" },
] as const;

function CarouselNav({ isDisabled, onScroll }: CarouselNavProps): JSX.Element {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {SCROLL_BUTTONS.map((button) => (
        <button
          key={button.label}
          type="button"
          className={css.navBtn}
          aria-label={button.label}
          onClick={() => onScroll(button.direction)}
          disabled={isDisabled}
        >
          <span className="material-symbols-outlined" style={{ fontSize: 18 }} aria-hidden="true">
            {button.icon}
          </span>
        </button>
      ))}
    </div>
  );
}
