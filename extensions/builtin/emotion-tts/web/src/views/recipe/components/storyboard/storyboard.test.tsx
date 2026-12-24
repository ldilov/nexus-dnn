import { fireEvent, render, screen, within } from "@testing-library/react";
import { Toaster } from "sonner";
import { describe, expect, it, vi } from "vitest";
import type { VoiceAsset } from "../../../../services/voice_assets_client";
import { useStoryDraft } from "../../hooks/use_story_draft";
import type { Line } from "../../lib/lines";
import { Storyboard } from "./storyboard";
import type { RunProgress } from "./storyboard_data";

function voice(voiceAssetId: string, displayName: string, createdAt: number): VoiceAsset {
  return {
    voiceAssetId,
    deploymentId: "dep_x",
    displayName,
    kind: "speaker",
    audioArtifactRef: "artifact://mem/x",
    contentSha256: "a".repeat(64),
    referenceText: null,
    sampleRate: 48000,
    durationMs: 1000,
    sourceType: "upload",
    isActive: true,
    createdAt,
    updatedAt: 0,
  };
}

const VOICES = [voice("voice_aether", "Aether", 1), voice("voice_vesper", "Vesper", 2)];
const STORY = "First phrase here. Second phrase too.\n\nThird stands alone.";

interface BoardProps {
  story?: string;
  voices?: VoiceAsset[];
  progressFor?: (lineId: string) => RunProgress;
}

function Board({ story = STORY, voices = VOICES, progressFor }: BoardProps): JSX.Element {
  const { storyText, lines, editStory, setLines, restoreLine } = useStoryDraft(story, []);
  const progress = new Map<string, RunProgress>();
  for (const line of lines as Line[]) {
    if (progressFor) {
      progress.set(line.id, progressFor(line.id));
    }
  }
  return (
    <Storyboard
      voiceAssets={voices}
      presets={[]}
      storyText={storyText}
      onStoryTextChange={editStory}
      lines={lines}
      onLinesChange={setLines}
      onRestoreLine={restoreLine}
      jobProgress={progress}
      deploymentId="dep_x"
    />
  );
}

function word(name: string): HTMLElement {
  return screen.getByRole("button", { name });
}

function cast(from: string, to = from): void {
  fireEvent.click(word(from));
  if (to !== from) {
    fireEvent.click(word(to), { shiftKey: true });
  }
  fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Cast" }));
}

function editStory(next: string): void {
  fireEvent.click(screen.getByRole("button", { name: "Edit text" }));
  fireEvent.change(screen.getByRole("textbox", { name: "Storyboard script text" }), {
    target: { value: next },
  });
  fireEvent.click(screen.getByRole("button", { name: "Done" }));
}

