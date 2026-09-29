import { describe, expect, it } from "vitest";
import { overridesToScenes } from "../../src/studio/domain/timeline";

describe("overridesToScenes", () => {
  it("returns no scenes for empty overrides", () => {
    expect(overridesToScenes([], 3)).toEqual([]);
  });
  it("fills unspecified segments with empty prompts", () => {
    const scenes = overridesToScenes([{ index: 1, action: "she waves" }], 3);
    expect(scenes.map((s) => s.prompt)).toEqual(["", "she waves", ""]);
  });
  it("emits one scene per segment when any override exists", () => {
    expect(overridesToScenes([{ index: 0, action: "a" }], 4)).toHaveLength(4);
  });
  it("ignores overrides beyond segment count, negative, or blank", () => {
    expect(overridesToScenes([{ index: 5, action: "x" }], 2)).toEqual([]);
    expect(overridesToScenes([{ index: -1, action: "x" }], 2)).toEqual([]);
    expect(overridesToScenes([{ index: 0, action: "   " }], 2)).toEqual([]);
  });
  it("last override wins on duplicate index and actions are trimmed", () => {
    const scenes = overridesToScenes(
      [
        { index: 0, action: "first" },
        { index: 0, action: "  second " },
      ],
      1,
    );
    expect(scenes).toEqual([{ prompt: "second", duration_seconds: 5 }]);
  });
  it("makes the final scene the short remainder so scene time sums to the length", () => {
    const scenes = overridesToScenes([{ index: 0, action: "a" }], 3, 12);
    expect(scenes.map((s) => s.duration_seconds)).toEqual([5, 5, 2]);
    expect(overridesToScenes([{ index: 0, action: "a" }], 2, 10).map((s) => s.duration_seconds)).toEqual([5, 5]);
  });
  it("sets 5 s duration on every scene", () => {
    const scenes = overridesToScenes([{ index: 0, action: "a" }], 2);
    expect(scenes.every((s) => s.duration_seconds === 5)).toBe(true);
  });
});
