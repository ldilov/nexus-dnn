import { style } from "@vanilla-extract/css";
import { c, d, font, motion, r, shadow } from "../tokens.css";

export const shell = style({
  display: "flex",
  flexDirection: "column",
  gap: d[2],
  marginTop: d[4],
  padding: `${d[4]} var(--pad-card, 22px)`,
  borderRadius: r.container,
  background: c.low,
  "@media": { "(max-width: 640px)": { padding: d[4] } },
});

export const list = style({ display: "flex", flexDirection: "column", gap: "2px", margin: 0, padding: 0, listStyle: "none" });

export const item = style({ display: "flex", alignItems: "stretch", gap: "2px" });

export const row = style({
  flex: 1,
  display: "grid",
  gridTemplateColumns: "auto minmax(0, 1fr)",
  alignItems: "center",
  gap: d[3],
  minHeight: "44px",
  padding: `${d[1]} ${d[3]}`,
  border: "none",
  borderRadius: r.control,
  background: c.base,
  color: c.text,
  fontFamily: "inherit",
  textAlign: "start",
  cursor: "pointer",
  outline: "none",
  transition: `background ${motion.fast} ${motion.ease}`,
  selectors: {
    "&:hover:not([aria-disabled='true'])": { background: c.high },
    "&:focus-visible": { boxShadow: shadow.focus },
    "&[aria-current='true']": { background: c.high, boxShadow: `inset 2px 0 0 ${c.accent}`, cursor: "default" },
    "&[aria-disabled='true']:not([aria-current='true'])": { cursor: "not-allowed", color: c.textMuted },
  },
});

export const thumb = style({
  width: "40px",
  height: "28px",
  borderRadius: "4px",
  objectFit: "cover",
  background: c.floor,
  display: "grid",
  placeItems: "center",
  color: c.textMuted,
});

export const text = style({ display: "flex", flexDirection: "column", minWidth: 0 });

export const prompt = style({ fontSize: "12.5px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" });

export const meta = style({
  display: "flex",
  alignItems: "center",
  gap: d[2],
  fontFamily: font.mono,
  fontSize: "10.5px",
  color: c.textMuted,
  overflow: "hidden",
  whiteSpace: "nowrap",
});

export const entry = style({ display: "flex", flexDirection: "column", gap: d[2] });
