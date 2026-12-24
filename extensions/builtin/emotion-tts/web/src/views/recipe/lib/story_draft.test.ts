import { describe, expect, it } from "vitest";
import {
  detachedLines,
  lineText,
  placedLines,
  splitScript,
  wordRange,
  wordsOf,
  type Line,
} from "./lines";
import { moveLines } from "./line_following";
import { changeLines, editDraft, restoreLine, startDraft, type StoryDraft } from "./story_draft";

/** Generous: a slow machine must not fail this, a quadratic step must. */
const MAX_MS_PER_KEY = 100;
const STORY = "Kael looked up slowly.\n\nShe said run now please.";

function lineOver(text: string, phrase: string, id = phrase): Line {
  const start = text.indexOf(phrase);
  return {
    id,
    anchor: { kind: "placed", start, end: start + phrase.length },
    voiceId: "voice",
    emotion: "calm",
    seed: 1,
    keptTakeId: null,
  };
}

function detachedLine(text: string, id = text): Line {
  return { ...lineOver(text, text, id), anchor: { kind: "detached", text } };
}

function textOf(draft: StoryDraft, id: string): string {
  const line = draft.lines.find((candidate) => candidate.id === id);
  if (!line || line.anchor.kind === "detached") {
    return "detached";
  }
  return lineText(draft.text, line);
}

/** Types one character at a time, the way a text box reports it. */
function typeAt(draft: StoryDraft, at: number, text: string): StoryDraft {
  let next = draft;
  [...text].forEach((character, index) => {
    const caret = at + index;
    next = editDraft(next, next.text.slice(0, caret) + character + next.text.slice(caret));
  });
  return next;
}

function byId(lines: readonly Line[]): Line[] {
  return [...lines].sort((a, b) => a.id.localeCompare(b.id));
}

function backspaceAt(draft: StoryDraft, at: number, count: number): StoryDraft {
  let next = draft;
  for (let caret = at; caret > at - count; caret -= 1) {
    next = editDraft(next, next.text.slice(0, caret - 1) + next.text.slice(caret));
  }
  return next;
}

function draftWith(text: string, ...phrases: string[]): StoryDraft {
  return startDraft(
    text,
    phrases.map((phrase) => lineOver(text, phrase)),
  );
}

describe("one edit", () => {
  const phrase = "Kael looked";
  const afterEdit = (next: string, text = STORY, cast = phrase): string =>
    textOf(editDraft(draftWith(text, cast), next), cast);

  it.each([
    ["a word is put before it", `Then ${STORY}`, "Kael looked"],
    ["a paragraph is put above it", `New opening.\n\n${STORY}`, "Kael looked"],
    ["text changes after it", STORY.replace("please", "at once, please"), "Kael looked"],
    ["a word is put right after it", STORY.replace("looked", "looked right"), "Kael looked"],
    ["a word inside it is replaced", STORY.replace("looked", "glanced"), "Kael glanced"],
    ["its last word grows", STORY.replace("looked", "looked,"), "Kael looked,"],
    ["an edit covers one end", STORY.replace("looked up slowly.", "sat."), "Kael"],
    ["its words are deleted", STORY.replace("Kael looked ", ""), "detached"],
  ])("when %s", (_what, next, expected) => {
    expect(afterEdit(next)).toBe(expected);
  });

  it("reads a repeated word as typed outside the line", () => {
    expect(afterEdit("the the cat", "the cat", "the cat")).toBe("the cat");
    expect(afterEdit("no no no go", "no no go", "no no")).toBe("no no");
  });

  it("does not disturb a repeated phrase when an earlier word changes", () => {
    const text = "aaa go go bbb";
    const second: Line = { ...lineOver(text, "go"), anchor: { kind: "placed", start: 7, end: 9 } };
    const draft = editDraft(startDraft(text, [second]), "zzz go go bbb");
    expect(draft.lines[0]?.anchor).toEqual(second.anchor);
  });

  it("returns the same lines when nothing moved", () => {
    const draft = draftWith(STORY, phrase);
    expect(editDraft(draft, STORY)).toBe(draft);
    expect(editDraft(draft, `${STORY} End.`).lines[0]).toBe(draft.lines[0]);
  });
});

