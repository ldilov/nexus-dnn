import { style } from "@vanilla-extract/css";
import { c, d, font, motion, r, shadow } from "../tokens.css";

const THUMB_WIDTH = "80px";

export const row = style({
  display: "grid",
  gridTemplateColumns: "auto minmax(0, 1fr)",
  alignItems: "center",
  gap: d[4],
  "@media": { "(max-width: 480px)": { gridTemplateColumns: "minmax(0, 1fr)" } },
});

export const thumb = style({
  position: "relative",
  display: "grid",
  placeItems: "center",
  flex: "none",
  width: THUMB_WIDTH,
  height: THUMB_WIDTH,
  padding: 0,
  border: "none",
  borderRadius: r.card,
  background: c.floor,
  color: c.textSoft,
  overflow: "hidden",
  cursor: "pointer",
  outline: "none",
  transition: `box-shadow ${motion.fast} ${motion.ease}`,
  selectors: {
    "&:hover": { boxShadow: `inset 0 0 0 1px ${c.hairline}` },
    "&:focus-visible": { boxShadow: shadow.focus },
    '&[aria-busy="true"]': { cursor: "progress" },
  },
});

export const thumbEmpty = style({ gridColumn: "1 / -1", width: "100%", maxWidth: "240px", height: "auto", minHeight: "96px" });

export const thumbDragging = style({ boxShadow: `inset 0 0 0 2px ${c.accent}`, background: c.accentWash });

export const image = style({ width: "100%", height: "100%", objectFit: "cover", display: "block" });

export const placeholder = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: d[1],
  padding: d[3],
  textAlign: "center",
  fontSize: "13px",
});

export const placeholderHint = style({ fontFamily: font.mono, fontSize: "11px", color: c.textMuted });

export const meta = style({ display: "flex", flexDirection: "column", gap: d[2], flex: "1 1 200px", minWidth: 0 });

export const metaText = style({
  fontSize: "11.5px",
  color: c.textSoft,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const actions = style({ display: "flex", gap: d[2], flexWrap: "wrap" });
