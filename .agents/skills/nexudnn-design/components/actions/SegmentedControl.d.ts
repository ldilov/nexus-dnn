/**
 * Inset segmented switcher (recipe pills, All/Extensions/User filters,
 * grid/list view toggles). Mutually exclusive — not navigation tabs.
 */
export interface SegmentedControlProps {
  /** Options: strings or { id, label, icon? } (icon = Material Symbols name). */
  options: Array<string | { id: string; label: string; icon?: string }>;
  /** Currently selected option id. */
  value: string;
  onChange?: (id: string) => void;
  /** 26px-high compact variant. */
  mini?: boolean;
}
