/* NexuDNN Shell — full app frame: sidebar + top bar + content stage,
   with the ambient observatory glow. */
export function Shell({ activeId, sidebarVariant = "expanded", breadcrumbs, runtime, chips, onNav, children }) {
  const [variant, setVariant] = React.useState(sidebarVariant);
  const toggle = () => setVariant((v) => (v === "rail" ? "expanded" : "rail"));
  /* Sidebar + TopBar are bundled siblings — resolved by the design-system
     bundler; in plain-browser usage define them on window first. */
  const Side = typeof Sidebar !== "undefined" ? Sidebar : window.Sidebar;
  const Top = typeof TopBar !== "undefined" ? TopBar : window.TopBar;
  return (
    <div className={`shell shell--${variant}`}>
      <Side activeId={activeId} variant={variant} onToggle={toggle} onNav={onNav} />
      <div className="shell-stage">
        <Top breadcrumbs={breadcrumbs} runtime={runtime} chips={chips} />
        <main className="shell-content">{children}</main>
      </div>
    </div>
  );
}
