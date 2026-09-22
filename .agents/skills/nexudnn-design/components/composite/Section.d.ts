/**
 * Numbered section: mono "01" eyebrow number + 18px title + optional
 * right slot ("View all →", mono summaries). Use for every content
 * group on a screen.
 */
export interface SectionProps {
  /** Mono index like "01". */
  num?: string;
  title: string;
  /** Right-aligned slot. */
  right?: React.ReactNode;
  children?: React.ReactNode;
  dense?: boolean;
}
