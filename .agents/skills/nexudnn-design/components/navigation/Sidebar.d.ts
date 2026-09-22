/**
 * App sidebar (Kinetic Observatory). Floats on --surface-low starting
 * ~32px below the viewport top — do NOT snap it to top:0. Variants:
 * expanded (232px) | rail (icon-only 64px) | float (detached glass).
 * Labels render in micro caps; active item gets a violet tint + 3px
 * glowing edge.
 */
export interface SidebarProps {
  activeId?: string;
  variant?: "expanded" | "rail" | "float";
  /** Override primary nav: { id, icon, label }[]. Defaults to the 8 app surfaces. */
  items?: Array<{ id: string; icon: string; label: string }>;
  /** Override pinned system items (Settings / Help). */
  systemItems?: Array<{ id: string; icon: string; label: string }>;
  onNav?: (id: string) => void;
  onToggle?: () => void;
}
