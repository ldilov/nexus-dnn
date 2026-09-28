import { describe, expect, it } from "vitest";
import {
  finishClock,
  formatCost,
  formatDuration,
  formatEstimate,
  formatRemaining,
  formatStartedAt,
} from "../../src/studio/components/eta";

const at = (d: number, h: number, m: number): number => new Date(2026, 8, d, h, m).getTime();

describe("formatDuration", () => {
  it("uses one shape: minutes under an hour, h + rounded min above", () => {
    expect(formatDuration(0.2)).toBe("1 min");
    expect(formatDuration(44.6)).toBe("45 min");
    expect(formatDuration(61)).toBe("1 h");
    expect(formatDuration(98)).toBe("1 h 40 min");
    expect(formatDuration(123)).toBe("2 h 5 min");
  });
});

describe("finishClock", () => {
  it("prints local HH:MM, marking tomorrow and later days", () => {
    expect(finishClock(at(28, 23, 0), 40)).toBe("23:40");
    expect(finishClock(at(28, 23, 0), 100)).toBe("tomorrow 00:40");
    expect(finishClock(at(28, 23, 0), 60 * 30)).toBe("Wed 05:00");
    expect(finishClock(at(28, 9, 5), -3)).toBe("09:05");
  });
});

describe("formatEstimate / formatRemaining", () => {
  it("pairs the midpoint duration with an absolute finish time", () => {
    expect(formatEstimate({ low: 90, high: 110 }, at(28, 23, 50))).toBe("≈ 1 h 40 min · done ≈ tomorrow 01:30");
    expect(formatRemaining(71 * 60_000, at(28, 12, 0))).toBe("~1 h 10 min left · done ≈ 13:11");
  });
});

describe("formatCost", () => {
  it("renders a toggle's added time as a signed range", () => {
    expect(formatCost({ low: 3, high: 6 })).toBe("+3–6 min");
    expect(formatCost({ low: 0, high: 1 })).toBe("+≤1 min");
    expect(formatCost({ low: 0, high: 0 })).toBe("+0 min");
    expect(formatCost({ low: 5, high: 5 })).toBe("+5 min");
    expect(formatCost({ low: 60, high: 90 })).toBe("+1 h–1 h 30 min");
  });
});

describe("formatStartedAt", () => {
  it("shows the time today, the date otherwise, nothing when unparseable", () => {
    const now = at(29, 10, 0);
    expect(formatStartedAt(new Date(at(29, 8, 7)).toISOString(), now)).toBe("08:07");
    expect(formatStartedAt(new Date(at(28, 23, 10)).toISOString(), now)).toBe("Sep 28 23:10");
    expect(formatStartedAt("not a date", now)).toBe("");
  });
});
