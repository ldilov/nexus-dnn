/* NexuDNN ModuleIcon — 36px identity tile: Material Symbol glyph or
   1–2 letter mono monogram. */
export function ModuleIcon({ icon, monogram, tone, size }) {
  const toneCls = tone === "secondary" ? " module-icon--secondary" : tone === "tertiary" ? " module-icon--tertiary" : "";
  const sizeCls = size === "lg" ? " module-icon--lg" : "";
  if (monogram) return <span className={`module-icon module-icon--mono${sizeCls}`}>{monogram}</span>;
  return (
    <span className={`module-icon${toneCls}${sizeCls}`}>
      <span className="material-symbols-outlined">{icon}</span>
    </span>
  );
}
