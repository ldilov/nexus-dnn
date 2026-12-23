import { type ReactElement, useId } from "react";
import type { SegmentRange } from "../domain/length";
import type { SegmentOverride } from "../domain/types";
import * as s from "../studio.css";
import { Section } from "./primitives";
import * as css from "./prompt.css";
import { SegmentOverrides } from "./SegmentOverrides";

interface PromptSectionProps {
  prompt: string;
  overrides: SegmentOverride[];
  segmentCount: number;
  ranges?: readonly SegmentRange[] | undefined;
  onPrompt: (next: string) => void;
  onOverrides: (next: SegmentOverride[]) => void;
  onSubmitShortcut: () => void;
  shortcutAction: "Generate" | "Resume" | "Finalize";
}

export function PromptSection({
  prompt,
  overrides,
  segmentCount,
  ranges,
  onPrompt,
  onOverrides,
  onSubmitShortcut,
  shortcutAction,
}: PromptSectionProps): ReactElement {
  const promptId = useId();
  const hintId = useId();
  return (
    <Section index="02" title="Direction">
      <div className={s.field}>
        <label className={s.label} htmlFor={promptId}>
          Prompt
        </label>
        <textarea
          id={promptId}
          className={s.textarea}
          value={prompt}
          aria-describedby={hintId}
          placeholder="Describe the motion and camera: the subject turns toward the window as the camera slowly pushes in…"
          onChange={(e) => onPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              onSubmitShortcut();
            }
          }}
        />
        <div className={css.promptFoot}>
          <p className={s.hint} id={hintId}>
            Drives the whole video unless a time range below sets its own prompt.
          </p>
          <kbd className={css.kbd}>Ctrl/⌘ Enter · {shortcutAction}</kbd>
        </div>
      </div>
      <SegmentOverrides
        overrides={overrides}
        segmentCount={segmentCount}
        ranges={ranges}
        fallbackPrompt={prompt}
        onChange={onOverrides}
      />
    </Section>
  );
}
