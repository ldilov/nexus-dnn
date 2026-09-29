import { style } from "@vanilla-extract/css";
import { c, d, font, motion, r, shadow } from "../tokens.css";

export const promptFoot = style({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  gap: d[3],
  flexWrap: "wrap",
});

export const kbd = style({
  fontFamily: font.mono,
  fontSize: "10.5px",
  color: c.textMuted,
  padding: "2px 6px",
  borderRadius: r.control,
  background: c.base,
});

export const timeline = style({
  display: "flex",
  flexDirection: "column",
  gap: d[3],
  padding: d[3],
  borderRadius: r.card,
  background: c.base,
});

export const timelineHead = style({ display: "flex", alignItems: "center", gap: d[3], flexWrap: "wrap" });

export const disclosure = style({
  display: "inline-flex",
  alignItems: "center",
  gap: d[2],
  padding: `${d[1]} ${d[2]}`,
  border: "none",
  borderRadius: r.control,
  background: "transparent",
  color: c.text,
  fontFamily: "inherit",
  fontSize: "13px",
  fontWeight: 500,
  cursor: "pointer",
  outline: "none",
  "@media": { "(max-width: 640px)": { minHeight: "44px" } },
  selectors: {
    "&:hover": { background: "rgba(255,255,255,0.04)" },
    "&:focus-visible": { boxShadow: shadow.focus },
  },
});

export const count = style({ fontSize: "11px", color: c.textMuted });

export const reel = style({
  display: "flex",
  flex: "1 1 160px",
  gap: "3px",
  margin: 0,
  padding: 0,
  listStyle: "none",
  minWidth: 0,
  "@media": { "(max-width: 640px)": { flexWrap: "wrap" } },
});

export const reelItem = style({
  flex: "1 1 0",
  minWidth: "6px",
  maxWidth: "48px",
  "@media": { "(max-width: 640px)": { flex: "0 0 44px", minWidth: "44px" } },
});

export const reelCell = style({
  display: "block",
  width: "100%",
  height: "14px",
  padding: 0,
  border: "none",
  borderRadius: "3px",
  "@media": { "(max-width: 640px)": { height: "44px" } },
  background: c.highest,
  cursor: "pointer",
  outline: "none",
  transition: `background ${motion.fast} ${motion.ease}, transform ${motion.fast} ${motion.spring}`,
  selectors: {
    "&:hover": { background: c.bright, transform: "scaleY(1.25)" },
    "&:focus-visible": { boxShadow: `0 0 0 2px ${c.accent}` },
  },
});

export const reelCellSet = style({
  background: c.magma,
  selectors: { "&:hover": { background: c.magmaDim } },
});

export const rows = style({
  display: "flex",
  flexDirection: "column",
  gap: d[1],
  maxHeight: "420px",
  overflowY: "auto",
  selectors: { "&[hidden]": { display: "none" } },
});

export const rowItem = style({
  display: "grid",
  gridTemplateColumns: "92px minmax(0, 1fr) 32px",
  alignItems: "center",
  gap: d[2],
  padding: `${d[1]} ${d[1]} ${d[1]} ${d[2]}`,
  borderRadius: r.control,
  boxShadow: "inset 2px 0 0 transparent",
  "@media": {
    "(max-width: 480px)": { gridTemplateColumns: "minmax(0, 1fr) 32px" },
  },
});

export const rowItemSet = style({ boxShadow: `inset 2px 0 0 ${c.magma}`, background: c.magmaWash });

export const rowLabel = style({
  display: "flex",
  flexDirection: "column",
  fontSize: "11.5px",
  color: c.textSoft,
  lineHeight: 1.3,
  "@media": {
    "(max-width: 480px)": { gridColumn: "1 / -1", flexDirection: "row", gap: d[2] },
  },
});

export const rowTime = style({ fontSize: "10.5px", color: c.textMuted });

export const rowSpacer = style({ width: "32px" });
