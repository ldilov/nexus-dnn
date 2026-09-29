import { createVar, globalStyle, style } from "@vanilla-extract/css";
import { c, d, font, r } from "../tokens.css";
import { monoInput } from "../studio.css";

const narrow = "(max-width: 640px)";
const TOUCH = "44px";

export const maxHeight = createVar();

export const body = style({ display: "flex", flexDirection: "column", gap: d[4], minWidth: 0 });

globalStyle(`${body} [role="radio"]`, { transition: "none" });

export const stack = style({ display: "flex", flexDirection: "column", gap: d[2], minWidth: 0 });

export const group = style({ display: "flex", flexDirection: "column", gap: d[2], minWidth: 0 });

export const subpanel = style({
  display: "flex",
  flexDirection: "column",
  gap: d[3],
  padding: d[3],
  borderRadius: r.card,
  background: c.base,
});

export const nested = style({
  display: "flex",
  flexDirection: "column",
  gap: d[2],
  marginLeft: d[4],
  padding: d[3],
  borderRadius: r.card,
  background: c.base,
  "@media": { [narrow]: { marginLeft: 0 } },
});

export const fieldPair = style({
  display: "flex",
  alignItems: "flex-start",
  gap: d[2],
  flexWrap: "wrap",
  "@media": { [narrow]: { flexDirection: "column" } },
});

export const pairSep = style({
  alignSelf: "flex-start",
  marginTop: "26px",
  color: c.textMuted,
  fontFamily: font.mono,
  "@media": { [narrow]: { marginTop: 0, transform: "rotate(90deg)", alignSelf: "flex-start" } },
});

export const numField = style({ display: "flex", flexDirection: "column", gap: d[1], minWidth: 0 });

export const numRow = style({ display: "flex", alignItems: "center", gap: d[2] });

export const numInput = style([
  monoInput,
  { width: "84px", textAlign: "end", "@media": { [narrow]: { minHeight: TOUCH, fontSize: "16px" } } },
]);

export const revert = style({ minHeight: "32px", "@media": { [narrow]: { minHeight: TOUCH } } });

export const fieldError = style({ margin: 0, fontSize: "12.5px", color: c.errorText, maxWidth: "36ch" });

export const unit = style({ color: c.textMuted, fontFamily: font.mono, fontSize: "11px" });

export const cost = style({ fontFamily: font.mono, fontSize: "11px", fontVariantNumeric: "tabular-nums", color: c.textSoft });

export const inlineRow = style({ display: "flex", alignItems: "center", gap: d[3], flexWrap: "wrap" });

export const notice = style({ display: "flex", alignItems: "center", gap: d[3], flexWrap: "wrap" });

export const noticeText = style({ display: "inline-flex", alignItems: "center", gap: d[2], margin: 0, fontSize: "12.5px" });

export const noticeWarn = style({ color: c.warnText });

export const noticeInfo = style({ color: c.textMuted });

export const result = style({ display: "flex", flexDirection: "column", gap: d[2] });

export const sentence = style({
  margin: 0,
  fontFamily: font.mono,
  fontSize: "12.5px",
  fontVariantNumeric: "tabular-nums",
  color: c.text,
});

export const chips = style({ display: "flex", flexWrap: "wrap", gap: d[2] });

export const vfWrap = style({ display: "flex", flexDirection: "column", alignItems: "center", gap: d[2], minWidth: 0 });

export const vf = style({
  position: "relative",
  vars: { [maxHeight]: "440px" },
  maxWidth: "100%",
  borderRadius: r.card,
  background: c.floor,
  overflow: "hidden",
  "@media": { [narrow]: { vars: { [maxHeight]: "min(440px, 45vh)" } } },
});

export const vfEmpty = style({
  vars: { [maxHeight]: "240px" },
  "@media": { [narrow]: { vars: { [maxHeight]: "min(240px, 45vh)" } } },
});

export const vfPad = style({ boxShadow: `inset 0 0 0 1px ${c.hairline}` });

export const vfContent = style({ position: "absolute", inset: 0, display: "grid", placeItems: "center" });

export const vfContentPad = style({ outline: "1px dashed var(--outline-variant, #46484a)" });

export const vfImage = style({ width: "100%", height: "100%", objectFit: "cover", display: "block" });

export const vfPlaceholder = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: d[1],
  padding: d[4],
  textAlign: "center",
  fontSize: "14px",
  color: c.textSoft,
});

export const vfPlaceholderHint = style({ fontFamily: font.mono, fontSize: "11px", color: c.textMuted });

export const strip = style({ position: "absolute", background: "rgba(0, 0, 0, 0.62)", pointerEvents: "none" });

export const stripTop = style({ top: 0, left: 0, right: 0, boxShadow: `0 1px 0 ${c.hairline}` });

export const stripBottom = style({ bottom: 0, left: 0, right: 0, boxShadow: `0 -1px 0 ${c.hairline}` });

export const stripLeft = style({ top: 0, bottom: 0, left: 0, boxShadow: `1px 0 0 ${c.hairline}` });

export const stripRight = style({ top: 0, bottom: 0, right: 0, boxShadow: `-1px 0 0 ${c.hairline}` });

const corner = (x: "left" | "right", y: "top" | "bottom"): string =>
  [
    `linear-gradient(to ${x === "left" ? "right" : "left"}, ${c.accent} 18px, transparent 18px) ${x} ${y} / 100% 1.5px no-repeat`,
    `linear-gradient(to ${y === "top" ? "bottom" : "top"}, ${c.accent} 18px, transparent 18px) ${x} ${y} / 1.5px 100% no-repeat`,
  ].join(", ");

export const vfGuide = style({
  position: "absolute",
  inset: d[3],
  pointerEvents: "none",
  opacity: 0.55,
  background: [corner("left", "top"), corner("right", "top"), corner("left", "bottom"), corner("right", "bottom")].join(", "),
});

export const vfMeta = style({ display: "flex", alignItems: "center", gap: d[3], flexWrap: "wrap", width: "100%" });

export const targetHint = style({ margin: 0 });

export const kept = style({ position: "absolute", pointerEvents: "none", outline: `1px solid ${c.hairline}` });

export const cropScrim = style({ position: "absolute", background: "rgba(0, 0, 0, 0.62)", pointerEvents: "none" });

export const padBar = style({ position: "absolute", background: c.floor, pointerEvents: "none" });

export const vfContain = style({ width: "100%", height: "100%", objectFit: "contain", display: "block" });