describe("typing key by key", () => {
  it("does not absorb a word typed right before the line", () => {
    expect(textOf(typeAt(draftWith(STORY, "Kael looked"), 0, "Then "), "Kael looked")).toBe("Kael looked");
    const later = typeAt(draftWith(STORY, "said run"), STORY.indexOf("said"), "slowly ");
    expect(textOf(later, "said run")).toBe("said run");
  });

  it("does not absorb a word typed right after the line", () => {
    const draft = draftWith(STORY, "Kael looked");
    expect(textOf(typeAt(draft, 11, " right"), "Kael looked")).toBe("Kael looked");
    expect(textOf(typeAt(draft, 12, "right "), "Kael looked")).toBe("Kael looked");
  });

  it("remembers the whole line when it is backspaced away and typed again", () => {
    const erased = backspaceAt(draftWith(STORY, "Kael looked"), 11, 11);
    expect(erased.lines[0]?.anchor).toEqual({ kind: "detached", text: "Kael looked" });
    expect(textOf(typeAt(erased, 0, "Kael looked"), "Kael looked")).toBe("Kael looked");
  });

  it("does not move an erased line to the same words elsewhere", () => {
    const home = backspaceAt(draftWith("I ran home. Then I slept.", "I ran home."), 11, 11);
    expect(textOf(home, "I ran home.")).toBe("detached");
    const yes = editDraft(draftWith("Yes. No. Yes. End", "Yes."), "No. Yes. End");
    expect(textOf(yes, "Yes.")).toBe("detached");
  });

  it("separates two lines again after their space was deleted and retyped", () => {
    const joined = backspaceAt(draftWith("aa bb cc", "aa", "bb"), 3, 1);
    const split = typeAt(joined, 2, " ");
    expect([textOf(split, "aa"), textOf(split, "bb")]).toEqual(["aa", "bb"]);
  });

  it("treats typing somewhere else as a new edit", () => {
    const text = "one two three four";
    const first = typeAt(backspaceAt(draftWith(text, "two"), 7, 3), 4, "deux");
    expect(textOf(first, "two")).toBe("deux");
    const second = typeAt(backspaceAt(first, 3, 3), 0, "un");
    expect(second.text).toBe("un deux three four");
    expect(textOf(second, "two")).toBe("deux");
  });

  it("follows a line that is cut and pasted elsewhere", () => {
    const cut = editDraft(draftWith(STORY, "Kael looked"), STORY.replace("Kael looked ", ""));
    const pasted = editDraft(cut, `${cut.text} Kael looked`);
    expect(textOf(pasted, "Kael looked")).toBe("Kael looked");
  });

  it("does not attach to the start of a longer word", () => {
    const lost = startDraft("Go. ", [detachedLine("Run")]);
    expect(textOf(typeAt(lost, 4, "Runner"), "Run")).toBe("detached");
  });
});

