import { style } from "@vanilla-extract/css";
import { c, d, font, r } from "../tokens.css";

const STRIP_CLEARANCE = "88px";

export const heading = style({
  margin: 0,
  scrollMarginTop: STRIP_CLEARANCE,
  fontWeight: 400,
  outline: "none",
  selectors: { "&:focus-visible": { color: c.accent } },
});

export const header = style({
  display: "grid",
  gridTemplateColumns: "auto minmax(0, 1fr)",
  alignItems: "center",
  gap: d[3],
  padding: d[3],
  borderRadius: r.card,
  background: c.base,
});

export const headerThumb = style({
  width: "56px",
  height: "40px",
  borderRadius: r.control,
  objectFit: "cover",
  background: c.floor,
  display: "grid",
  placeItems: "center",
  color: c.textMuted,
});

export const headerText = style({ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0 });

export const headerPrompt = style({
  margin: 0,
  fontSize: "13px",
  color: c.text,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
});

export const headerMeta = style({
  display: "flex",
  alignItems: "center",
  gap: d[2],
  flexWrap: "wrap",
  fontFamily: font.mono,
  fontSize: "11px",
  color: c.textMuted,
});

export const linkButton = style({
  padding: 0,
  border: "none",
  background: "none",
  color: c.accent,
  font: "inherit",
  cursor: "pointer",
  textDecoration: "underline",
  textUnderlineOffset: "2px",
  "@media": { "(max-width: 640px)": { minHeight: "44px", padding: `0 ${d[2]}` } },
  selectors: {
    "&:focus-visible": { outline: `2px solid ${c.accent}`, outlineOffset: "2px" },
    "&:disabled": { color: c.textMuted, cursor: "not-allowed", textDecoration: "none" },
  },
});

export const actionRow = style({ display: "flex", alignItems: "center", gap: d[2], flexWrap: "wrap" });

export const confirm = style({
  margin: 0,
  minWidth: 0,
  border: "none",
  display: "flex",
  flexDirection: "column",
  gap: d[3],
  padding: d[4],
  borderRadius: r.card,
  background: c.base,
  boxShadow: `inset 2px 0 0 ${c.error}`,
});

export const confirmText = style({ margin: 0, fontSize: "13px", color: c.text });

export const recovered = style({ margin: 0, fontSize: "12px", color: c.textSoft });

export const noticeRow = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: d[3],
  flexWrap: "wrap",
});
