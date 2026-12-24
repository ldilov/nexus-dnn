import type { CSSProperties } from "react";
import type { JobStatus, StatusMeta, Voice } from "./storyboard_data";
import * as css from "./storyboard.css";

export const HEADER_ROW: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 };
export const AUDIO_STYLE: CSSProperties = { width: "100%", height: 32, marginTop: 8, display: "block" };
export const TEXTAREA_STYLE: CSSProperties = {
  width: "100%", minHeight: 220, padding: 14, background: "var(--surface-floor, #000)",
  border: "1px solid rgba(70,72,74,0.3)", borderRadius: 12, color: "var(--on-surface)",
  fontFamily: "var(--font-mono)", fontSize: 14, lineHeight: 1.7, resize: "vertical", outline: "none",
};

export function runRadius(runStart: boolean, runEnd: boolean): CSSProperties {
  return {
    borderTopLeftRadius: runStart ? 4 : 0,
    borderBottomLeftRadius: runStart ? 4 : 0,
    borderTopRightRadius: runEnd ? 4 : 0,
    borderBottomRightRadius: runEnd ? 4 : 0,
  };
}

export function segStyle(
  selected: boolean,
  voice: Voice | null,
  hovered: boolean,
  kind: "narration" | "dialogue",
  runStart: boolean,
  runEnd: boolean,
): CSSProperties {
  // No horizontal padding so adjacent words in a run touch — the trailing
  // whitespace carried in each word's text bridges the fill into one phrase.
  const base: CSSProperties = { padding: "2px 0", cursor: "pointer", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" };
  const aRGB = "186,158,255";
  if (selected) {
    return { ...base, ...runRadius(runStart, runEnd), background: `rgba(${aRGB},0.16)`, boxShadow: `inset 0 -2px 0 rgba(${aRGB},0.7)`, color: "var(--on-surface)" };
  }
  if (voice) {
    return { ...base, ...runRadius(runStart, runEnd), background: `rgba(${voice.rgb},${hovered ? 0.2 : 0.11})`, boxShadow: `inset 0 -2px 0 ${voice.color}`, color: "var(--on-surface)" };
  }
  return { ...base, color: kind === "dialogue" ? "var(--on-surface)" : "var(--on-surface-variant)" };
}

export function markerStyle(v: Voice): CSSProperties {
  return { color: v.color, background: `rgba(${v.rgb},0.18)`, boxShadow: `inset 0 0 0 1px rgba(${v.rgb},0.45)` };
}

export function castRowStyle(v: Voice, active: boolean): CSSProperties {
  // Layout lives in the css.castRow class; only the active accent is inline so
  // the class :hover background still applies to inactive rows.
  if (!active) return {};
  return {
    border: `1px solid rgba(${v.rgb},0.5)`,
    background: `rgba(${v.rgb},0.12)`,
  };
}

export function castMonoStyle(v: Voice): CSSProperties {
  return {
    width: 28, height: 28, borderRadius: 8, display: "flex", alignItems: "center",
    justifyContent: "center", flexShrink: 0, fontFamily: "var(--font-mono)",
    fontSize: 12, fontWeight: 700, color: v.color, background: `rgba(${v.rgb},0.16)`,
    boxShadow: `inset 0 0 0 1px rgba(${v.rgb},0.4)`,
  };
}

export function castNameStyle(active: boolean): CSSProperties {
  return {
    fontSize: 12, fontWeight: 600,
    color: active ? "var(--on-surface, #e3e3e3)" : "var(--on-surface-variant, #c4c7c5)",
    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
  };
}

export const CAST_SEARCH_ICON: CSSProperties = { position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)", fontSize: 15, color: "var(--on-surface-muted)", pointerEvents: "none" };
export const CAST_ROLE_STYLE: CSSProperties = { fontFamily: "var(--font-mono)", fontSize: 8.5, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--on-surface-muted)" };
export const CAST_SUB_STYLE: CSSProperties = { fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.02em", color: "var(--on-surface-muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" };

export function emoBtnStyle(v: Voice, active: boolean): CSSProperties {
  return {
    border: `1px solid ${active ? `rgba(${v.rgb},0.45)` : "rgba(120,124,128,0.35)"}`,
    background: active ? `rgba(${v.rgb},0.14)` : "var(--surface-raised, rgba(255,255,255,0.05))",
    color: active ? v.color : "var(--on-surface-variant, #c4c7c5)",
  };
}

export function assignBtnStyle(v: Voice): CSSProperties {
  return {
    flex: 1, height: 38, borderRadius: 9, border: "none", cursor: "pointer",
    fontFamily: "var(--font-ui)", fontSize: 13, fontWeight: 600, color: v.onColor, background: v.color,
    boxShadow: `0 0 18px rgba(${v.rgb},0.45)`, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 7,
    transition: "filter .15s",
  };
}

export function cardStyle(v: Voice, active: boolean): CSSProperties {
  return {
    background: active ? "var(--surface-high, #1d2023)" : "var(--surface-low, #111416)",
    transform: active ? "translateY(-2px)" : "none",
    boxShadow: active
      ? `inset 3px 0 0 ${v.color}, 0 0 0 1px rgba(${v.rgb},0.4), 0 12px 28px rgba(0,0,0,0.5)`
      : `inset 3px 0 0 ${v.color}`,
  };
}

export function brokenCardStyle(active: boolean): CSSProperties {
  const broken = "var(--error, #ff6e84)";
  return {
    background: active ? "var(--surface-high, #1d2023)" : "var(--surface-low, #111416)",
    transform: active ? "translateY(-2px)" : "none",
    boxShadow: active
      ? `inset 3px 0 0 ${broken}, 0 0 0 1px rgba(255,110,132,0.45), 0 12px 28px rgba(0,0,0,0.5)`
      : `inset 3px 0 0 ${broken}, 0 0 0 1px rgba(255,110,132,0.32)`,
  };
}

export const BROKEN_HINT: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  marginTop: 6,
  fontFamily: "var(--font-ui)",
  fontSize: 10.5,
  fontWeight: 500,
  color: "var(--error, #ff6e84)",
};

export function emotionChipStyle(v: Voice): CSSProperties {
  return {
    fontFamily: "var(--font-mono)", fontSize: 9.5, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase",
    padding: "3px 8px", borderRadius: 6, color: v.color, background: `rgba(${v.rgb},0.12)`, border: `1px solid rgba(${v.rgb},0.22)`,
  };
}

export function statusDotStyle(meta: StatusMeta): CSSProperties {
  return {
    width: 7, height: 7, borderRadius: "50%", background: meta.color, boxShadow: `0 0 8px ${meta.glow}`,
    animation: meta.pulse ? `${css.pulse} 1.5s ease-in-out infinite` : "none", flexShrink: 0,
  };
}

export function statusLabelStyle(meta: { color: string }, status: JobStatus): CSSProperties {
  return { fontFamily: "var(--font-ui)", fontSize: 10.5, fontWeight: 500, color: status === "queued" ? "var(--on-surface-variant)" : meta.color };
}

export function scanStyle(v: Voice): CSSProperties {
  return { position: "absolute", top: 0, bottom: 0, width: "30%", background: `linear-gradient(90deg, transparent, ${v.color}, transparent)`, animation: `${css.scan} 1.1s linear infinite` };
}
