/**
 * Native select styled as a recessed well with a chevron. For custom
 * styled dropdowns floating over content, use the glass `.menu` classes
 * (see feedback group) instead.
 */
export interface SelectFieldProps {
  label?: string;
  options: Array<string | { id: string; label: string }>;
  value?: string;
  onChange?: (id: string) => void;
  disabled?: boolean;
}
