/**
 * Inline page banner. warn = magma (draft/unsaved), error, ai = indigo
 * (LLM-produced notices). Status tint stays inside the banner — don't
 * also color the page.
 */
export interface BannerProps {
  kind?: "info" | "warn" | "error" | "ai";
  /** Override the default Material Symbols glyph. */
  icon?: string;
  /** Right-aligned action node (usually a small Button). */
  action?: React.ReactNode;
  children?: React.ReactNode;
}
