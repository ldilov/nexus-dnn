/**
 * Full app frame: 232px sidebar + content stage with top bar, plus the
 * fixed upper-left accent glow. Every NexuDNN screen lives inside one.
 */
export interface ShellProps {
  /** Active sidebar item id (home | modules | deployments | backends | models | runs | artifacts | extensions). */
  activeId?: string;
  sidebarVariant?: "expanded" | "rail" | "float";
  breadcrumbs?: string[];
  runtime?: string;
  chips?: React.ReactNode;
  onNav?: (id: string) => void;
  children?: React.ReactNode;
}