describe("Storyboard casting", () => {
  it("starts empty without inventing voices", () => {
    render(<Board voices={[]} />);
    expect(screen.getByText("No segments cast yet. Select a phrase above to begin.")).toBeTruthy();
    expect(screen.queryByRole("dialog")).toBeNull();
    fireEvent.click(word("First"));
    expect(screen.getByText("No voices yet — add voice assets.")).toBeTruthy();
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "Cast" }).disabled).toBe(true);
  });

  it("opens the casting overlay on a word and focuses the chosen voice", () => {
    render(<Board />);
    fireEvent.click(word("First"));
    const dialog = screen.getByRole("dialog", { name: "Cast voice" });
    const chosen = within(dialog).getByRole("radio", { name: /Aether/ });
    expect(chosen.getAttribute("aria-checked")).toBe("true");
    expect(document.activeElement).toBe(chosen);
    fireEvent.keyDown(chosen, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("casts exactly the words between a click and a shift-click", () => {
    render(<Board />);
    cast("First", "here.");
    expect(screen.getByText(/^First phrase here\.\s*$/)).toBeTruthy();
    expect(screen.getByRole("button", { name: /Aether SEG-001/ })).toBeTruthy();
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("does not let a selection run over words that are already cast", () => {
    render(<Board />);
    cast("Second");
    fireEvent.click(word("First"));
    fireEvent.click(word("too."), { shiftKey: true });
    fireEvent.click(within(screen.getByRole("dialog")).getByRole("button", { name: "Cast" }));
    const later = screen.getByRole("button", { name: /Aether SEG-002/ });
    expect(within(later).getByText("too.")).toBeTruthy();
  });

  it("reopens the editor from a cast word", () => {
    render(<Board />);
    cast("First");
    fireEvent.click(word("Aether · First"));
    expect(screen.getByRole("dialog", { name: "Edit casting" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Update" })).toBeTruthy();
  });

  it("removes both the card and the marker", () => {
    render(<Board />);
    cast("First");
    fireEvent.click(screen.getByRole("button", { name: /Remove SEG-001/ }));
    expect(screen.queryByText("SEG-001")).toBeNull();
    expect(word("First")).toBeTruthy();
  });

  it("brings a removed line back with Undo", async () => {
    render(
      <>
        <Toaster />
        <Board />
      </>,
    );
    cast("First", "here.");
    fireEvent.click(screen.getByRole("button", { name: /Remove SEG-001/ }));
    editStory(`Brand new opening. ${STORY}`);
    fireEvent.click(await screen.findByRole("button", { name: "Undo" }));
    expect(screen.getByText("First phrase here.")).toBeTruthy();
    expect(word("Aether · First")).toBeTruthy();
    expect(word("Brand")).toBeTruthy();
  });

  it("closes the casting overlay when the text is opened for editing", () => {
    render(<Board />);
    fireEvent.click(word("Third"));
    fireEvent.click(screen.getByRole("button", { name: "Edit text" }));
    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("opens the overlay with the keyboard", () => {
    render(<Board />);
    fireEvent.keyDown(word("First"), { key: "Enter" });
    expect(screen.getByRole("dialog", { name: "Cast voice" })).toBeTruthy();
  });

  it("moves between voices with the arrow keys", () => {
    render(<Board />);
    fireEvent.click(word("First"));
    const group = screen.getByRole("radiogroup", { name: "Voice" });
    const isChosen = (name: RegExp) =>
      within(group).getByRole("radio", { name }).getAttribute("aria-checked") === "true";
    fireEvent.keyDown(group, { key: "ArrowRight" });
    expect(isChosen(/Vesper/)).toBe(true);
    fireEvent.keyDown(group, { key: "ArrowLeft" });
    expect(isChosen(/Aether/)).toBe(true);
  });

  it("recasts a line from its card", () => {
    render(<Board />);
    cast("First");
    fireEvent.click(screen.getByRole("button", { name: /Aether SEG-001/ }));
    const dialog = screen.getByRole("dialog", { name: "Edit casting" });
    fireEvent.click(within(dialog).getByRole("radio", { name: /Vesper/ }));
    fireEvent.click(within(dialog).getByRole("button", { name: "Update" }));
    expect(screen.getByRole("button", { name: /Vesper SEG-001/ })).toBeTruthy();
    expect(screen.queryByRole("button", { name: /Aether SEG-001/ })).toBeNull();
  });
});

describe("Storyboard text edits", () => {
  it("keeps a cast on its words when text is added above it", () => {
    render(<Board />);
    cast("Third", "alone.");
    editStory(`A new opening.\n\nAnd more. ${STORY}`);
    expect(screen.getByText("Third stands alone.")).toBeTruthy();
    expect(word("Aether · Third")).toBeTruthy();
    expect(word("First")).toBeTruthy();
  });

  it("keeps a cast whose words were deleted until they return or it is removed", () => {
    render(<Board />);
    cast("Third", "alone.");
    editStory("First phrase here.");
    const lost = screen.getByRole("region", { name: "Lines without words" });
    expect(within(lost).getByText("Third stands alone.")).toBeTruthy();
    expect(screen.queryByText("SEG-001")).toBeNull();

    editStory(STORY);
    expect(screen.queryByRole("region", { name: "Lines without words" })).toBeNull();
    expect(screen.getByText("SEG-001")).toBeTruthy();

    editStory("First phrase here.");
    fireEvent.click(screen.getByRole("button", { name: /Remove cast for/ }));
    editStory(STORY);
    expect(screen.queryByText("SEG-001")).toBeNull();
  });
});

describe("Storyboard preview playback", () => {
  const previewButton = () => screen.getByRole<HTMLButtonElement>("button", { name: /Preview audio/ });

  it.each([
    ["queued", {}],
    ["generating", {}],
    ["done", { durationMs: 100 }],
  ] as const)("disables Preview while a %s line has no audio", (status, extra) => {
    render(<Board progressFor={(jobId) => ({ jobId, runId: "run", status, ...extra })} />);
    cast("First");
    expect(previewButton().disabled).toBe(true);
  });

  it("plays the rendered audio of a finished line", () => {
    const play = vi.spyOn(window.HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
    render(
      <Board progressFor={(jobId) => ({ jobId, runId: "run", status: "done", utteranceId: "utt_1" })} />,
    );
    cast("First");
    fireEvent.click(previewButton());
    const source = document.querySelector("audio")?.getAttribute("src");
    expect(source).toContain("/deployments/dep_x/artifacts/utt_1/download");
    play.mockRestore();
  });

  it("summarises the live state of the cards", () => {
    render(<Board progressFor={(jobId) => ({ jobId, runId: "run", status: "generating" })} />);
    cast("First");
    expect(screen.getByText("1 rendering")).toBeTruthy();
  });
});
