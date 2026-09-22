/* eslint-disable no-undef */
/* App Shell — sidebar, top-bar, content slot.
   Implements the "Kinetic Observatory" sidebar:
   - sidebar floats on a tonally-shifted surface (no border)
   - it does NOT reach the top of the viewport (asymmetry)
   - top-bar sits over the content surface, not over the sidebar
   - sidebar is expandable: click the chevron at the top to collapse to a rail */

const { useState } = React;

/* Flat primary nav. System items (Settings/Help) are pinned to the foot. */
const NAV_PRIMARY = [
  { id: "home",        icon: "home",            label: "Home" },
  { id: "modules",     icon: "apps",            label: "Modules" },
  { id: "deployments", icon: "rocket_launch",   label: "Deployments" },
  { id: "backends",    icon: "memory",          label: "Backends" },
  { id: "models",      icon: "track_changes",   label: "Models" },
  { id: "runs",        icon: "play_arrow",      label: "Runs" },
  { id: "artifacts",   icon: "inventory_2",     label: "Artifacts" },
  { id: "extensions",  icon: "extension",       label: "Extensions" },
];

const NAV_SYSTEM = [
  { id: "settings", icon: "settings",     label: "Settings" },
  { id: "help",     icon: "help_outline", label: "Help" },
];

function NavItem({ item, isActive, isRail, onNav }) {
  return (
    <button
      className={`shell-sidebar__item ${isActive ? "is-active" : ""}`}
      onClick={() => onNav(item.id)}
      title={isRail ? item.label : undefined}
    >
      <span className="material-symbols-outlined">{item.icon}</span>
      {!isRail && <span className="shell-sidebar__item-label">{item.label}</span>}
    </button>
  );
}

function Sidebar({ activeId = "modules", variant = "expanded", onNav = () => {}, onToggle = () => {} }) {
  const isRail = variant === "rail";

  return (
    <aside className={`shell-sidebar shell-sidebar--${variant}`}>
      <div className="shell-sidebar__head">
        <div className="shell-sidebar__brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <defs>
              <linearGradient id="brand-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--secondary)" />
              </linearGradient>
            </defs>
            <path d="M4 20 L4 4 L8 4 L20 16 L20 4 L20 4" fill="none" stroke="url(#brand-grad)" strokeWidth="2.4" strokeLinecap="square" strokeLinejoin="miter"/>
            <circle cx="20" cy="20" r="2.4" fill="var(--tertiary)"/>
          </svg>
        </div>
        {!isRail && <div className="shell-sidebar__brand-name">NexuDNN</div>}
        <button
          className="shell-sidebar__toggle"
          onClick={onToggle}
          title={isRail ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={isRail ? "Expand sidebar" : "Collapse sidebar"}
        >
          <span className="material-symbols-outlined">
            {isRail ? "menu" : "menu_open"}
          </span>
        </button>
      </div>

      <nav className="shell-sidebar__nav">
        {NAV_PRIMARY.map(item => (
          <NavItem
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            isRail={isRail}
            onNav={onNav}
          />
        ))}
      </nav>

      <div className="shell-sidebar__divider" />

      <div className="shell-sidebar__system">
        {NAV_SYSTEM.map(item => (
          <NavItem
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            isRail={isRail}
            onNav={onNav}
          />
        ))}
      </div>
    </aside>
  );
}

function TopBar({ breadcrumbs = [], children, runtime = "GPU · A100" }) {
  return (
    <header className="shell-topbar">
      <div className="shell-topbar__crumbs">
        {breadcrumbs.map((c, i) => (
          <React.Fragment key={i}>
            <span className={`shell-topbar__crumb ${i === breadcrumbs.length - 1 ? "is-leaf" : ""}`}>{c}</span>
            {i < breadcrumbs.length - 1 && <span className="shell-topbar__sep">/</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="shell-topbar__spacer" />
      <div className="shell-topbar__runtime chip live">
        <span className="chip-dot pulse" />
        <span className="mono" style={{fontSize: 11}}>{runtime}</span>
      </div>
      <button className="shell-topbar__icon" title="Command palette">
        <span className="material-symbols-outlined">search</span>
        <span className="shell-topbar__kbd mono">⌘K</span>
      </button>
      <button className="shell-topbar__icon" title="Notifications">
        <span className="material-symbols-outlined">notifications</span>
        <span className="shell-topbar__dot" />
      </button>
      <button className="shell-topbar__avatar" title="Jamie Karis · Operator">JK</button>
      {children}
    </header>
  );
}

function Shell({ activeId, sidebarVariant: initialVariant = "expanded", breadcrumbs, children, runtime, topbarExtra }) {
  const [variant, setVariant] = useState(initialVariant);
  const isFloat = variant === "float";

  const toggle = () => {
    setVariant(v => (v === "rail" ? "expanded" : "rail"));
  };

  return (
    <div className={`shell shell--${variant}`}>
      <Sidebar activeId={activeId} variant={variant} onToggle={toggle} />
      <div className="shell-stage">
        <TopBar breadcrumbs={breadcrumbs} runtime={runtime}>{topbarExtra}</TopBar>
        <main className="shell-content">{children}</main>
      </div>
    </div>
  );
}

window.Shell = Shell;
window.Sidebar = Sidebar;
window.TopBar = TopBar;
