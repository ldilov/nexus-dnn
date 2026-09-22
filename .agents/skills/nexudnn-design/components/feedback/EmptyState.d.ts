/**
 * Empty state: large mono "0" (or em-dash), one line of copy, one
 * primary CTA. Never illustrations, never multi-paragraph apologies.
 */
export interface EmptyStateProps {
  /** The big mono figure, default "0". */
  figure?: string;
  copy: string;
  /** Usually one <Button variant="primary">. */
  cta?: React.ReactNode;
}
