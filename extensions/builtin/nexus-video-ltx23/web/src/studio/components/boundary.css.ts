import { style } from "@vanilla-extract/css";
import { c, d, font, r } from "../tokens.css";

export const card = style({
  display: "flex",
  flexDirection: "column",
  gap: d[4],
  maxWidth: "640px",
  margin: `${d[8]} auto 0`,
  padding: "var(--pad-card, 22px)",
  borderRadius: r.container,
  background: c.low,
  boxShadow: `inset 3px 0 0 ${c.error}, var(--shadow-md, 0 12px 32px rgba(0, 0, 0, 0.4))`,
  "@media": { "(max-width: 640px)": { marginTop: d[5], padding: d[4] } },
});

export const title = style({
  margin: 0,
  fontSize: "clamp(22px, 1rem + 1.6vw, 30px)",
  fontWeight: 600,
  letterSpacing: "-0.02em",
  lineHeight: 1.15,
});

export const body = style({ margin: 0, color: c.textSoft, maxWidth: "60ch" });

export const detail = style({
  margin: 0,
  padding: `${d[3]} ${d[4]}`,
  maxHeight: "160px",
  overflow: "auto",
  borderRadius: r.card,
  background: c.floor,
  color: c.errorText,
  fontFamily: font.mono,
  fontSize: "12px",
  lineHeight: 1.5,
  whiteSpace: "pre-wrap",
  wordBreak: "break-word",
});

export const actions = style({ display: "flex", gap: d[2], flexWrap: "wrap" });
