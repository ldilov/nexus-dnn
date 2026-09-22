/* NexuDNN Sidebar — Kinetic Observatory rail. Floats on surface-low,
   starts below the viewport top (asymmetry is intentional). */
const SIDEBAR_NAV_PRIMARY = [
  { id: "home", icon: "home", label: "Home" },
  { id: "modules", icon: "apps", label: "Modules" },
  { id: "deployments", icon: "rocket_launch", label: "Deployments" },
  { id: "backends", icon: "memory", label: "Backends" },
  { id: "models", icon: "track_changes", label: "Models" },
  { id: "runs", icon: "play_arrow", label: "Runs" },
  { id: "artifacts", icon: "inventory_2", label: "Artifacts" },
  { id: "extensions", icon: "extension", label: "Extensions" },
];
const SIDEBAR_NAV_SYSTEM = [
  { id: "settings", icon: "settings", label: "Settings" },
  { id: "help", icon: "help_outline", label: "Help" },
];

function SidebarNavItem({ item, isActive, isRail, onNav }) {
  return (
    <button
      type="button"
      className={`shell-sidebar__item ${isActive ? "is-active" : ""}`}
      onClick={() => onNav && onNav(item.id)}
      title={isRail ? item.label : undefined}
    >
      <span className="material-symbols-outlined">{item.icon}</span>
      {!isRail && <span className="shell-sidebar__item-label">{item.label}</span>}
    </button>
  );
}

export function Sidebar({ activeId = "home", variant = "expanded", items, systemItems, onNav, onToggle }) {
  const isRail = variant === "rail";
  const primary = items || SIDEBAR_NAV_PRIMARY;
  const system = systemItems || SIDEBAR_NAV_SYSTEM;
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
            <path d="M4 20 L4 4 L8 4 L20 16 L20 4 L20 4" fill="none" stroke="url(#brand-grad)" strokeWidth="2.4" strokeLinecap="square" strokeLinejoin="miter" />
            <circle cx="20" cy="20" r="2.4" fill="var(--tertiary)" />
          </svg>
        </div>
        {!isRail && <div className="shell-sidebar__brand-name">NexuDNN</div>}
        <button
          type="button"
          className="shell-sidebar__toggle"
          onClick={onToggle}
          title={isRail ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={isRail ? "Expand sidebar" : "Collapse sidebar"}
        >
          <span className="material-symbols-outlined">{isRail ? "menu" : "menu_open"}</span>
        </button>
      </div>

      <nav className="shell-sidebar__nav">
        {primary.map((item) => (
          <SidebarNavItem key={item.id} item={item} isActive={activeId === item.id} isRail={isRail} onNav={onNav} />
        ))}
      </nav>

      <div className="shell-sidebar__divider"></div>

      <div className="shell-sidebar__system">
        {system.map((item) => (
          <SidebarNavItem key={item.id} item={item} isActive={activeId === item.id} isRail={isRail} onNav={onNav} />
        ))}
      </div>
    </aside>
  );
}
