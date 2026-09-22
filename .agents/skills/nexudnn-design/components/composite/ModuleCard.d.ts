/**
 * Module catalog card (Modules screen). One card per extension or
 * user-authored flow: identity tile, name, mono "version · id" line,
 * deployment/blueprint counts, and the two standard actions.
 * @startingPoint section="Composite" subtitle="Catalog card with View Blueprint / Deploy Instance" viewport="360x220"
 */
export interface ModuleCardProps {
  name: string;
  /** Mono id, e.g. "nexus.video.ltx23". */
  id: string;
  /** Mono version, e.g. "0.1.0". */
  version: string;
  /** Material Symbols glyph for the identity tile. */
  icon?: string;
  /** 1–2 letter monogram (overrides icon). */
  monogram?: string;
  deployments?: number;
  blueprints?: number;
  onView?: () => void;
  onDeploy?: () => void;
}
