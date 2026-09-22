/**
 * Module/extension identity tile. Either a Material Symbols glyph on a
 * violet tint, or a mono monogram ("LL", "SP") on --surface-floor.
 * tone follows palette duties (secondary = AI module, tertiary = media write).
 */
export interface ModuleIconProps {
  /** Material Symbols ligature name. Ignored when monogram is set. */
  icon?: string;
  /** 1–2 letter mono monogram, e.g. "LL". */
  monogram?: string;
  tone?: "primary" | "secondary" | "tertiary";
  size?: "md" | "lg";
}
