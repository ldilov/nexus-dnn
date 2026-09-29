import { globalStyle, style, styleVariants } from "@vanilla-extract/css";
import { c, d, font, motion, pulseDot, r, shadow } from "./tokens.css";

const narrow = "(max-width: 640px)";
const wide = "(min-width: 1120px)";

export const root = style({
  position: "relative",
  isolation: "isolate",
  minHeight: "100%",
  boxSizing: "border-box",
  padding: `${d[7]} ${d[7]} ${d[8]}`,
  background: c.surface,
  color: c.text,
  fontFamily: font.ui,
  fontSize: "14px",
  lineHeight: 1.5,
  overflowX: "clip",
  "::before": {
    content: '""',
    position: "absolute",
    zIndex: -1,
    top: "-120px",
    left: "-80px",
    width: "520px",
    height: "360px",
    borderRadius: "50%",
    background: c.accentGlow,
    filter: "blur(60px)",
    pointerEvents: "none",
  },
  "@media": { [narrow]: { padding: `${d[5]} ${d[3]} ${d[7]}` } },
});

globalStyle(`${root} *, ${root} *::before, ${root} *::after`, { boxSizing: "border-box" });

export const icon = style({
  fontFamily: '"Material Symbols Outlined"',
  fontWeight: "normal",
  fontStyle: "normal",
  fontSize: "18px",
  lineHeight: 1,
  letterSpacing: "normal",
  textTransform: "none",
  display: "inline-block",
  whiteSpace: "nowrap",
  direction: "ltr",
  fontFeatureSettings: '"liga"',
  WebkitFontSmoothing: "antialiased",
  userSelect: "none",
});

export const layout = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr)",
  gap: d[6],
  alignItems: "start",
  "@media": { [wide]: { gridTemplateColumns: "minmax(0, 1.2fr) minmax(360px, 0.8fr)" } },
});

const barClearance = "calc(var(--generate-bar-h, 0px) + env(safe-area-inset-bottom, 0px))";

export const composeColumn = style({
  display: "flex",
  flexDirection: "column",
  gap: d[4],
  minWidth: 0,
  paddingBottom: barClearance,
  scrollPaddingBottom: barClearance,
});

export const runColumn = style({
  minWidth: 0,
  "@media": {
    [wide]: {
      position: "sticky",
      top: d[5],
      maxHeight: [`calc(100vh - 2 * ${d[5]})`, `calc(100cqh - 2 * ${d[5]})`],
      overflowY: "auto",
      overscrollBehavior: "contain",
      borderRadius: r.container,
    },
  },
});

export const section = style({
  background: c.low,
  borderRadius: r.panel,
  padding: "var(--pad-card, 22px)",
  display: "flex",
  flexDirection: "column",
  gap: d[4],
  "@media": { [narrow]: { padding: d[4] } },
});

export const sectionHead = style({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: d[3],
  flexWrap: "wrap",
});

export const sectionTitle = style({
  margin: 0,
  display: "flex",
  alignItems: "baseline",
  gap: d[3],
  fontSize: "15px",
  fontWeight: 600,
  letterSpacing: "-0.01em",
});

export const stepIndex = style({
  fontFamily: font.mono,
  fontSize: "11px",
  fontWeight: 500,
  color: c.accent,
  letterSpacing: "0.12em",
});

export const eyebrow = style({
  fontFamily: font.mono,
  fontSize: "10.5px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: c.textMuted,
});

export const label = style({ fontSize: "12.5px", fontWeight: 500, color: c.textSoft });

export const hint = style({ margin: 0, fontSize: "12.5px", color: c.textMuted, maxWidth: "64ch" });

export const mono = style({ fontFamily: font.mono, fontVariantNumeric: "tabular-nums" });

export const field = style({ display: "flex", flexDirection: "column", gap: d[2], minWidth: 0 });

export const row = style({ display: "flex", alignItems: "center", gap: d[3], flexWrap: "wrap" });

const focusable = {
  outline: "none",
  transition: `background ${motion.fast} ${motion.ease}, box-shadow ${motion.fast} ${motion.ease}, color ${motion.fast} ${motion.ease}`,
} as const;

export const input = style({
  ...focusable,
  width: "100%",
  background: c.floor,
  border: "none",
  borderRadius: r.control,
  color: c.text,
  padding: `${d[2]} ${d[3]}`,
  minHeight: "36px",
  fontFamily: "inherit",
  fontSize: "14px",
  boxShadow: `inset 0 0 0 1px ${c.hairline}`,
  "@media": { [narrow]: { minHeight: "44px", fontSize: "16px" } },
  selectors: {
    "&:hover": { boxShadow: `inset 0 0 0 1px ${c.outline}` },
    "&:focus-visible": { boxShadow: `inset 0 0 0 1px ${c.accent}, 0 0 0 3px ${c.accentGlow}` },
    "&:disabled": { opacity: 0.5, cursor: "not-allowed" },
    "&::placeholder": { color: c.textMuted },
  },
});

export const textarea = style([input, { minHeight: "112px", resize: "vertical", lineHeight: 1.55 }]);

