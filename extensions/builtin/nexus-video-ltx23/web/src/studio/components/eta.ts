import type { MinutesRange } from "../domain";

const ROUND_LONG_TO_MIN = 5;
const MS_PER_MIN = 60_000;
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

/** The one duration shape used for every ETA: "45 min", "1 h 5 min", "2 h". */
export function formatDuration(minutes: number): string {
  const whole = Math.max(1, Math.round(minutes));
  if (whole < 60) return `${whole} min`;
  const rounded = Math.round(whole / ROUND_LONG_TO_MIN) * ROUND_LONG_TO_MIN;
  const hours = Math.floor(rounded / 60);
  const rest = rounded % 60;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

export function midMinutes(range: MinutesRange): number {
  return (range.low + range.high) / 2;
}

function sameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** Local wall-clock time `minutes` after `fromMs`: "01:40", "tomorrow 01:40" or "Wed 01:40". */
export function finishClock(fromMs: number, minutes: number): string {
  const from = new Date(fromMs);
  const at = new Date(fromMs + Math.max(0, minutes) * MS_PER_MIN);
  const hhmm = `${String(at.getHours()).padStart(2, "0")}:${String(at.getMinutes()).padStart(2, "0")}`;
  if (sameDay(from, at)) return hhmm;
  const tomorrow = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  return sameDay(tomorrow, at) ? `tomorrow ${hhmm}` : `${WEEKDAYS[at.getDay()]} ${hhmm}`;
}

/** "≈ 1 h 35 min", plus " incl. ≈ 45 min finishing" when RIFE/upscale add a finishing pass. */
export function formatTotal(range: MinutesRange, finishing?: MinutesRange): string {
  const extra = finishing && finishing.high > 0 ? ` incl. ≈ ${formatDuration(midMinutes(finishing))} finishing` : "";
  return `≈ ${formatDuration(midMinutes(range))}${extra}`;
}

/** Total plus absolute finish time: "≈ 1 h 50 min · done ≈ 01:52". */
export function formatEstimate(range: MinutesRange, fromMs: number, finishing?: MinutesRange): string {
  return `${formatTotal(range, finishing)} · done ≈ ${finishClock(fromMs, midMinutes(range))}`;
}

/** "~1 h 10 min left · done ≈ 01:52" for a live run. */
export function formatRemaining(leftMs: number, nowMs: number): string {
  const minutes = leftMs / MS_PER_MIN;
  return `~${formatDuration(minutes)} left · done ≈ ${finishClock(nowMs, minutes)}`;
}

/** Time a toggle adds, e.g. "+4–6 min"; sub-minute costs read "+≤1 min". */
export function formatCost(range: MinutesRange): string {
  if (range.high <= 0) return "+0 min";
  if (range.low <= 0) return `+≤${formatDuration(range.high)}`;
  if (range.low === range.high) return `+${formatDuration(range.high)}`;
  return range.high < 60 ? `+${range.low}–${range.high} min` : `+${formatDuration(range.low)}–${formatDuration(range.high)}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/** When a run started: "23:10" today, else "Sep 28 23:10"; empty for an unparseable stamp. */
export function formatStartedAt(iso: string, nowMs: number): string {
  const at = Date.parse(iso);
  if (!Number.isFinite(at)) return "";
  const hhmm = finishClock(at, 0);
  const date = new Date(at);
  return sameDay(date, new Date(nowMs)) ? hhmm : `${MONTHS[date.getMonth()]} ${date.getDate()} ${hhmm}`;
}
