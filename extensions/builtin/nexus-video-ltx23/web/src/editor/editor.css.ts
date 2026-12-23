import { fontFace, globalStyle, style } from "@vanilla-extract/css";
import { c, d, font, r, shadow } from "../studio/tokens.css";

const captionFont = fontFace({
  src: 'url("/api/v1/extensions/nexus.video.ltx23/editor/font") format("truetype")',
  fontStyle: "normal",
  fontWeight: "100 900",
  fontDisplay: "swap",
});
export const root = style({
  color: c.text,
  background: c.surface,
  fontFamily: font.ui,
  minWidth: 0,
  width: "100%",
  padding: d[6],
  boxSizing: "border-box",
  display: "grid",
  gap: d[5],
  "@media": { "(max-width: 700px)": { padding: d[3], gap: d[3] } },
});
globalStyle(`${root} *`, { boxSizing: "border-box" });
globalStyle(`${root} button, ${root} input, ${root} select, ${root} textarea`, { font: "inherit" });
globalStyle(
  `${root} button:focus-visible, ${root} input:focus-visible, ${root} select:focus-visible, ${root} textarea:focus-visible, ${root} a:focus-visible`,
  { outline: `2px solid ${c.accent}`, outlineOffset: 3 },
);
globalStyle(`${root} button:disabled`, { opacity: 0.4, cursor: "not-allowed" });
globalStyle(`${root} [data-editor-shortcuts]:focus-visible`, {
  outline: `2px solid ${c.accent}`,
  outlineOffset: 3,
});
export const header = style({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: d[4],
  flexWrap: "wrap",
});
export const eyebrow = style({
  fontFamily: font.mono,
  fontSize: 10,
  letterSpacing: "0.17em",
  color: c.textMuted,
  textTransform: "uppercase",
  margin: `0 0 ${d[2]}`,
});
export const title = style({
  margin: 0,
  fontSize: "clamp(30px, 4vw, 46px)",
  letterSpacing: "-0.035em",
  lineHeight: 1.1,
  fontWeight: 600,
});
export const row = style({
  display: "flex",
  alignItems: "center",
  gap: d[2],
  flexWrap: "wrap",
  minWidth: 0,
});
export const toolbar = style([
  row,
  { justifyContent: "space-between", padding: d[3], background: c.low, borderRadius: r.card },
]);
export const button = style({
  border: 0,
  borderRadius: r.control,
  color: c.textSoft,
  background: c.high,
  padding: "9px 12px",
  minHeight: 36,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 6,
  textDecoration: "none",
  fontSize: 12,
  transition: "background 150ms",
  selectors: { "&:hover:not(:disabled)": { background: c.bright, color: c.text } },
});
export const primary = style([
  button,
  {
    background: c.magmaWash,
    color: c.magma,
    selectors: { "&:hover:not(:disabled)": { background: c.magma, color: c.onMagma } },
  },
]);
export const selected = style([button, { background: c.accentWash, color: c.accent }]);
export const shortcutHelp = style({
  minWidth: 0,
  maxWidth: "100%",
  selectors: { "&[open]": { flexBasis: "100%" } },
});
export const shortcutSummary = style([
  button,
  {
    width: "fit-content",
    listStyle: "none",
    padding: `${d[2]} ${d[3]}`,
    selectors: { "&:focus-visible": { outline: `2px solid ${c.accent}`, outlineOffset: 3 } },
  },
]);
globalStyle(`${shortcutSummary}::-webkit-details-marker`, { display: "none" });
export const shortcutContent = style({
  display: "grid",
  gap: d[3],
  marginTop: d[3],
  padding: d[3],
  background: c.base,
  borderRadius: r.card,
  minWidth: 0,
  maxWidth: 760,
});
export const shortcutList = style({
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
  gap: `${d[2]} ${d[5]}`,
  margin: 0,
  minWidth: 0,
});
export const shortcutRow = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
  gap: d[2],
  alignItems: "baseline",
  minWidth: 0,
  color: c.textSoft,
  fontSize: 12,
});
export const shortcutKeys = style({
  margin: 0,
  textAlign: "right",
  overflowWrap: "anywhere",
  fontFamily: font.mono,
  fontSize: 11,
  fontVariantNumeric: "tabular-nums",
  color: c.text,
});
globalStyle(`${shortcutKeys} kbd`, { font: "inherit" });
export const icon = style({
  fontFamily: '"Material Symbols Outlined"',
  fontWeight: 400,
  fontStyle: "normal",
  fontSize: 18,
  lineHeight: 1,
  letterSpacing: "normal",
  textTransform: "none",
  display: "inline-block",
  whiteSpace: "nowrap",
  wordWrap: "normal",
  direction: "ltr",
  fontFeatureSettings: '"liga"',
  WebkitFontSmoothing: "antialiased",
});
export const input = style({
  minWidth: 0,
  width: "100%",
  color: c.text,
  background: c.floor,
  border: 0,
  borderRadius: r.control,
  padding: "9px 10px",
  minHeight: 36,
  fontSize: 12,
});
export const mono = style({
  fontFamily: font.mono,
  fontSize: 11,
  fontVariantNumeric: "tabular-nums",
  color: c.textSoft,
});
export const titleInput = style([
  input,
  { width: 210, background: "transparent", fontWeight: 600, fontSize: 14 },
]);
export const layout = style({
  display: "grid",
  gridTemplateColumns: "minmax(185px, 230px) minmax(0, 1fr) minmax(240px, 300px)",
  gap: d[4],
  alignItems: "start",
  "@media": {
    "(max-width: 1180px)": { gridTemplateColumns: "190px minmax(0, 1fr)" },
    "(max-width: 720px)": { gridTemplateColumns: "minmax(0, 1fr)" },
  },
});
export const card = style({ background: c.low, borderRadius: r.panel, padding: d[4], minWidth: 0 });
export const inspector = style([
  card,
  { "@media": { "(max-width: 1180px)": { gridColumn: "1 / -1" } } },
]);
export const stack = style({ display: "grid", gap: d[3], minWidth: 0 });
export const heading = style({ fontSize: 13, fontWeight: 600, color: c.text, margin: 0 });
export const small = style({ fontSize: 11, lineHeight: 1.6, color: c.textMuted, margin: 0 });
export const field = style({
  display: "grid",
  gap: 5,
  color: c.textSoft,
  fontSize: 11,
  minWidth: 0,
});
export const fieldGrid = style({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: d[2],
});
export const asset = style({
  background: c.base,
  borderRadius: r.card,
  padding: d[3],
  display: "grid",
  gap: d[2],
});
export const truncated = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  minWidth: 0,
});
export const notice = style({
  padding: d[3],
  background: c.high,
  borderRadius: r.card,
  color: c.textSoft,
  fontSize: 12,
  lineHeight: 1.5,
  display: "grid",
  gap: d[2],
});
export const empty = style({
  padding: `${d[6]} ${d[4]}`,
  textAlign: "center",
  color: c.textMuted,
  fontSize: 12,
  lineHeight: 1.8,
});
export const previewColumn = style({ display: "grid", gap: d[3], minWidth: 0 });
export const preview = style({
  position: "relative",
  width: "100%",
  background: c.floor,
  overflow: "hidden",
  borderRadius: r.card,
  aspectRatio: "16 / 9",
  isolation: "isolate",
});
export const video = style({
  position: "absolute",
  maxWidth: "none",
  maxHeight: "none",
  transformOrigin: "top left",
});
export const caption = style({
  position: "absolute",
  left: "5%",
  right: "5%",
  textAlign: "center",
  whiteSpace: "pre-line",
  fontFamily: captionFont,
  lineHeight: 1.22,
  fontWeight: 400,
  overflowWrap: "anywhere",
  pointerEvents: "none",
});
export const transport = style([
  row,
  { justifyContent: "center", background: c.low, padding: d[2], borderRadius: r.card },
]);
export const range = style({
  accentColor: c.accent,
  minWidth: 50,
  width: "100%",
  cursor: "pointer",
});
export const timelineCard = style([card, { gridColumn: "1 / -1", display: "grid", gap: d[3] }]);
export const timelineScroll = style({
  overflowX: "auto",
  overflowY: "hidden",
  paddingBottom: d[2],
});
export const timeline = style({
  display: "flex",
  position: "relative",
  minHeight: 72,
  gap: 3,
  padding: "6px 0",
  touchAction: "pan-x",
});
export const timelineClip = style({
  position: "relative",
  flexShrink: 0,
  border: 0,
  borderRadius: r.control,
  background: c.high,
  color: c.textSoft,
  padding: "12px 10px",
  textAlign: "left",
  cursor: "pointer",
  overflow: "hidden",
  minWidth: 24,
  display: "grid",
  gap: 7,
  alignContent: "center",
  selectors: {
    '&[aria-pressed="true"]': {
      background: c.accentWash,
      color: c.accent,
      boxShadow: `inset 0 0 0 1px ${c.accent}`,
    },
  },
});
export const playhead = style({
  position: "absolute",
  top: 0,
  bottom: 0,
  width: 2,
  background: c.accent,
  pointerEvents: "none",
  zIndex: 2,
  boxShadow: shadow.glow,
});
export const captionLane = style({
  position: "relative",
  height: 30,
  marginTop: 5,
  background: c.floor,
  borderRadius: r.control,
});
export const audioLane = style({
  position: "relative",
  height: 42,
  marginTop: d[2],
  background: c.floor,
  borderRadius: r.control,
});
export const audioClip = style([
  timelineClip,
  {
    position: "absolute",
    top: 3,
    height: 36,
    padding: `${d[2]} ${d[3]}`,
    fontFamily: font.mono,
    fontSize: 11,
    whiteSpace: "nowrap",
    textOverflow: "ellipsis",
  },
]);
export const cueBlock = style({
  position: "absolute",
  top: 3,
  height: 24,
  padding: "4px 6px",
  borderRadius: 4,
  background: c.high,
  color: c.textSoft,
  fontSize: 10,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  border: 0,
  cursor: "pointer",
});
export const tabBar = style([
  row,
  { gap: 4, padding: 4, borderRadius: r.control, background: c.floor },
]);
export const keyRow = style({
  display: "grid",
  gridTemplateColumns: "1fr auto",
  gap: d[2],
  alignItems: "center",
});
export const cueEditor = style({
  display: "grid",
  gap: d[2],
  padding: d[3],
  borderRadius: r.card,
  background: c.base,
});
export const divider = style({ borderTop: `1px solid ${c.hairline}`, paddingTop: d[3] });
export const job = style({
  background: c.base,
  padding: d[3],
  borderRadius: r.card,
  display: "grid",
  gap: d[2],
});
export const progress = style({ width: "100%", height: 4, accentColor: c.accent });
export const checkbox = style({ accentColor: c.magma });
