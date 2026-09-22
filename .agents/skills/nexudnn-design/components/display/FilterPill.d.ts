/**
 * Round filter pill for sticky filter bars. Active = violet tint +
 * border. Filters apply on click — never add an "Apply" button.
 */
export interface FilterPillProps {
  active?: boolean;
  /** Optional mono count badge. */
  count?: number | string;
  onClick?: () => void;
  children?: React.ReactNode;
}
