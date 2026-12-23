import { style } from "@vanilla-extract/css";
import { c, d, font, r } from "../tokens.css";

export const header = style({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto",
  alignItems: "start",
  gap: `${d[3]} ${d[5]}`,
  marginBottom: d[6],
  "@media": { "(max-width: 760px)": { gridTemplateColumns: "minmax(0, 1fr)", marginBottom: d[5] } },
});

export const topRow = style({
  gridColumn: "1 / -1",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: d[3],
  flexWrap: "wrap",
});

export const titleBlock = style({ display: "flex", flexDirection: "column", gap: d[2], minWidth: 0 });

export const title = style({
  margin: 0,
  fontSize: "clamp(24px, 1.25rem + 1vw, 32px)",
  fontWeight: 600,
  letterSpacing: "-0.02em",
  lineHeight: 1.2,
});

export const titleAccent = style({ color: c.accent });

export const lede = style({ margin: 0, maxWidth: "72ch", color: c.textSoft, fontSize: "13px" });

export const readiness = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: d[2],
  minWidth: 0,
  maxWidth: "380px",
  padding: `${d[3]} ${d[4]}`,
  borderRadius: r.card,
  background: c.low,
  "@media": { "(max-width: 760px)": { maxWidth: "none", minWidth: 0 } },
});

export const readinessHead = style({ display: "flex", alignItems: "center", gap: d[2], flexWrap: "wrap" });

export const readinessLabel = style({ fontSize: "13px", fontWeight: 500 });

export const readinessId = style({ fontSize: "11px", color: c.textMuted, overflowWrap: "anywhere" });

export const readinessMeta = style({ fontSize: "11.5px", color: c.textSoft });

export const readinessError = style({ fontSize: "12px", color: c.errorText, wordBreak: "break-word" });

export const viewSwitch = style({
  display: "flex",
  justifyContent: "flex-end",
  alignItems: "center",
  gap: d[3],
  padding: `${d[2]} ${d[5]}`,
  background: c.surface,
  fontFamily: font.ui,
  color: c.textSoft,
  fontSize: "12.5px",
});
