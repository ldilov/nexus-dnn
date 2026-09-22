/**
 * Glass dropdown menu (blur 20px). Glass is reserved for elements
 * floating over content — position absolutely near its trigger.
 * Pass "—" as an item for a divider.
 */
export interface MenuProps {
  items: Array<{ id: string; label: string; icon?: string; selected?: boolean } | "—">;
  /** Micro-caps group label at the top. */
  label?: string;
  onSelect?: (id: string) => void;
  style?: React.CSSProperties;
}