describe("edits in several steps", () => {
  const NIGHT = "Night. She ran home. End";

  it("does not absorb words added before a line whose first letter also changes", () => {
    const cast = "She ran home.";
    const added = typeAt(draftWith(NIGHT, cast), 7, "Suddenly ");
    const lowered = typeAt(backspaceAt(added, 17, 1), 16, "s");
    expect(lowered.text).toBe("Night. Suddenly she ran home. End");
    expect(textOf(lowered, cast)).toBe("she ran home.");
    const letterFirst = typeAt(backspaceAt(draftWith(NIGHT, cast), 8, 1), 7, "s");
    expect(textOf(typeAt(letterFirst, 7, "Suddenly "), cast)).toBe("she ran home.");
  });

  it("restores a line when edits in two places are undone", () => {
    const start = draftWith("Night fell. Kael looked up.", "Kael looked");
    const states = [start.text];
    let draft = start;
    const step = (next: StoryDraft): void => {
      states.push(next.text);
      draft = next;
    };
    step(backspaceAt(draft, 23, 6));
    step(editDraft(draft, draft.text.replace("Night", "Day")));
    for (const text of states.reverse()) {
      draft = editDraft(draft, text);
    }
    expect(draft.text).toBe(start.text);
    expect(textOf(draft, "Kael looked")).toBe("Kael looked");
  });

  it("finishes a half-typed word after an edit somewhere else", () => {
    const half = typeAt(draftWith("Kael looked up. End", "Kael looked"), 0, "The");
    const elsewhere = editDraft(half, half.text.replace("End", "Fin"));
    expect(textOf(typeAt(elsewhere, 3, "n "), "Kael looked")).toBe("Kael looked");
  });

  it("does not hand the cast to a new word that starts the same", () => {
    expect(textOf(typeAt(draftWith("He left.", "He"), 0, "Hey "), "He")).toBe("He");
    expect(textOf(typeAt(draftWith("Yes. No.", "Yes."), 0, "Yesterday "), "Yes.")).toBe("Yes.");
  });

  it("keeps each line on its own words when a revised text is pasted over everything", () => {
    const draft = draftWith(STORY, "Kael looked", "said run now");
    const revised = "At dawn Kael looked away.\n\nThen she said walk now, please.";
    const pasted = editDraft(draft, revised);
    expect(textOf(pasted, "Kael looked")).toBe("Kael looked");
    expect(textOf(pasted, "said run now")).toBe("said walk now,");
  });

  it("keeps the cast copy when its uncast repetition is deleted", () => {
    const text = "go go now";
    const second: Line = { ...lineOver(text, "go"), anchor: { kind: "placed", start: 3, end: 5 } };
    expect(textOf(editDraft(startDraft(text, [second]), "go now"), "go")).toBe("go");
  });

  it("keeps every cast copy when one of three repetitions is deleted", () => {
    const text = "so go go go now";
    const cast: Line = { ...lineOver(text, "go"), anchor: { kind: "placed", start: 6, end: 15 } };
    expect(textOf(editDraft(startDraft(text, [cast]), "so go go now"), "go")).toBe("go go now");
  });
});

describe("finished edits", () => {
  const PHRASE = "Kael looked up.";
  const TEXT = `${PHRASE} The hall was silent. End.`;

  function movedToEnd(): StoryDraft {
    const cut = editDraft(draftWith(TEXT, PHRASE), TEXT.replace(`${PHRASE} `, ""));
    return editDraft(cut, `${cut.text} ${PHRASE}`);
  }

  it("keeps a line that was pasted elsewhere when it is then edited", () => {
    const moved = movedToEnd();
    const at = moved.text.lastIndexOf("looked") + "looked".length;
    expect(textOf(typeAt(moved, at, ","), PHRASE)).toBe("Kael looked, up.");
    const end = moved.text.length;
    expect(textOf(typeAt(backspaceAt(moved, end, 1), end - 1, "!"), PHRASE)).toBe("Kael looked up!");
  });

  it("does not let a moved line jump to a new copy of its words", () => {
    const copied = typeAt(movedToEnd(), 0, `${PHRASE} `);
    const [line] = placedLines(copied.lines);
    expect(line?.anchor.start).toBe(copied.text.lastIndexOf(PHRASE));
  });

  it("keeps a retyped line when punctuation follows, but not a longer word", () => {
    const lost = (words: string) => startDraft("Go. ", [detachedLine(words)]);
    expect(textOf(typeAt(lost("Run"), 4, "Run, now"), "Run")).toBe("Run,");
    expect(textOf(typeAt(lost("Run"), 4, "Running"), "Run")).toBe("detached");
  });

  it("does not add a sentence typed later beside a line that was rewritten", () => {
    const text = "He left. Go now. End of scene.";
    const rewritten = typeAt(backspaceAt(draftWith(text, "Go now."), 16, 7), 9, "Leave at once.");
    expect(textOf(rewritten, "Go now.")).toBe("Leave at once.");
    const elsewhere = editDraft(rewritten, rewritten.text.replace("scene", "act"));
    const beside = typeAt(elsewhere, 23, " Well then.");
    expect(beside.text).toContain("Leave at once. Well then. End");
    expect(textOf(beside, "Go now.")).toBe("Leave at once.");
  });

  it("goes back exactly, however the text got there", () => {
    const random = seededRandom(11);
    const vocabulary = ["the", "sea", "ran", "up.", "the"];
    for (let round = 0; round < 400; round += 1) {
      const text = Array.from({ length: 14 }, () => vocabulary[random(5)]!).join(" ");
      const all = wordsOf(splitScript(text));
      const from = random(5);
      const lines = [spanLine(all, from, from + 2, "a"), spanLine(all, from + 4, from + 6, "b")];
      const states = [startDraft(text, lines)];
      for (let edit = 0; edit < 4; edit += 1) {
        const draft = states.at(-1)!;
        const at = random(draft.text.length + 1);
        const erased = backspaceAt(draft, at, Math.min(at, random(6)));
        const caret = Math.max(0, at - (draft.text.length - erased.text.length));
        states.push(typeAt(erased, caret, ["the ", "a", " up. ", ""][random(4)]!));
      }
      let undone = states.at(-1)!;
      for (const state of [...states].reverse()) {
        undone = editDraft(undone, state.text);
        expect(byId(undone.lines)).toEqual(byId(state.lines));
      }
    }
  });
});

