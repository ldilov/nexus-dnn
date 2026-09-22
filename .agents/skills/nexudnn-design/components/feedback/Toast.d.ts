/**
 * Glass toast (floats over content, bottom-right). Auto-dismiss ~5s;
 * keep copy to one sentence.
 */
export interface ToastProps {
  kind?: "info" | "ok" | "error";
  icon?: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
}
