/* UI kit shell — window-global Sidebar/TopBar for the click-through.
   Mirrors components/navigation/*. */

const KIT_NAV = [
  { id: "home", icon: "home", label: "Home" },
  { id: "modules", icon: "apps", label: "Modules" },
  { id: "deployments", icon: "rocket_launch", label: "Deployments" },
  { id: "backends", icon: "memory", label: "Backends" },
  { id: "models", icon: "track_changes", label: "Models" },
  { id: "extensions", icon: "extension", label: "Extensions" },
];
const KIT_NAV_SYSTEM = [
  { id: "settings", icon: "settings", label: "Settings" },
  { id: "help", icon: "help_outline", label: "Help" },
];

function KitSidebar({ activeId, onNav }) {
  const Item = ({ item }) => (
    <button
      type="button"
      className={`shell-sidebar__item ${activeId === item.id ? "is-active" : ""}`}
      onClick={() => onNav(item.id)}
    >
      <span className="material-symbols-outlined">{item.icon}</span>
      <span className="shell-sidebar__item-label">{item.label}</span>
    </button>
  );
  return (
    <aside className="shell-sidebar shell-sidebar--expanded">
      <div className="shell-sidebar__head">
        <div className="shell-sidebar__brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20">
            <defs>
              <linearGradient id="kit-brand-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--secondary)" />
              </linearGradient>
            </defs>
            <path d="M4 20 L4 4 L8 4 L20 16 L20 4" fill="none" stroke="url(#kit-brand-grad)" strokeWidth="2.4" strokeLinecap="square" strokeLinejoin="miter" />
            <circle cx="20" cy="20" r="2.4" fill="var(--tertiary)" />
          </svg>
        </div>
        <div className="shell-sidebar__brand-name">NexuDNN</div>
        <button type="button" className="shell-sidebar__toggle" title="Collapse sidebar">
          <span className="material-symbols-outlined">menu_open</span>
        </button>
      </div>
      <nav className="shell-sidebar__nav">
        {KIT_NAV.map((item) => <Item key={item.id} item={item} />)}
      </nav>
      <div className="shell-sidebar__divider"></div>
      <div className="shell-sidebar__system">
        {KIT_NAV_SYSTEM.map((item) => <Item key={item.id} item={item} />)}
      </div>
    </aside>
  );
}

function KitTopBar({ crumbs = [] }) {
  return (
    <header className="shell-topbar">
      <div className="shell-topbar__crumbs">
        {crumbs.map((c, i) => (
          <React.Fragment key={i}>
            <span className={`shell-topbar__crumb ${i === crumbs.length - 1 ? "is-leaf" : ""}`}>{c}</span>
            {i < crumbs.length - 1 && <span className="shell-topbar__sep">›</span>}
          </React.Fragment>
        ))}
      </div>
      <div className="shell-topbar__spacer"></div>
      <span className="chip live"><span className="chip-dot"></span>Host online</span>
      <span className="chip live"><span className="chip-dot"></span>5 leased</span>
      <button type="button" className="shell-topbar__icon" title="Command palette">
        <span className="material-symbols-outlined">search</span>
        <span className="shell-topbar__kbd mono">⌘K</span>
      </button>
      <button type="button" className="shell-topbar__icon" title="Tweaks">
        <span className="material-symbols-outlined">tune</span>
      </button>
      <button type="button" className="shell-topbar__icon" title="Notifications">
        <span className="material-symbols-outlined">notifications</span>
        <span className="shell-topbar__dot"></span>
      </button>
      <button type="button" className="shell-topbar__avatar" title="Operator">·</button>
    </header>
  );
}

Object.assign(window, { KitSidebar, KitTopBar });
