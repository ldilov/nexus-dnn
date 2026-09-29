import { style, styleVariants } from "@vanilla-extract/css";
import { c, d, font, motion, r, shadow } from "../tokens.css";

export const toggle = style({
  display: "flex",
  alignItems: "flex-start",
  gap: d[3],
  width: "100%",
  padding: d[3],
  border: "none",
  borderRadius: r.card,
  background: c.base,
  color: c.text,
  fontFamily: "inherit",
  textAlign: "start",
  cursor: "pointer",
  outline: "none",
  transition: `background ${motion.fast} ${motion.ease}`,
  "@media": { "(max-width: 640px)": { minHeight: "44px", padding: `${d[3]} ${d[3]}` } },
  selectors: {
    "&:hover": { background: c.high },
    "&:focus-visible": { boxShadow: shadow.focus },
  },
});

export const track = style({
  position: "relative",
  flexShrink: 0,
  width: "34px",
  height: "20px",
  marginTop: "1px",
  borderRadius: r.pill,
  background: c.floor,
  boxShadow: `inset 0 0 0 1px ${c.hairline}`,
  transition: `background ${motion.fast} ${motion.ease}`,
  selectors: {
    [`${toggle}[aria-checked="true"] &`]: { background: c.accentDim, boxShadow: "none" },
  },
});

export const thumb = style({
  position: "absolute",
  top: "3px",
  left: "3px",
  width: "14px",
  height: "14px",
  borderRadius: "50%",
  background: c.textSoft,
  transition: `transform ${motion.normal} ${motion.spring}, background ${motion.fast} ${motion.ease}`,
  selectors: {
    [`${toggle}[aria-checked="true"] &`]: { transform: "translateX(14px)", background: c.text },
  },
  "@media": { "(prefers-reduced-motion: reduce)": { transition: "none" } },
});

export const toggleText = style({ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0 });

export const toggleLabel = style({ fontSize: "13.5px", fontWeight: 500 });

export const toggleDesc = style({ fontSize: "12px", color: c.textMuted });


const BAR_GAP = "2px";

export const timeline = style({
  display: "flex",
  gap: BAR_GAP,
  margin: 0,
  padding: 0,
  listStyle: "none",
  alignItems: "flex-start",
});

export const timelineItem = style({
  display: "flex",
  flexDirection: "column",
  gap: d[1],
  flexBasis: 0,
  minWidth: 0,
});

export const timelineItemLabelled = style({ minWidth: "68px" });

export const timelineBlock = style({ display: "block", height: "8px", borderRadius: "2px", background: c.outline });

export const timelineState = styleVariants({
  ready: {},
  pending: { background: c.highest },
  running: { background: c.accent },
  done: { background: c.textSoft },
});

export const timelineLabel = style({
  fontFamily: font.mono,
  fontVariantNumeric: "tabular-nums",
  fontSize: "11px",
  color: c.textMuted,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const timelineLabelState = styleVariants({
  ready: {},
  pending: { color: c.textMuted },
  running: { color: c.accent },
  done: { color: c.text },
});