export const monoInput = style([input, { fontFamily: font.mono, fontVariantNumeric: "tabular-nums" }]);

const buttonBase = style({
  ...focusable,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: d[2],
  minHeight: "var(--control-md, 32px)",
  padding: `0 ${d[3]}`,
  border: "none",
  borderRadius: r.control,
  fontFamily: "inherit",
  fontSize: "13px",
  fontWeight: 500,
  cursor: "pointer",
  textDecoration: "none",
  whiteSpace: "nowrap",
  "@media": { [narrow]: { minHeight: "44px" } },
  selectors: {
    "&:focus-visible": { boxShadow: shadow.focus },
    "&:disabled, &[aria-disabled='true']": { opacity: 0.45, cursor: "not-allowed" },
  },
});

export const button = styleVariants({
  ghost: [
    buttonBase,
    {
      background: c.high,
      color: c.text,
      selectors: { "&:hover:not(:disabled)": { background: c.highest } },
    },
  ],
  quiet: [
    buttonBase,
    {
      background: "transparent",
      color: c.textSoft,
      selectors: { "&:hover:not(:disabled)": { background: "rgba(255,255,255,0.04)", color: c.text } },
    },
  ],
  accent: [
    buttonBase,
    {
      background: c.accent,
      color: "var(--on-primary, #39008c)",
      fontWeight: 600,
      selectors: { "&:hover:not(:disabled)": { boxShadow: shadow.glow } },
    },
  ],
  icon: [
    buttonBase,
    {
      width: "var(--control-md, 32px)",
      "@media": { [narrow]: { width: "44px" } },
      padding: 0,
      background: "transparent",
      color: c.textMuted,
      selectors: { "&:hover:not(:disabled)": { background: "rgba(255,255,255,0.04)", color: c.text } },
    },
  ],
  write: [
    buttonBase,
    {
      background: c.magma,
      color: c.onMagma,
      fontWeight: 600,
      selectors: {
        "&:hover:not(:disabled):not([aria-disabled='true'])": { boxShadow: `0 0 16px ${c.magmaGlow}` },
        "&:focus-visible": { boxShadow: `0 0 0 2px ${c.surface}, 0 0 0 4px ${c.magma}` },
      },
    },
  ],
  danger: [
    buttonBase,
    {
      background: c.high,
      color: c.errorText,
      selectors: { "&:hover:not(:disabled)": { background: c.highest } },
    },
  ],
});

export const segmented = style({
  display: "inline-flex",
  alignSelf: "flex-start",
  maxWidth: "100%",
  flexWrap: "wrap",
  gap: "2px",
  padding: "3px",
  background: c.floor,
  borderRadius: r.card,
  "@media": { [narrow]: { gap: "4px" } },
});

export const segment = style({
  ...focusable,
  minHeight: "30px",
  minWidth: "44px",
  "@media": { [narrow]: { minHeight: "44px" } },
  padding: `0 ${d[3]}`,
  border: "none",
  borderRadius: r.control,
  background: "transparent",
  color: c.textSoft,
  fontFamily: font.mono,
  fontSize: "12.5px",
  fontVariantNumeric: "tabular-nums",
  cursor: "pointer",
  selectors: {
    "&:hover:not(:disabled)": { background: c.high, color: c.text },
    "&:focus-visible": { boxShadow: `inset 0 0 0 2px ${c.accent}` },
    '&[aria-checked="true"]': { background: c.highest, color: c.accent, boxShadow: `inset 0 -2px 0 ${c.accent}` },
    "&:disabled": { opacity: 0.4, cursor: "not-allowed" },
  },
});

export const chip = style({
  display: "inline-flex",
  alignItems: "center",
  gap: d[2],
  height: "var(--chip-h, 24px)",
  padding: `0 ${d[3]}`,
  borderRadius: r.pill,
  background: c.highest,
  color: c.textSoft,
  fontFamily: font.mono,
  fontSize: "11px",
  letterSpacing: "0.04em",
  whiteSpace: "nowrap",
});

const dotBase = style({ width: "6px", height: "6px", borderRadius: "50%", flexShrink: 0 });

export const dot = styleVariants({
  idle: [dotBase, { background: c.outline }],
  running: [
    dotBase,
    {
      background: c.accent,
      animation: `${pulseDot} 1.5s ease-in-out infinite`,
      "@media": { "(prefers-reduced-motion: reduce)": { animation: "none" } },
    },
  ],
  ok: [dotBase, { background: c.live }],
  warn: [dotBase, { background: c.warn }],
  failed: [dotBase, { background: c.error }],
});

export const banner = style({
  display: "grid",
  gridTemplateColumns: "auto 1fr",
  alignItems: "start",
  gap: d[3],
  padding: `${d[3]} ${d[4]}`,
  borderRadius: r.card,
  background: c.base,
  fontSize: "13px",
  color: c.textSoft,
});

export const bannerTone = styleVariants({
  warn: { color: c.warnText },
  error: { color: c.errorText },
  info: {},
});

export const headingReset = style({ margin: 0, fontWeight: 400 });

export const srOnly = style({
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
});