describe("changing lines while the text is being edited", () => {
  it("keeps following a half-typed word", () => {
    const half = backspaceAt(draftWith(STORY, "Kael looked"), 11, 3);
    const kept = changeLines(
      half,
      half.lines.map((line) => ({ ...line, keptTakeId: "take-1" })),
    );
    const done = typeAt(kept, 8, "ked");
    expect(done.lines).toEqual([{ ...lineOver(STORY, "Kael looked"), keptTakeId: "take-1" }]);
  });

  it("forgets a removed line for good", () => {
    const half = backspaceAt(draftWith(STORY, "Kael looked", "run now"), 11, 11);
    const removed = changeLines(
      half,
      half.lines.filter((line) => line.id === "run now"),
    );
    expect(editDraft(removed, STORY).lines.map((line) => line.id)).toEqual(["run now"]);
  });
});

describe("speed", () => {
  it("follows 300 lines through 100,000 characters without holding up typing", () => {
    const text = Array.from({ length: 17_000 }, (_, index) => `word${index % 900}`).join(" ");
    const all = wordsOf(splitScript(text));
    const lines = Array.from({ length: 300 }, (_, index) =>
      spanLine(all, index * 50, index * 50 + 9, `line-${index}`),
    );
    const start = performance.now();
    const typed = typeAt(backspaceAt(startDraft(text, lines), 60_000, 5), 59_995, "hello");
    const perKey = (performance.now() - start) / 10;
    expect(detachedLines(typed.lines)).toEqual([]);
    expect(perKey).toBeLessThan(MAX_MS_PER_KEY);
  });
});

describe("replacing the whole text", () => {
  it("restores lines after select all, delete and paste", () => {
    const cleared = editDraft(draftWith(STORY, "Kael looked", "run now please."), "");
    expect(detachedLines(cleared.lines)).toHaveLength(2);
    const restored = editDraft(cleared, `Night fell.\n\n${STORY} Quickly.`);
    expect(textOf(restored, "Kael looked")).toBe("Kael looked");
    expect(textOf(restored, "run now please.")).toBe("run now please.");
  });

  it("gives two lines with the same words an occurrence each", () => {
    const text = "Yes. No. Yes.";
    const first = lineOver(text, "Yes.", "first");
    const second: Line = { ...first, id: "second", anchor: { kind: "placed", start: 9, end: 13 } };
    const restored = moveLines({ text: "", lines: [detachedLine("Yes.", "first"), detachedLine("Yes.", "second")] }, text);
    expect(restored.map((line) => line.anchor)).toEqual([first.anchor, second.anchor]);
  });

  it("does not guess when the words reappear more often than they were cast", () => {
    const [line] = moveLines({ text: "", lines: [detachedLine("Yes.")] }, "Yes. No. Yes.");
    expect(line?.anchor).toEqual({ kind: "detached", text: "Yes." });
  });
});

