import { style, styleVariants } from "@vanilla-extract/css";
import { c, d, font, motion, r } from "../tokens.css";

export const panel = style({
  display: "flex",
  flexDirection: "column",
  gap: d[4],
  padding: "var(--pad-card, 22px)",
  borderRadius: r.container,
  background: c.low,
  boxShadow: "var(--shadow-md, 0 12px 32px rgba(0, 0, 0, 0.4))",
  "@media": { "(max-width: 640px)": { padding: d[4] } },
});

export const panelHead = style({ display: "flex", alignItems: "center", justifyContent: "space-between", gap: d[3] });

export const runId = style({
  fontSize: "11px",
  color: c.textMuted,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  minWidth: 0,
});

export const idle = style({ display: "flex", flexDirection: "column", gap: d[3], padding: `${d[4]} 0` });

export const idleReel = style({ display: "flex", gap: "3px", flexWrap: "wrap" });

export const idleCell = style({
  width: "22px",
  height: "36px",
  borderRadius: "4px",
  background: c.base,
  boxShadow: `inset 0 0 0 1px ${c.hairline}`,
});

export const idleTitle = style({ margin: 0, fontSize: "18px", fontWeight: 600, letterSpacing: "-0.01em" });

export const statusRow = style({ display: "flex", gap: d[2], flexWrap: "wrap" });

export const counter = style({ display: "flex", alignItems: "baseline", gap: d[3] });

export const counterLabel = style({
  fontFamily: font.mono,
  fontSize: "10.5px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: c.textMuted,
});

export const counterValue = style({
  fontSize: "clamp(40px, 1.6rem + 3vw, 64px)",
  fontWeight: 600,
  letterSpacing: "-0.03em",
  lineHeight: 1,
  fontVariantNumeric: "tabular-nums",
});

export const counterTotal = style({ color: c.textMuted, fontWeight: 400 });

export const detail = style({ margin: 0, fontSize: "12px", color: c.textSoft });

export const progress = style({
  position: "relative",
  height: "6px",
  borderRadius: r.pill,
  background: c.floor,
  overflow: "hidden",
});

export const progressFill = style({
  position: "absolute",
  inset: "0 auto 0 0",
  borderRadius: r.pill,
  background: `linear-gradient(90deg, ${c.accentDim}, ${c.accent})`,
  boxShadow: `0 0 12px ${c.accentGlow}`,
  transition: `width ${motion.normal} ${motion.ease}`,
});

export const reel = style({
  display: "flex",
  flexDirection: "column",
  gap: "2px",
  margin: 0,
  padding: 0,
  listStyle: "none",
  maxHeight: "360px",
  overflowY: "auto",
  borderRadius: r.card,
});

export const reelRow = style({
  display: "grid",
  gridTemplateColumns: "auto auto auto 1fr auto auto",
  alignItems: "center",
  gap: d[3],
  minHeight: "44px",
  padding: `${d[1]} ${d[3]}`,
  background: c.base,
  fontSize: "12.5px",
  "@media": { "(max-width: 420px)": { gridTemplateColumns: "auto auto auto 1fr auto" } },
});

const thumbBox = style({
  display: "block",
  width: "64px",
  height: "36px",
  borderRadius: r.control,
  background: c.floor,
});

export const reelThumb = style([thumbBox, { objectFit: "cover" }]);

export const reelThumbEmpty = style([thumbBox, { boxShadow: `inset 0 0 0 1px ${c.high}` }]);

export const resultNotices = style({ display: "flex", flexDirection: "column", gap: d[2] });

export const reelTone = styleVariants({
  idle: { color: c.textMuted },
  running: { background: c.high, boxShadow: `inset 2px 0 0 ${c.accent}` },
  ok: {},
  failed: { background: c.high },
});

export const reelIndex = style({ fontSize: "11.5px", color: c.text });

export const reelTime = style({
  fontSize: "11px",
  color: c.textMuted,
  "@media": { "(max-width: 420px)": { display: "none" } },
});

export const reelStatus = style({ justifySelf: "end", fontSize: "12px", color: c.textSoft });

export const result = style({ display: "flex", flexDirection: "column", gap: d[3], margin: 0 });

export const video = style({
  width: "100%",
  maxHeight: "min(70vh, 640px)",
  borderRadius: r.card,
  background: c.floor,
  display: "block",
});

export const resultBar = style({ display: "flex", alignItems: "center", gap: d[3], flexWrap: "wrap" });

export const resultMeta = style({ display: "flex", flexDirection: "column", gap: "2px", flex: "1 1 160px", minWidth: 0 });

export const resultSpec = style({ fontSize: "11px", color: c.textSoft });

export const resultId = style({
  minWidth: 0,
  fontSize: "11.5px",
  color: c.text,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const actions = style({ display: "flex", justifyContent: "flex-end", gap: d[2], flexWrap: "wrap" });
