/**
 * Top bar. Breadcrumbs are mono uppercase with › separators (leaf is
 * bright); right side carries host-status chip, ⌘K search, icon
 * buttons, avatar. Never put the app logo here.
 */
export interface TopBarProps {
  /** e.g. ["Home", "Modules"] — last crumb renders bright. */
  breadcrumbs?: string[];
  /** Extra status chips before the runtime chip. */
  chips?: React.ReactNode;
  /** Runtime/host chip label, e.g. "Host online" or "GPU · A100". */
  runtime?: string;
  children?: React.ReactNode;
}