describe("random edits, key by key", () => {
  it("never disturb a line they did not touch", () => {
    const random = seededRandom(7);
    const vocabulary = ["the", "cat", "ran", "on", "a", "hull"];
    const insertions = ["", "new ", "two words ", "a"];
    for (let round = 0; round < 3000; round += 1) {
      const text = Array.from({ length: 24 }, () => vocabulary[random(6)]! + random(3)).join(" ");
      const all = wordsOf(splitScript(text));
      const from = random(5);
      const later = from + 3 + random(3);
      const lines = [spanLine(all, from, from + 2, "a"), spanLine(all, later, later + 3, "b")];
      const cut = random(9);
      const at = Math.min(text.length, all[random(24)]!.start + cut);
      const inserted = insertions[random(4)]!;
      const erased = backspaceAt(startDraft(text, lines), at, Math.min(cut, at));
      const edited = typeAt(erased, Math.max(0, at - cut), inserted);
      expectUntouchedLinesKept(text, lines, edited, { start: Math.max(0, at - cut), end: at });
    }
  });
});

function seededRandom(start: number): (below: number) => number {
  let state = start;
  return (below) => {
    state = (state * 1103515245 + 12345) % 2147483648;
    return Math.floor((state / 2147483648) * below);
  };
}

function spanLine(words: ReturnType<typeof wordsOf>, from: number, to: number, id: string): Line {
  return { ...detachedLine("", id), anchor: { kind: "placed", ...wordRange(words, from, to) } };
}

/** A line is untouched when the edit is outside it and nothing got glued to it. */
function expectUntouchedLinesKept(
  text: string,
  before: Line[],
  after: StoryDraft,
  erased: { start: number; end: number },
): void {
  const shift = after.text.length - text.length;
  for (const line of placedLines(before)) {
    let start = line.anchor.start;
    if (erased.end <= start) {
      start += shift;
    } else if (erased.start < line.anchor.end) {
      continue;
    }
    const words = lineText(text, line);
    const around = [after.text[start - 1] ?? " ", after.text[start + words.length] ?? " "];
    if (around.every((character) => character === " ")) {
      expect(textOf(after, line.id)).toBe(words);
    }
  }
  const [first, second] = placedLines(after.lines);
  if (first && second) {
    expect(first.anchor.end).toBeLessThanOrEqual(second.anchor.start);
  }
}

describe("restoreLine", () => {
  const text = "One two three four five.";
  const removed = lineOver(text, "three four");

  it("follows edits made since the line was removed", () => {
    const now = startDraft(`Brand new opening. ${text}`, []);
    expect(textOf(restoreLine(now, removed, text), "three four")).toBe("three four");
  });

  it("comes back without a place when its words are gone or cast again", () => {
    const lost = { kind: "detached", text: "three four" };
    expect(restoreLine(startDraft("One", []), removed, text).lines[0]?.anchor).toEqual(lost);
    const other = lineOver(text, "four five.");
    const [kept, restored] = restoreLine(startDraft(text, [other]), removed, text).lines;
    expect(kept).toBe(other);
    expect(restored?.anchor).toEqual(lost);
  });

  it("keeps an unfinished edit of another line and its undo", () => {
    const both = draftWith(STORY, "Kael looked", "run now");
    const line = both.lines.find((candidate) => candidate.id === "run now")!;
    const without = changeLines(
      both,
      both.lines.filter((candidate) => candidate !== line),
    );
    const restored = restoreLine(backspaceAt(without, 11, 6), line, STORY);
    expect(textOf(restored, "run now")).toBe("run now");
    const undone = editDraft(restored, STORY);
    expect(textOf(undone, "Kael looked")).toBe("Kael looked");
    expect(textOf(undone, "run now")).toBe("run now");
  });

  it("places a line cast since then when the text goes back", () => {
    const edited = typeAt(draftWith(STORY, "Kael looked"), 0, "Then ");
    const added = lineOver(edited.text, "run now");
    const undone = editDraft(changeLines(edited, [...edited.lines, added]), STORY);
    expect(textOf(undone, "run now")).toBe("run now");
    expect(textOf(undone, "Kael looked")).toBe("Kael looked");
  });
});
