/**
 * Page hero: mono micro-caps eyebrow naming the surface
 * ("OPERATOR SURFACE · CAPABILITY REGISTRY"), oversized Inter-600
 * title, optional violet accent fragment, mono count, one-line
 * description, right-aligned actions.
 */
export interface PageHeroProps {
  /** Mono micro-caps surface name with · separators. */
  eyebrow?: string;
  title: string;
  /** Violet-colored title fragment appended after the title. */
  accent?: string;
  /** Small mono count appended, renders as "· N". */
  count?: number | string;
  /** One short sentence under the title. */
  description?: React.ReactNode;
  /** Right-aligned action buttons. */
  actions?: React.ReactNode;
  /** Extra meta row (chips, mono facts). */
  meta?: React.ReactNode;
}
