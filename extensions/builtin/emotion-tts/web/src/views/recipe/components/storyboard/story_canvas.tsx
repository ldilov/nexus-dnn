import { memo, type KeyboardEvent, type MouseEvent, type ReactNode, type Ref } from "react";
import type { Paragraph, PlacedLine, Word } from "../../lib/lines";
import { voiceById, type Voice } from "./storyboard_data";
import { markerStyle, segStyle } from "./storyboard_styles";
import * as css from "./storyboard.css";

/** The first and last picked word, in the order they were clicked. */
export interface WordSelection {
  from: number;
  to: number;
}

export type PickWord = (word: Word, element: HTMLElement, isExtending: boolean) => void;

interface StoryCanvasProps {
  canvasRef: Ref<HTMLDivElement>;
  paragraphs: readonly Paragraph[];
  /** The line each cast word belongs to, by word index. */
  lineByWord: ReadonlyMap<number, PlacedLine>;
  voices: readonly Voice[];
  selection: WordSelection | null;
  activeLineIds: ReadonlySet<string>;
  onPickWord: PickWord;
  onHoverLine: (lineId: string | null) => void;
  onDismiss: () => void;
  /** The casting popover, positioned against this canvas. */
  children: ReactNode;
}

const NO_ACTIVE_LINES: ReadonlySet<string> = new Set();

function isSelected(selection: WordSelection | null, word: Word): boolean {
  if (!selection) {
    return false;
  }
  const first = Math.min(selection.from, selection.to);
  const last = Math.max(selection.from, selection.to);
  return word.index >= first && word.index <= last;
}

export function StoryCanvas({
  canvasRef,
  paragraphs,
  lineByWord,
  voices,
  selection,
  activeLineIds,
  onPickWord,
  onHoverLine,
  onDismiss,
  children,
}: StoryCanvasProps): JSX.Element {
  const keepNativeSelectionOff = (event: MouseEvent): void => {
    if (event.shiftKey) {
      event.preventDefault();
    }
  };
  return (
    <div
      ref={canvasRef}
      className={css.canvas}
      role="group"
      aria-label="Story script — select a phrase to cast a voice"
      onMouseDown={keepNativeSelectionOff}
      onClick={onDismiss}
    >
      {paragraphs.map((paragraph) => (
        <StoryParagraph
          key={paragraph.id}
          paragraph={paragraph}
          lineByWord={lineByWord}
          voices={voices}
          selection={selectionWithin(paragraph, selection)}
          activeLineIds={activeWithin(paragraph, lineByWord, activeLineIds)}
          onPickWord={onPickWord}
          onHoverLine={onHoverLine}
        />
      ))}
      {children}
    </div>
  );
}

function selectionWithin(paragraph: Paragraph, selection: WordSelection | null): WordSelection | null {
  if (paragraph.words.some((word) => isSelected(selection, word))) {
    return selection;
  }
  return null;
}

/** Lets paragraphs without the active line skip rendering while the pointer moves. */
function activeWithin(
  paragraph: Paragraph,
  lineByWord: ReadonlyMap<number, PlacedLine>,
  activeLineIds: ReadonlySet<string>,
): ReadonlySet<string> {
  const hasActiveLine = paragraph.words.some((word) => {
    const line = lineByWord.get(word.index);
    return line !== undefined && activeLineIds.has(line.id);
  });
  if (hasActiveLine) {
    return activeLineIds;
  }
  return NO_ACTIVE_LINES;
}

interface StoryParagraphProps {
  paragraph: Paragraph;
  lineByWord: ReadonlyMap<number, PlacedLine>;
  voices: readonly Voice[];
  selection: WordSelection | null;
  activeLineIds: ReadonlySet<string>;
  onPickWord: PickWord;
  onHoverLine: (lineId: string | null) => void;
}

const StoryParagraph = memo(function StoryParagraph({
  paragraph,
  lineByWord,
  voices,
  selection,
  activeLineIds,
  onPickWord,
  onHoverLine,
}: StoryParagraphProps): JSX.Element {
  /** Words that share a highlight: one line, or the current selection. */
  const highlightOf = (word: Word | undefined): string | null => {
    if (!word) {
      return null;
    }
    const line = lineByWord.get(word.index);
    if (line) {
      return line.id;
    }
    if (isSelected(selection, word)) {
      return "selection";
    }
    return null;
  };

  return (
    <p className={css.paragraph}>
      {paragraph.words.map((word, position) => {
        const line = lineByWord.get(word.index);
        const highlight = highlightOf(word);
        const isFirst = highlight !== highlightOf(paragraph.words[position - 1]);
        const isLast = highlight !== highlightOf(paragraph.words[position + 1]);
        return (
          <StoryWord
            key={word.index}
            word={word}
            line={line}
            voice={voiceOf(voices, line)}
            isSelected={isSelected(selection, word)}
            isActive={line !== undefined && activeLineIds.has(line.id)}
            isFirst={highlight !== null && isFirst}
            isLast={highlight !== null && isLast}
            onPickWord={onPickWord}
            onHoverLine={onHoverLine}
          />
        );
      })}
    </p>
  );
});

function voiceOf(voices: readonly Voice[], line: PlacedLine | undefined): Voice | null {
  if (!line) {
    return null;
  }
  return voiceById(voices, line.voiceId);
}

interface StoryWordProps {
  word: Word;
  line: PlacedLine | undefined;
  voice: Voice | null;
  isSelected: boolean;
  isActive: boolean;
  isFirst: boolean;
  isLast: boolean;
  onPickWord: PickWord;
  onHoverLine: (lineId: string | null) => void;
}

function wordLabel(word: Word, voice: Voice | null): string {
  const spoken = word.text.trim();
  if (voice) {
    return `${voice.name} · ${spoken}`;
  }
  return spoken;
}

function StoryWord({
  word,
  line,
  voice,
  isSelected: selected,
  isActive,
  isFirst,
  isLast,
  onPickWord,
  onHoverLine,
}: StoryWordProps): JSX.Element {
  const startsLine = line !== undefined && word.start <= line.anchor.start && word.end > line.anchor.start;
  const onKeyDown = (event: KeyboardEvent<HTMLElement>): void => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onPickWord(word, event.currentTarget, event.shiftKey);
    }
  };
  const onClick = (event: MouseEvent<HTMLElement>): void => {
    event.stopPropagation();
    onPickWord(word, event.currentTarget, event.shiftKey);
  };
  const onMouseEnter = (): void => {
    if (line) {
      onHoverLine(line.id);
    }
  };
  const onMouseLeave = (): void => {
    if (line) {
      onHoverLine(null);
    }
  };
  return (
    <span>
      {startsLine && voice && (
        <span className={css.marker} style={markerStyle(voice)} aria-hidden="true">
          {voice.initial}
        </span>
      )}
      <span
        role="button"
        tabIndex={0}
        data-word={word.index}
        aria-pressed={selected || line !== undefined}
        aria-label={wordLabel(word, voice)}
        className={css.seg}
        style={segStyle(selected, voice, isActive, word.kind, isFirst, isLast)}
        onClick={onClick}
        onKeyDown={onKeyDown}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        {word.text}
      </span>
    </span>
  );
}
