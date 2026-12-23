import { style } from "@vanilla-extract/css";
import { vars } from "../../../../theme/contract.css";

export const note = style({
  fontSize: vars.font.size.bodySm,
  color: vars.color.text.muted,
  padding: vars.space.gapLg,
});

export const runsRoot = style({
  display: "flex",
  flexDirection: "column",
  gap: vars.space.gapMd,
});

export const tableWrap = style({
  width: "100%",
  overflowX: "auto",
});

export const table = style({
  width: "100%",
  borderCollapse: "collapse",
  fontSize: vars.font.size.bodySm,
});

export const th = style({
  textAlign: "left",
  padding: `${vars.space.gapSm} ${vars.space.gapMd}`,
  color: vars.color.text.muted,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  fontSize: vars.font.size.caption,
});

export const row = style({
  selectors: {
    "&:hover": { background: vars.color.bg.hover },
  },
});

export const td = style({
  padding: `${vars.space.gapSm} ${vars.space.gapMd}`,
  color: vars.color.text.primary,
  verticalAlign: "top",
  whiteSpace: "nowrap",
});

export const tdDetail = style([
  td,
  {
    whiteSpace: "normal",
    maxWidth: "320px",
    overflow: "hidden",
    textOverflow: "ellipsis",
    color: vars.color.text.secondary,
  },
]);

export const runLabel = style({
  fontWeight: 600,
});

export const runId = style({
  fontFamily: vars.font.code,
  fontSize: vars.font.size.caption,
  color: vars.color.text.muted,
  fontVariantNumeric: "tabular-nums",
});

export const logsCell = style({
  padding: vars.space.gapMd,
});

export const logsPanel = style({
  padding: vars.space.insetMd,
  borderRadius: vars.radius.panel,
  background: vars.color.bg.lowest,
  display: "flex",
  flexDirection: "column",
  gap: vars.space.gapSm,
});

export const logsHeader = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: vars.space.gapSm,
});

export const logControls = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: vars.space.gapSm,
});

export const logSearch = style({
  height: vars.control.heightSm,
  fontSize: vars.font.size.caption,
  flex: "1 1 18rem",
  maxWidth: "32rem",
  minWidth: 0,
});

export const logActions = style({
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: vars.space.gapXs,
});

export const logLevelFilter = style([logActions, { border: "none", margin: 0, padding: 0 }]);

export const logFilterButton = style({
  selectors: {
    "&[aria-pressed='true'], &[aria-pressed='true']:hover:not(:disabled)": {
      color: vars.color.accent.accent,
      background: vars.color.bg.elevated,
    },
  },
});

export const logsTitle = style({
  color: vars.color.text.primary,
  fontWeight: vars.font.weight.medium,
});

export const logsNote = style({
  color: vars.color.text.muted,
  fontSize: vars.font.size.bodySm,
});

export const logEntries = style({
  listStyle: "none",
  padding: 0,
  margin: 0,
  fontFamily: vars.font.code,
  fontSize: vars.font.size.caption,
  lineHeight: vars.font.lineHeight.relaxed,
  color: vars.color.text.secondary,
});

export const logEntry = style({
  display: "grid",
  gridTemplateColumns: "max-content 5ch minmax(0, 1fr)",
  gap: vars.space.gapMd,
  paddingBlock: vars.space.gapXs,
});

export const logTime = style({
  color: vars.color.text.muted,
  fontVariantNumeric: "tabular-nums",
});

export const logLevel = style({
  color: vars.color.text.muted,
  textTransform: "uppercase",
});

export const logMessage = style({
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
});
