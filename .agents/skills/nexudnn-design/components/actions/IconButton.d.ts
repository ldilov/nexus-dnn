/**
 * 32px square icon-only button. `outlined` adds the top-bar chrome border;
 * `badge` shows the magma notification dot. Always pass `title` (doubles
 * as aria-label).
 */
export interface IconButtonProps {
  /** Material Symbols ligature name, e.g. "settings". */
  icon: string;
  /** Bordered chrome style used in the top bar. */
  outlined?: boolean;
  /** Accent-tinted active state. */
  active?: boolean;
  /** Tooltip + aria-label. Required in practice. */
  title?: string;
  onClick?: () => void;
  /** Magma notification dot in the corner. */
  badge?: boolean;
}
