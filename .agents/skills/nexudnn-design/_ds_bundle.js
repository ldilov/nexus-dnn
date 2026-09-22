/* @ds-bundle: {"format":3,"namespace":"NexuDNNDesignSystem_5ff57a","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"SegmentedControl","sourcePath":"components/actions/SegmentedControl.jsx"},{"name":"ToggleSwitch","sourcePath":"components/actions/ToggleSwitch.jsx"},{"name":"DeploymentCard","sourcePath":"components/composite/DeploymentCard.jsx"},{"name":"ExtensionCard","sourcePath":"components/composite/ExtensionCard.jsx"},{"name":"ModuleCard","sourcePath":"components/composite/ModuleCard.jsx"},{"name":"PageHero","sourcePath":"components/composite/PageHero.jsx"},{"name":"RuntimeCard","sourcePath":"components/composite/RuntimeCard.jsx"},{"name":"Section","sourcePath":"components/composite/Section.jsx"},{"name":"Avatar","sourcePath":"components/display/Avatar.jsx"},{"name":"CapabilityChip","sourcePath":"components/display/CapabilityChip.jsx"},{"name":"CatBadge","sourcePath":"components/display/CatBadge.jsx"},{"name":"DepStatus","sourcePath":"components/display/DepStatus.jsx"},{"name":"FilterPill","sourcePath":"components/display/FilterPill.jsx"},{"name":"KeyValueRow","sourcePath":"components/display/KeyValueRow.jsx"},{"name":"ModuleIcon","sourcePath":"components/display/ModuleIcon.jsx"},{"name":"PlanStrip","sourcePath":"components/display/PlanStrip.jsx"},{"name":"ProgressBar","sourcePath":"components/display/ProgressBar.jsx"},{"name":"StatTile","sourcePath":"components/display/StatTile.jsx"},{"name":"StatusChip","sourcePath":"components/display/StatusChip.jsx"},{"name":"Banner","sourcePath":"components/feedback/Banner.jsx"},{"name":"EmptyState","sourcePath":"components/feedback/EmptyState.jsx"},{"name":"Menu","sourcePath":"components/feedback/Menu.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"SearchField","sourcePath":"components/forms/SearchField.jsx"},{"name":"SelectField","sourcePath":"components/forms/SelectField.jsx"},{"name":"SliderField","sourcePath":"components/forms/SliderField.jsx"},{"name":"TextInput","sourcePath":"components/forms/TextInput.jsx"},{"name":"Shell","sourcePath":"components/navigation/Shell.jsx"},{"name":"Sidebar","sourcePath":"components/navigation/Sidebar.jsx"},{"name":"TopBar","sourcePath":"components/navigation/TopBar.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"c13c075bbe9f","components/actions/IconButton.jsx":"9e4a35ff8ae9","components/actions/SegmentedControl.jsx":"72bf5aac2c23","components/actions/ToggleSwitch.jsx":"445ca02bcd62","components/composite/DeploymentCard.jsx":"68528ab51b86","components/composite/ExtensionCard.jsx":"5ada0f731a94","components/composite/ModuleCard.jsx":"5b0721e55f44","components/composite/PageHero.jsx":"93f3998bee35","components/composite/RuntimeCard.jsx":"2995d5c4e471","components/composite/Section.jsx":"089281192a34","components/display/Avatar.jsx":"08d8bbce51f6","components/display/CapabilityChip.jsx":"887747679904","components/display/CatBadge.jsx":"b1c129f81f8f","components/display/DepStatus.jsx":"019f90ebb6bf","components/display/FilterPill.jsx":"a1a25befb806","components/display/KeyValueRow.jsx":"5a4a334b53c8","components/display/ModuleIcon.jsx":"12da36dd2293","components/display/PlanStrip.jsx":"dba5a4b8421a","components/display/ProgressBar.jsx":"776812058b32","components/display/StatTile.jsx":"fa6975af4afd","components/display/StatusChip.jsx":"20744aca1694","components/feedback/Banner.jsx":"cf197992993b","components/feedback/EmptyState.jsx":"334709048c21","components/feedback/Menu.jsx":"1dd8f0bf03f7","components/feedback/Toast.jsx":"353c19694faf","components/forms/Checkbox.jsx":"89d391575fd0","components/forms/SearchField.jsx":"a4dd2890d9e4","components/forms/SelectField.jsx":"516de90e876c","components/forms/SliderField.jsx":"ac365229bb14","components/forms/TextInput.jsx":"67d42c7b5ed5","components/navigation/Shell.jsx":"3a4d8af0f6f2","components/navigation/Sidebar.jsx":"ea9ee47afb70","components/navigation/TopBar.jsx":"2d029773b10b","design-canvas.jsx":"5d0e39003628","screens/deployment-shell.jsx":"466c3f0fb00a","screens/emotion-tts.jsx":"2e16828680c2","screens/installer-rework.jsx":"37a94997d488","screens/screens.jsx":"1c23c06c6391","screens/shell.jsx":"58c5d0f15886","tweaks-panel.jsx":"57fac7f3caf9","ui_kits/nexudnn/extensions.jsx":"ab9a94aea857","ui_kits/nexudnn/screens-a.jsx":"8c2ed4cdf695","ui_kits/nexudnn/screens-b.jsx":"81d360daec7b","ui_kits/nexudnn/shell.jsx":"9425bbf6bfcc"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.NexuDNNDesignSystem_5ff57a = window.NexuDNNDesignSystem_5ff57a || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/actions/Button.jsx
try { (() => {
/* NexuDNN Button — all intents flow through tokenized classes.
   variant: primary | secondary | ghost | write | danger
   size: sm | md | lg (default lg = 40px)                       */
function Button({
  variant = "secondary",
  size = "lg",
  icon,
  trailingIcon,
  loading = false,
  disabled = false,
  children,
  onClick,
  title
}) {
  const variantClass = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    ghost: "btn-ghost",
    write: "btn-tertiary",
    danger: "btn-danger"
  }[variant] || "btn-secondary";
  const sizeClass = size === "sm" ? " btn--sm" : size === "md" ? " btn--md" : "";
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `btn ${variantClass}${sizeClass}${loading ? " is-loading" : ""}`,
    disabled: disabled,
    onClick: onClick,
    title: title
  }, loading ? /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "progress_activity") : icon && /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, icon), children, trailingIcon && /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, trailingIcon));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
/* NexuDNN IconButton — 32px square glyph button. */
function IconButton({
  icon,
  outlined = false,
  active = false,
  title,
  onClick,
  badge = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `icon-btn${outlined ? " icon-btn--outlined" : ""}${active ? " is-active" : ""}`,
    title: title,
    "aria-label": title,
    onClick: onClick,
    style: badge ? {
      position: "relative"
    } : undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, icon), badge && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: "5px",
      right: "5px",
      width: "7px",
      height: "7px",
      borderRadius: "999px",
      background: "var(--tertiary)",
      boxShadow: "0 0 6px rgba(255,132,57,0.6)"
    }
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/actions/SegmentedControl.jsx
try { (() => {
/* NexuDNN SegmentedControl — mutually-exclusive view switcher. */
function SegmentedControl({
  options = [],
  value,
  onChange,
  mini = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `seg${mini ? " seg--mini" : ""}`,
    role: "tablist"
  }, options.map(opt => {
    const o = typeof opt === "string" ? {
      id: opt,
      label: opt
    } : opt;
    return /*#__PURE__*/React.createElement("button", {
      key: o.id,
      type: "button",
      role: "tab",
      "aria-selected": value === o.id,
      className: `seg__btn${value === o.id ? " is-active" : ""}`,
      onClick: () => onChange && onChange(o.id)
    }, o.icon && /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, o.icon), o.label);
  }));
}
Object.assign(__ds_scope, { SegmentedControl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/SegmentedControl.jsx", error: String((e && e.message) || e) }); }

// components/actions/ToggleSwitch.jsx
try { (() => {
/* NexuDNN ToggleSwitch — 36×20 accent switch (extension enable, filters). */
function ToggleSwitch({
  checked = false,
  onChange,
  label,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: `switch${disabled ? " is-disabled" : ""}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    role: "switch",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked)
  }), /*#__PURE__*/React.createElement("span", {
    className: "switch__track"
  }), label && /*#__PURE__*/React.createElement("span", {
    className: "switch__label"
  }, label));
}
Object.assign(__ds_scope, { ToggleSwitch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/ToggleSwitch.jsx", error: String((e && e.message) || e) }); }

// components/composite/DeploymentCard.jsx
try { (() => {
/* NexuDNN DeploymentCard — saved working state of a module. */
function DeploymentCard({
  title,
  slug,
  from = "modules",
  runs = 0,
  updated,
  module,
  moduleMonogram
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "deploy-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "deploy-card__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "deploy-card__title"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "chip idle"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "saved")), /*#__PURE__*/React.createElement("span", {
    className: "deploy-card__slug"
  }, slug), /*#__PURE__*/React.createElement("div", {
    className: "deploy-card__meta"
  }, /*#__PURE__*/React.createElement("span", null, "FROM ", /*#__PURE__*/React.createElement("b", null, from)), /*#__PURE__*/React.createElement("span", null, "RUNS ", /*#__PURE__*/React.createElement("b", null, runs)), updated && /*#__PURE__*/React.createElement("span", null, "UPDATED ", /*#__PURE__*/React.createElement("b", null, updated))), module && /*#__PURE__*/React.createElement("div", {
    className: "deploy-card__from"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-chip"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-icon module-icon--mono"
  }, moduleMonogram || module.slice(0, 1)), module)));
}
Object.assign(__ds_scope, { DeploymentCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/composite/DeploymentCard.jsx", error: String((e && e.message) || e) }); }

// components/composite/ExtensionCard.jsx
try { (() => {
/* NexuDNN ExtensionCard — reworked gallery card (spec 035): one status
   chip in the head, capabilities as a quiet mono line, and exactly one
   orange signal per card (the Set up CTA). */
function ExtensionCard({
  initials,
  name,
  core = false,
  version,
  publisher = "nexus",
  ready = false,
  active = true,
  enabled = true,
  missing = 0,
  caps = [],
  metrics,
  onToggle,
  onSetup,
  onSettings,
  onFolder
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "xg-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-tile",
    "aria-hidden": "true"
  }, initials), /*#__PURE__*/React.createElement("div", {
    className: "xg-headtext"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-name-row"
  }, /*#__PURE__*/React.createElement("a", {
    className: "xg-name",
    title: "Open extension settings"
  }, name), core && /*#__PURE__*/React.createElement("span", {
    className: "xg-core"
  }, "Core")), /*#__PURE__*/React.createElement("span", {
    className: "xg-version"
  }, "v", version, " \xB7 ", publisher, ready && /*#__PURE__*/React.createElement("span", {
    className: "ready"
  }, " \xB7 \u2713 ready"))), active && /*#__PURE__*/React.createElement("span", {
    className: "chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot pulse"
  }), "Active")), /*#__PURE__*/React.createElement("div", {
    className: "xg-caps"
  }, caps.map((c, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: c
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, " · "), /*#__PURE__*/React.createElement("span", null, c)))), metrics && /*#__PURE__*/React.createElement("div", {
    className: "xg-metrics"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-metric"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__label"
  }, "Peak memory"), /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__value"
  }, metrics.mem)), /*#__PURE__*/React.createElement("div", {
    className: "xg-metric"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__label"
  }, "Avg latency"), /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__value"
  }, metrics.lat))), /*#__PURE__*/React.createElement("div", {
    className: "xg-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-footer__icons"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "icon-btn",
    title: "Settings",
    onClick: onSettings
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "settings")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "icon-btn",
    title: "Open extension folder",
    onClick: onFolder
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "folder_open"))), missing > 0 ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "xg-setup",
    onClick: onSetup
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-setup__pulse",
    "aria-hidden": "true"
  }), "Set up", /*#__PURE__*/React.createElement("span", {
    className: "xg-setup__count"
  }, missing, " missing")) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `xg-toggle${enabled ? " is-on" : ""}`,
    role: "switch",
    "aria-checked": enabled ? "true" : "false",
    onClick: onToggle
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-toggle__knob"
  }))));
}
Object.assign(__ds_scope, { ExtensionCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/composite/ExtensionCard.jsx", error: String((e && e.message) || e) }); }

// components/composite/ModuleCard.jsx
try { (() => {
/* NexuDNN ModuleCard — catalog card: identity tile, mono id, blueprint
   count, View Blueprint / Deploy Instance actions. */
function ModuleCard({
  name,
  id,
  version,
  icon = "graph_3",
  monogram,
  deployments = 0,
  blueprints,
  onView,
  onDeploy
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "module-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "module-card__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: `module-icon${monogram ? " module-icon--mono" : ""}`
  }, monogram || /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, icon)), /*#__PURE__*/React.createElement("div", {
    className: "module-card__text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-card__name"
  }, name), /*#__PURE__*/React.createElement("span", {
    className: "module-card__id"
  }, version, " \xB7 ", id))), /*#__PURE__*/React.createElement("div", {
    className: "module-card__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "rocket_launch"), /*#__PURE__*/React.createElement("span", null, deployments), blueprints !== undefined && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "menu_book"), /*#__PURE__*/React.createElement("span", null, blueprints, " blueprints"))), /*#__PURE__*/React.createElement("div", {
    className: "module-card__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary btn--md",
    onClick: onView
  }, "View Blueprint"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-primary btn--md",
    onClick: onDeploy
  }, "Deploy Instance")));
}
Object.assign(__ds_scope, { ModuleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/composite/ModuleCard.jsx", error: String((e && e.message) || e) }); }

// components/composite/PageHero.jsx
try { (() => {
/* NexuDNN PageHero — eyebrow + oversized title + meta + actions. */
function PageHero({
  eyebrow,
  title,
  accent,
  count,
  description,
  actions,
  meta
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      fontFamily: "var(--font-mono)"
    }
  }, eyebrow), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, title, accent && /*#__PURE__*/React.createElement("span", {
    className: "hero__accent"
  }, " ", accent), count !== undefined && /*#__PURE__*/React.createElement("span", {
    className: "hero__count mono"
  }, "\xB7 ", count)), actions && /*#__PURE__*/React.createElement("div", {
    className: "hero__actions"
  }, actions)), description && /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, description), meta && /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, meta));
}
Object.assign(__ds_scope, { PageHero });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/composite/PageHero.jsx", error: String((e && e.message) || e) }); }

// components/composite/RuntimeCard.jsx
try { (() => {
/* NexuDNN RuntimeCard — inference backend card (Backends screen). */
function RuntimeCard({
  name,
  ready = false,
  unavailable = false,
  build,
  desc,
  note,
  actions
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "runtime-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "runtime-card__name"
  }, name), ready && /*#__PURE__*/React.createElement("span", {
    className: "ready-tag"
  }, "Ready"), unavailable && /*#__PURE__*/React.createElement("span", {
    className: "cap-chip cap-chip--ghost"
  }, "Unavailable in this build")), build && /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__build"
  }, build.map((b, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: b
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, b)))), desc && /*#__PURE__*/React.createElement("p", {
    className: "runtime-card__desc",
    style: {
      margin: 0
    }
  }, desc), actions && /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__actions"
  }, actions), note && /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__note"
  }, note));
}
Object.assign(__ds_scope, { RuntimeCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/composite/RuntimeCard.jsx", error: String((e && e.message) || e) }); }

// components/composite/Section.jsx
try { (() => {
/* NexuDNN Section — numbered section scaffold. */
function Section({
  num,
  title,
  right,
  children,
  dense = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `section${dense ? " section--dense" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, num && /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, num), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, title), right && /*#__PURE__*/React.createElement("span", {
    className: "section__right"
  }, right)), /*#__PURE__*/React.createElement("div", {
    className: "section__body"
  }, children));
}
Object.assign(__ds_scope, { Section });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/composite/Section.jsx", error: String((e && e.message) || e) }); }

// components/display/Avatar.jsx
try { (() => {
/* NexuDNN Avatar — gradient monogram square. */
function Avatar({
  initials = "·",
  size = "md",
  title
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: `avatar${size === "sm" ? " avatar--sm" : ""}`,
    title: title
  }, initials);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/display/CapabilityChip.jsx
try { (() => {
/* NexuDNN CapabilityChip — mono micro-caps tag for capability strings
   (FILESYSTEM.READ), formats (PYTORCH_BIN), stage tags. */
function CapabilityChip({
  variant,
  children
}) {
  const cls = variant === "accent" ? " cap-chip--accent" : variant === "ghost" ? " cap-chip--ghost" : "";
  return /*#__PURE__*/React.createElement("span", {
    className: `cap-chip${cls}`
  }, children);
}
Object.assign(__ds_scope, { CapabilityChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/CapabilityChip.jsx", error: String((e && e.message) || e) }); }

// components/display/CatBadge.jsx
try { (() => {
/* NexuDNN CatBadge — rounded category/recipe badge. */
function CatBadge({
  variant,
  children
}) {
  const cls = variant ? ` cat-badge--${variant}` : "";
  return /*#__PURE__*/React.createElement("span", {
    className: `cat-badge${cls}`
  }, children);
}
Object.assign(__ds_scope, { CatBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/CatBadge.jsx", error: String((e && e.message) || e) }); }

// components/display/DepStatus.jsx
try { (() => {
/* NexuDNN DepStatus — mono uppercase install-state label with dot. */
function DepStatus({
  kind = "pending"
}) {
  const META = {
    pending: {
      cls: "",
      label: "Pending"
    },
    running: {
      cls: " dep-status--running",
      label: "Installing"
    },
    ok: {
      cls: " dep-status--ok",
      label: "Installed"
    },
    failed: {
      cls: " dep-status--failed",
      label: "Failed"
    },
    paused: {
      cls: " dep-status--paused",
      label: "Paused"
    }
  };
  const m = META[kind] || META.pending;
  return /*#__PURE__*/React.createElement("span", {
    className: `dep-status${m.cls}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-status__dot"
  }), m.label);
}
Object.assign(__ds_scope, { DepStatus });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/DepStatus.jsx", error: String((e && e.message) || e) }); }

// components/display/FilterPill.jsx
try { (() => {
/* NexuDNN FilterPill — multi-select filter; applies on click, no Apply button. */
function FilterPill({
  active = false,
  count,
  onClick,
  children
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `pill${active ? " is-active" : ""}`,
    onClick: onClick,
    "aria-pressed": active
  }, children, count !== undefined && /*#__PURE__*/React.createElement("span", {
    className: "pill__count mono"
  }, count));
}
Object.assign(__ds_scope, { FilterPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/FilterPill.jsx", error: String((e && e.message) || e) }); }

// components/display/KeyValueRow.jsx
try { (() => {
/* NexuDNN KeyValueRow — hairline-topped fact grid (blueprint overviews). */
function KeyValueRow({
  items = [],
  columns = 4
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "kv-row",
    style: {
      gridTemplateColumns: `repeat(${columns}, 1fr)`
    }
  }, items.map(it => /*#__PURE__*/React.createElement("div", {
    className: "kv",
    key: it.k
  }, /*#__PURE__*/React.createElement("span", {
    className: "kv__k"
  }, it.k), /*#__PURE__*/React.createElement("span", {
    className: `kv__v${it.mono ? " mono" : ""}`,
    style: it.mono ? {
      fontSize: "13px"
    } : undefined
  }, it.v))));
}
Object.assign(__ds_scope, { KeyValueRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/KeyValueRow.jsx", error: String((e && e.message) || e) }); }

// components/display/ModuleIcon.jsx
try { (() => {
/* NexuDNN ModuleIcon — 36px identity tile: Material Symbol glyph or
   1–2 letter mono monogram. */
function ModuleIcon({
  icon,
  monogram,
  tone,
  size
}) {
  const toneCls = tone === "secondary" ? " module-icon--secondary" : tone === "tertiary" ? " module-icon--tertiary" : "";
  const sizeCls = size === "lg" ? " module-icon--lg" : "";
  if (monogram) return /*#__PURE__*/React.createElement("span", {
    className: `module-icon module-icon--mono${sizeCls}`
  }, monogram);
  return /*#__PURE__*/React.createElement("span", {
    className: `module-icon${toneCls}${sizeCls}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, icon));
}
Object.assign(__ds_scope, { ModuleIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/ModuleIcon.jsx", error: String((e && e.message) || e) }); }

// components/display/PlanStrip.jsx
try { (() => {
/* NexuDNN PlanStrip — segmented install-plan strip, one cell per step. */
function PlanStrip({
  segments = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "dep-strip",
    "aria-hidden": "true"
  }, segments.map((k, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: `dep-strip__seg${k ? ` is-${k}` : ""}`
  })));
}
Object.assign(__ds_scope, { PlanStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/PlanStrip.jsx", error: String((e && e.message) || e) }); }

// components/display/ProgressBar.jsx
try { (() => {
/* NexuDNN ProgressBar — 3px hairline bar (6px thick variant). */
function ProgressBar({
  value = 0,
  tone,
  thick = false,
  label,
  detail
}) {
  const cls = tone === "alt" ? " bar__fill--alt" : tone === "ok" ? " bar__fill--ok" : tone === "err" ? " bar__fill--err" : "";
  const bar = /*#__PURE__*/React.createElement("div", {
    className: `bar${thick ? " bar--thick" : ""}`
  }, /*#__PURE__*/React.createElement("div", {
    className: `bar__fill${cls}`,
    style: {
      width: `${Math.max(0, Math.min(100, value))}%`
    }
  }));
  if (!label) return bar;
  return /*#__PURE__*/React.createElement("div", {
    className: "bar-row"
  }, /*#__PURE__*/React.createElement("span", null, label), bar, /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      textAlign: "right"
    }
  }, detail));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/display/StatTile.jsx
try { (() => {
/* NexuDNN StatTile — oversized tabular number with mono micro-caps label. */
function StatTile({
  label,
  value = "—",
  hint,
  tone
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `stat${tone === "ok" ? " stat--ok" : tone === "warn" ? " stat--warn" : ""}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__k"
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "stat__v mono"
  }, value), hint && /*#__PURE__*/React.createElement("span", {
    className: "stat__hint"
  }, hint));
}
Object.assign(__ds_scope, { StatTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/StatTile.jsx", error: String((e && e.message) || e) }); }

// components/display/StatusChip.jsx
try { (() => {
/* NexuDNN StatusChip — pill chip with status dot. Status colors live
   HERE (and on dots) only — never on card edges or backgrounds. */
function StatusChip({
  kind = "idle",
  pulse = false,
  children
}) {
  if (kind === "ai") return /*#__PURE__*/React.createElement("span", {
    className: "chip ai"
  }, children);
  return /*#__PURE__*/React.createElement("span", {
    className: `chip ${kind}`
  }, /*#__PURE__*/React.createElement("span", {
    className: `chip-dot${pulse ? " pulse" : ""}`
  }), children);
}
Object.assign(__ds_scope, { StatusChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/StatusChip.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Banner.jsx
try { (() => {
/* NexuDNN Banner — inline page-level notice. kind: info|warn|error|ai */
function Banner({
  kind = "info",
  icon,
  action,
  children
}) {
  const cls = kind === "warn" ? " banner--warn" : kind === "error" ? " banner--error" : kind === "ai" ? " banner--ai" : "";
  const defaultIcon = {
    info: "info",
    warn: "warning",
    error: "error",
    ai: "auto_awesome"
  }[kind];
  return /*#__PURE__*/React.createElement("div", {
    className: `banner${cls}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, icon || defaultIcon), /*#__PURE__*/React.createElement("span", null, children), /*#__PURE__*/React.createElement("span", {
    className: "banner__spacer"
  }), action);
}
Object.assign(__ds_scope, { Banner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Banner.jsx", error: String((e && e.message) || e) }); }

// components/feedback/EmptyState.jsx
try { (() => {
/* NexuDNN EmptyState — oversized mono zero + one line + one CTA. No illustrations. */
function EmptyState({
  figure = "0",
  copy,
  cta
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "empty-state"
  }, /*#__PURE__*/React.createElement("span", {
    className: "empty-state__zero"
  }, figure), /*#__PURE__*/React.createElement("span", {
    className: "empty-state__copy"
  }, copy), cta);
}
Object.assign(__ds_scope, { EmptyState });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/EmptyState.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Menu.jsx
try { (() => {
/* NexuDNN Menu — glass dropdown. items: {id,label,icon?,selected?} or "—" divider. */
function Menu({
  items = [],
  label,
  onSelect,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "menu",
    role: "menu",
    style: style
  }, label && /*#__PURE__*/React.createElement("div", {
    className: "menu__label"
  }, label), items.map((it, i) => it === "—" ? /*#__PURE__*/React.createElement("div", {
    className: "menu__divider",
    key: `d${i}`
  }) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: it.id,
    className: `menu__item${it.selected ? " is-selected" : ""}`,
    role: "menuitem",
    onClick: () => onSelect && onSelect(it.id)
  }, it.icon && /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, it.icon), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, it.label), it.selected && /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "check"))));
}
Object.assign(__ds_scope, { Menu });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Menu.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
/* NexuDNN Toast — glass notification card. */
function Toast({
  kind = "info",
  icon,
  action,
  children
}) {
  const cls = kind === "ok" ? " toast--ok" : kind === "error" ? " toast--error" : "";
  const defaultIcon = {
    info: "info",
    ok: "check_circle",
    error: "error"
  }[kind];
  return /*#__PURE__*/React.createElement("div", {
    className: `toast${cls}`,
    role: "status"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, icon || defaultIcon), /*#__PURE__*/React.createElement("span", null, children), action && /*#__PURE__*/React.createElement("span", {
    className: "toast__action"
  }, action));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
/* NexuDNN Checkbox — sharp 18px square, accent fill when checked. */
function Checkbox({
  checked = false,
  onChange,
  label,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: `check${disabled ? " is-disabled" : ""}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked)
  }), /*#__PURE__*/React.createElement("span", {
    className: "check__box"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "check")), label && /*#__PURE__*/React.createElement("span", {
    className: "check__label"
  }, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchField.jsx
try { (() => {
/* NexuDNN SearchField — recessed input with leading search glyph. */
function SearchField({
  placeholder = "Search…",
  value,
  onChange,
  mono = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "search-field"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "search"), /*#__PURE__*/React.createElement("input", {
    type: "search",
    className: "input-recess",
    style: mono ? {
      fontFamily: "var(--font-mono)",
      fontSize: "12.5px"
    } : undefined,
    placeholder: placeholder,
    value: value,
    onChange: e => onChange && onChange(e.target.value)
  }));
}
Object.assign(__ds_scope, { SearchField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchField.jsx", error: String((e && e.message) || e) }); }

// components/forms/SelectField.jsx
try { (() => {
/* NexuDNN SelectField — native select in a recessed well. */
function SelectField({
  label,
  options = [],
  value,
  onChange,
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, label), /*#__PURE__*/React.createElement("select", {
    className: "input-recess",
    value: value,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.value)
  }, options.map(opt => {
    const o = typeof opt === "string" ? {
      id: opt,
      label: opt
    } : opt;
    return /*#__PURE__*/React.createElement("option", {
      key: o.id,
      value: o.id
    }, o.label);
  })));
}
Object.assign(__ds_scope, { SelectField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SelectField.jsx", error: String((e && e.message) || e) }); }

// components/forms/SliderField.jsx
try { (() => {
/* NexuDNN SliderField — display slider with mono value readout.
   value is 0–1; display is the formatted readout string. */
function SliderField({
  label,
  value = 0.5,
  display,
  manual = false,
  onChange
}) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  const handle = e => {
    if (!onChange) return;
    const r = e.currentTarget.getBoundingClientRect();
    onChange(Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)));
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "form-row",
    "data-role": manual ? "manual" : undefined
  }, label && /*#__PURE__*/React.createElement("div", {
    className: "slider-row"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, label), display && /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, display)), /*#__PURE__*/React.createElement("div", {
    className: "slider",
    onClick: handle
  }, /*#__PURE__*/React.createElement("div", {
    className: "slider__track"
  }, /*#__PURE__*/React.createElement("div", {
    className: "slider__fill",
    style: {
      width: `${pct}%`
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "slider__thumb",
    style: {
      left: `${pct}%`
    }
  })));
}
Object.assign(__ds_scope, { SliderField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SliderField.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextInput.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* NexuDNN TextInput — recessed well on surface-floor with accent
   underline focus. multiline renders a textarea. manual switches the
   focus ring to magma (user-input duty). */
function TextInput({
  label,
  placeholder,
  value,
  onChange,
  multiline = false,
  rows = 4,
  manual = false,
  invalid = false,
  help,
  error,
  disabled = false,
  type = "text"
}) {
  const inputProps = {
    className: `input-recess${multiline ? " input-recess--multi" : ""}`,
    placeholder,
    value,
    disabled,
    "data-invalid": invalid || undefined,
    onChange: e => onChange && onChange(e.target.value)
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "form-row",
    "data-role": manual ? "manual" : undefined
  }, label && /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, label), multiline ? /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows
  }, inputProps)) : /*#__PURE__*/React.createElement("input", _extends({
    type: type
  }, inputProps)), help && !error && /*#__PURE__*/React.createElement("span", {
    className: "form-help"
  }, help), error && /*#__PURE__*/React.createElement("span", {
    className: "form-error"
  }, error));
}
Object.assign(__ds_scope, { TextInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextInput.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Shell.jsx
try { (() => {
/* NexuDNN Shell — full app frame: sidebar + top bar + content stage,
   with the ambient observatory glow. */
function Shell({
  activeId,
  sidebarVariant = "expanded",
  breadcrumbs,
  runtime,
  chips,
  onNav,
  children
}) {
  const [variant, setVariant] = React.useState(sidebarVariant);
  const toggle = () => setVariant(v => v === "rail" ? "expanded" : "rail");
  /* Sidebar + TopBar are bundled siblings — resolved by the design-system
     bundler; in plain-browser usage define them on window first. */
  const Side = typeof Sidebar !== "undefined" ? Sidebar : window.Sidebar;
  const Top = typeof TopBar !== "undefined" ? TopBar : window.TopBar;
  return /*#__PURE__*/React.createElement("div", {
    className: `shell shell--${variant}`
  }, /*#__PURE__*/React.createElement(Side, {
    activeId: activeId,
    variant: variant,
    onToggle: toggle,
    onNav: onNav
  }), /*#__PURE__*/React.createElement("div", {
    className: "shell-stage"
  }, /*#__PURE__*/React.createElement(Top, {
    breadcrumbs: breadcrumbs,
    runtime: runtime,
    chips: chips
  }), /*#__PURE__*/React.createElement("main", {
    className: "shell-content"
  }, children)));
}
Object.assign(__ds_scope, { Shell });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Shell.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Sidebar.jsx
try { (() => {
/* NexuDNN Sidebar — Kinetic Observatory rail. Floats on surface-low,
   starts below the viewport top (asymmetry is intentional). */
const SIDEBAR_NAV_PRIMARY = [{
  id: "home",
  icon: "home",
  label: "Home"
}, {
  id: "modules",
  icon: "apps",
  label: "Modules"
}, {
  id: "deployments",
  icon: "rocket_launch",
  label: "Deployments"
}, {
  id: "backends",
  icon: "memory",
  label: "Backends"
}, {
  id: "models",
  icon: "track_changes",
  label: "Models"
}, {
  id: "runs",
  icon: "play_arrow",
  label: "Runs"
}, {
  id: "artifacts",
  icon: "inventory_2",
  label: "Artifacts"
}, {
  id: "extensions",
  icon: "extension",
  label: "Extensions"
}];
const SIDEBAR_NAV_SYSTEM = [{
  id: "settings",
  icon: "settings",
  label: "Settings"
}, {
  id: "help",
  icon: "help_outline",
  label: "Help"
}];
function SidebarNavItem({
  item,
  isActive,
  isRail,
  onNav
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `shell-sidebar__item ${isActive ? "is-active" : ""}`,
    onClick: () => onNav && onNav(item.id),
    title: isRail ? item.label : undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, item.icon), !isRail && /*#__PURE__*/React.createElement("span", {
    className: "shell-sidebar__item-label"
  }, item.label));
}
function Sidebar({
  activeId = "home",
  variant = "expanded",
  items,
  systemItems,
  onNav,
  onToggle
}) {
  const isRail = variant === "rail";
  const primary = items || SIDEBAR_NAV_PRIMARY;
  const system = systemItems || SIDEBAR_NAV_SYSTEM;
  return /*#__PURE__*/React.createElement("aside", {
    className: `shell-sidebar shell-sidebar--${variant}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__brand-mark",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "20",
    height: "20"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "brand-grad",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "var(--primary)"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "var(--secondary)"
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M4 20 L4 4 L8 4 L20 16 L20 4 L20 4",
    fill: "none",
    stroke: "url(#brand-grad)",
    strokeWidth: "2.4",
    strokeLinecap: "square",
    strokeLinejoin: "miter"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "2.4",
    fill: "var(--tertiary)"
  }))), !isRail && /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__brand-name"
  }, "NexuDNN"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-sidebar__toggle",
    onClick: onToggle,
    title: isRail ? "Expand sidebar" : "Collapse sidebar",
    "aria-label": isRail ? "Expand sidebar" : "Collapse sidebar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, isRail ? "menu" : "menu_open"))), /*#__PURE__*/React.createElement("nav", {
    className: "shell-sidebar__nav"
  }, primary.map(item => /*#__PURE__*/React.createElement(SidebarNavItem, {
    key: item.id,
    item: item,
    isActive: activeId === item.id,
    isRail: isRail,
    onNav: onNav
  }))), /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__system"
  }, system.map(item => /*#__PURE__*/React.createElement(SidebarNavItem, {
    key: item.id,
    item: item,
    isActive: activeId === item.id,
    isRail: isRail,
    onNav: onNav
  }))));
}
Object.assign(__ds_scope, { Sidebar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Sidebar.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TopBar.jsx
try { (() => {
/* NexuDNN TopBar — mono uppercase breadcrumbs (› separators), host
   chips, ⌘K search, notifications, avatar. No logo here — it lives in
   the sidebar. */
function TopBar({
  breadcrumbs = [],
  chips,
  runtime = "Host online",
  children
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "shell-topbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell-topbar__crumbs"
  }, breadcrumbs.map((c, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: `shell-topbar__crumb ${i === breadcrumbs.length - 1 ? "is-leaf" : ""}`
  }, c), i < breadcrumbs.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "shell-topbar__sep"
  }, "\u203A")))), /*#__PURE__*/React.createElement("div", {
    className: "shell-topbar__spacer"
  }), chips, /*#__PURE__*/React.createElement("div", {
    className: "shell-topbar__runtime chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot pulse"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 11
    }
  }, runtime)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-topbar__icon",
    title: "Command palette"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "search"), /*#__PURE__*/React.createElement("span", {
    className: "shell-topbar__kbd mono"
  }, "\u2318K")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-topbar__icon",
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "tune")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-topbar__icon",
    title: "Notifications"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "notifications"), /*#__PURE__*/React.createElement("span", {
    className: "shell-topbar__dot"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-topbar__avatar",
    title: "Operator"
  }, "\xB7"), children);
}
Object.assign(__ds_scope, { TopBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TopBar.jsx", error: String((e && e.message) || e) }); }

// design-canvas.jsx
try { (() => {
// DesignCanvas.jsx — Figma-ish design canvas wrapper
// Warm gray grid bg + Sections + Artboards + PostIt notes.
// Artboards are reorderable (grip-drag), labels/titles are inline-editable,
// and any artboard can be opened in a fullscreen focus overlay (←/→/Esc).
// State persists to a .design-canvas.state.json sidecar via the host
// bridge. No assets, no deps.
//
// Usage:
//   <DesignCanvas>
//     <DCSection id="onboarding" title="Onboarding" subtitle="First-run variants">
//       <DCArtboard id="a" label="A · Dusk" width={260} height={480}>…</DCArtboard>
//       <DCArtboard id="b" label="B · Minimal" width={260} height={480}>…</DCArtboard>
//     </DCSection>
//   </DesignCanvas>

const DC = {
  bg: '#f0eee9',
  grid: 'rgba(0,0,0,0.06)',
  label: 'rgba(60,50,40,0.7)',
  title: 'rgba(40,30,20,0.85)',
  subtitle: 'rgba(60,50,40,0.6)',
  postitBg: '#fef4a8',
  postitText: '#5a4a2a',
  font: '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif'
};

// One-time CSS injection (classes are dc-prefixed so they don't collide with
// the hosted design's own styles).
if (typeof document !== 'undefined' && !document.getElementById('dc-styles')) {
  const s = document.createElement('style');
  s.id = 'dc-styles';
  s.textContent = ['.dc-editable{cursor:text;outline:none;white-space:nowrap;border-radius:3px;padding:0 2px;margin:0 -2px}', '.dc-editable:focus{background:#fff;box-shadow:0 0 0 1.5px #c96442}', '[data-dc-slot]{transition:transform .18s cubic-bezier(.2,.7,.3,1)}', '[data-dc-slot].dc-dragging{transition:none;z-index:10;pointer-events:none}', '[data-dc-slot].dc-dragging .dc-card{box-shadow:0 12px 40px rgba(0,0,0,.25),0 0 0 2px #c96442;transform:scale(1.02)}', '.dc-card{transition:box-shadow .15s,transform .15s}', '.dc-card *{scrollbar-width:none}', '.dc-card *::-webkit-scrollbar{display:none}', '.dc-labelrow{display:flex;align-items:center;gap:4px;height:24px}', '.dc-grip{cursor:grab;display:flex;align-items:center;padding:5px 4px;border-radius:4px;transition:background .12s}', '.dc-grip:hover{background:rgba(0,0,0,.08)}', '.dc-grip:active{cursor:grabbing}', '.dc-labeltext{cursor:pointer;border-radius:4px;padding:3px 6px;display:flex;align-items:center;transition:background .12s}', '.dc-labeltext:hover{background:rgba(0,0,0,.05)}', '.dc-expand{position:absolute;bottom:100%;right:0;margin-bottom:5px;z-index:2;opacity:0;transition:opacity .12s,background .12s;', '  width:22px;height:22px;border-radius:5px;border:none;cursor:pointer;padding:0;', '  background:transparent;color:rgba(60,50,40,.7);display:flex;align-items:center;justify-content:center}', '.dc-expand:hover{background:rgba(0,0,0,.06);color:#2a251f}', '[data-dc-slot]:hover .dc-expand{opacity:1}'].join('\n');
  document.head.appendChild(s);
}
const DCCtx = React.createContext(null);

// ─────────────────────────────────────────────────────────────
// DesignCanvas — stateful wrapper around the pan/zoom viewport.
// Owns runtime state (per-section order, renamed titles/labels, focused
// artboard). Order/titles/labels persist to a .design-canvas.state.json
// sidecar next to the HTML. Reads go via plain fetch() so the saved
// arrangement is visible anywhere the HTML + sidecar are served together
// (omelette preview, direct link, downloaded zip). Writes go through the
// host's window.omelette bridge — editing requires the omelette runtime.
// Focus is ephemeral.
// ─────────────────────────────────────────────────────────────
const DC_STATE_FILE = '.design-canvas.state.json';
function DesignCanvas({
  children,
  minScale,
  maxScale,
  style
}) {
  const [state, setState] = React.useState({
    sections: {},
    focus: null
  });
  // Hold rendering until the sidecar read settles so the saved order/titles
  // appear on first paint (no source-order flash). didRead gates writes until
  // the read settles so the empty initial state can't clobber a slow read;
  // skipNextWrite suppresses the one echo-write that would otherwise follow
  // hydration.
  const [ready, setReady] = React.useState(false);
  const didRead = React.useRef(false);
  const skipNextWrite = React.useRef(false);
  React.useEffect(() => {
    let off = false;
    fetch('./' + DC_STATE_FILE).then(r => r.ok ? r.json() : null).then(saved => {
      if (off || !saved || !saved.sections) return;
      skipNextWrite.current = true;
      setState(s => ({
        ...s,
        sections: saved.sections
      }));
    }).catch(() => {}).finally(() => {
      didRead.current = true;
      if (!off) setReady(true);
    });
    const t = setTimeout(() => {
      if (!off) setReady(true);
    }, 150);
    return () => {
      off = true;
      clearTimeout(t);
    };
  }, []);
  React.useEffect(() => {
    if (!didRead.current) return;
    if (skipNextWrite.current) {
      skipNextWrite.current = false;
      return;
    }
    const t = setTimeout(() => {
      window.omelette?.writeFile(DC_STATE_FILE, JSON.stringify({
        sections: state.sections
      })).catch(() => {});
    }, 250);
    return () => clearTimeout(t);
  }, [state.sections]);

  // Build registries synchronously from children so FocusOverlay can read
  // them in the same render. Only direct DCSection > DCArtboard children are
  // walked — wrapping them in other elements opts out of focus/reorder.
  const registry = {}; // slotId -> { sectionId, artboard }
  const sectionMeta = {}; // sectionId -> { title, subtitle, slotIds[] }
  const sectionOrder = [];
  React.Children.forEach(children, sec => {
    if (!sec || sec.type !== DCSection) return;
    const sid = sec.props.id ?? sec.props.title;
    if (!sid) return;
    sectionOrder.push(sid);
    const persisted = state.sections[sid] || {};
    const srcIds = [];
    React.Children.forEach(sec.props.children, ab => {
      if (!ab || ab.type !== DCArtboard) return;
      const aid = ab.props.id ?? ab.props.label;
      if (!aid) return;
      registry[`${sid}/${aid}`] = {
        sectionId: sid,
        artboard: ab
      };
      srcIds.push(aid);
    });
    const kept = (persisted.order || []).filter(k => srcIds.includes(k));
    sectionMeta[sid] = {
      title: persisted.title ?? sec.props.title,
      subtitle: sec.props.subtitle,
      slotIds: [...kept, ...srcIds.filter(k => !kept.includes(k))]
    };
  });
  const api = React.useMemo(() => ({
    state,
    section: id => state.sections[id] || {},
    patchSection: (id, p) => setState(s => ({
      ...s,
      sections: {
        ...s.sections,
        [id]: {
          ...s.sections[id],
          ...(typeof p === 'function' ? p(s.sections[id] || {}) : p)
        }
      }
    })),
    setFocus: slotId => setState(s => ({
      ...s,
      focus: slotId
    }))
  }), [state]);

  // Esc exits focus; any outside pointerdown commits an in-progress rename.
  React.useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') api.setFocus(null);
    };
    const onPd = e => {
      const ae = document.activeElement;
      if (ae && ae.isContentEditable && !ae.contains(e.target)) ae.blur();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPd, true);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPd, true);
    };
  }, [api]);
  return /*#__PURE__*/React.createElement(DCCtx.Provider, {
    value: api
  }, /*#__PURE__*/React.createElement(DCViewport, {
    minScale: minScale,
    maxScale: maxScale,
    style: style
  }, ready && children), state.focus && registry[state.focus] && /*#__PURE__*/React.createElement(DCFocusOverlay, {
    entry: registry[state.focus],
    sectionMeta: sectionMeta,
    sectionOrder: sectionOrder
  }));
}

// ─────────────────────────────────────────────────────────────
// DCViewport — transform-based pan/zoom (internal)
//
// Input mapping (Figma-style):
//   • trackpad pinch  → zoom   (ctrlKey wheel; Safari gesture* events)
//   • trackpad scroll → pan    (two-finger)
//   • mouse wheel     → zoom   (notched; distinguished from trackpad scroll)
//   • middle-drag / primary-drag-on-bg → pan
//
// Transform state lives in a ref and is written straight to the DOM
// (translate3d + will-change) so wheel ticks don't go through React —
// keeps pans at 60fps on dense canvases.
// ─────────────────────────────────────────────────────────────
function DCViewport({
  children,
  minScale = 0.1,
  maxScale = 8,
  style = {}
}) {
  const vpRef = React.useRef(null);
  const worldRef = React.useRef(null);
  const tf = React.useRef({
    x: 0,
    y: 0,
    scale: 1
  });
  const apply = React.useCallback(() => {
    const {
      x,
      y,
      scale
    } = tf.current;
    const el = worldRef.current;
    if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
  }, []);
  React.useEffect(() => {
    const vp = vpRef.current;
    if (!vp) return;
    const zoomAt = (cx, cy, factor) => {
      const r = vp.getBoundingClientRect();
      const px = cx - r.left,
        py = cy - r.top;
      const t = tf.current;
      const next = Math.min(maxScale, Math.max(minScale, t.scale * factor));
      const k = next / t.scale;
      // keep the world point under the cursor fixed
      t.x = px - (px - t.x) * k;
      t.y = py - (py - t.y) * k;
      t.scale = next;
      apply();
    };

    // Mouse-wheel vs trackpad-scroll heuristic. A physical wheel sends
    // line-mode deltas (Firefox) or large integer pixel deltas with no X
    // component (Chrome/Safari, typically multiples of 100/120). Trackpad
    // two-finger scroll sends small/fractional pixel deltas, often with
    // non-zero deltaX. ctrlKey is set by the browser for trackpad pinch.
    const isMouseWheel = e => e.deltaMode !== 0 || e.deltaX === 0 && Number.isInteger(e.deltaY) && Math.abs(e.deltaY) >= 40;
    const onWheel = e => {
      e.preventDefault();
      if (isGesturing) return; // Safari: gesture* owns the pinch — discard concurrent wheels
      if (e.ctrlKey) {
        // trackpad pinch (or explicit ctrl+wheel)
        zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      } else if (isMouseWheel(e)) {
        // notched mouse wheel — fixed-ratio step per click
        zoomAt(e.clientX, e.clientY, Math.exp(-Math.sign(e.deltaY) * 0.18));
      } else {
        // trackpad two-finger scroll — pan
        tf.current.x -= e.deltaX;
        tf.current.y -= e.deltaY;
        apply();
      }
    };

    // Safari sends native gesture* events for trackpad pinch with a smooth
    // e.scale; preferring these over the ctrl+wheel fallback gives a much
    // better feel there. No-ops on other browsers. Safari also fires
    // ctrlKey wheel events during the same pinch — isGesturing makes
    // onWheel drop those entirely so they neither zoom nor pan.
    let gsBase = 1;
    let isGesturing = false;
    const onGestureStart = e => {
      e.preventDefault();
      isGesturing = true;
      gsBase = tf.current.scale;
    };
    const onGestureChange = e => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, gsBase * e.scale / tf.current.scale);
    };
    const onGestureEnd = e => {
      e.preventDefault();
      isGesturing = false;
    };

    // Drag-pan: middle button anywhere, or primary button on canvas
    // background (anything that isn't an artboard or an inline editor).
    let drag = null;
    const onPointerDown = e => {
      const onBg = !e.target.closest('[data-dc-slot], .dc-editable');
      if (!(e.button === 1 || e.button === 0 && onBg)) return;
      e.preventDefault();
      vp.setPointerCapture(e.pointerId);
      drag = {
        id: e.pointerId,
        lx: e.clientX,
        ly: e.clientY
      };
      vp.style.cursor = 'grabbing';
    };
    const onPointerMove = e => {
      if (!drag || e.pointerId !== drag.id) return;
      tf.current.x += e.clientX - drag.lx;
      tf.current.y += e.clientY - drag.ly;
      drag.lx = e.clientX;
      drag.ly = e.clientY;
      apply();
    };
    const onPointerUp = e => {
      if (!drag || e.pointerId !== drag.id) return;
      vp.releasePointerCapture(e.pointerId);
      drag = null;
      vp.style.cursor = '';
    };
    vp.addEventListener('wheel', onWheel, {
      passive: false
    });
    vp.addEventListener('gesturestart', onGestureStart, {
      passive: false
    });
    vp.addEventListener('gesturechange', onGestureChange, {
      passive: false
    });
    vp.addEventListener('gestureend', onGestureEnd, {
      passive: false
    });
    vp.addEventListener('pointerdown', onPointerDown);
    vp.addEventListener('pointermove', onPointerMove);
    vp.addEventListener('pointerup', onPointerUp);
    vp.addEventListener('pointercancel', onPointerUp);
    return () => {
      vp.removeEventListener('wheel', onWheel);
      vp.removeEventListener('gesturestart', onGestureStart);
      vp.removeEventListener('gesturechange', onGestureChange);
      vp.removeEventListener('gestureend', onGestureEnd);
      vp.removeEventListener('pointerdown', onPointerDown);
      vp.removeEventListener('pointermove', onPointerMove);
      vp.removeEventListener('pointerup', onPointerUp);
      vp.removeEventListener('pointercancel', onPointerUp);
    };
  }, [apply, minScale, maxScale]);
  const gridSvg = `url("data:image/svg+xml,%3Csvg width='120' height='120' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M120 0H0v120' fill='none' stroke='${encodeURIComponent(DC.grid)}' stroke-width='1'/%3E%3C/svg%3E")`;
  return /*#__PURE__*/React.createElement("div", {
    ref: vpRef,
    className: "design-canvas",
    style: {
      height: '100vh',
      width: '100vw',
      background: DC.bg,
      overflow: 'hidden',
      overscrollBehavior: 'none',
      touchAction: 'none',
      position: 'relative',
      fontFamily: DC.font,
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    ref: worldRef,
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      transformOrigin: '0 0',
      willChange: 'transform',
      width: 'max-content',
      minWidth: '100%',
      minHeight: '100%',
      padding: '60px 0 80px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: -6000,
      backgroundImage: gridSvg,
      backgroundSize: '120px 120px',
      pointerEvents: 'none',
      zIndex: -1
    }
  }), children));
}

// ─────────────────────────────────────────────────────────────
// DCSection — editable title + h-row of artboards in persisted order
// ─────────────────────────────────────────────────────────────
function DCSection({
  id,
  title,
  subtitle,
  children,
  gap = 48
}) {
  const ctx = React.useContext(DCCtx);
  const sid = id ?? title;
  const all = React.Children.toArray(children);
  const artboards = all.filter(c => c && c.type === DCArtboard);
  const rest = all.filter(c => !(c && c.type === DCArtboard));
  const srcOrder = artboards.map(a => a.props.id ?? a.props.label);
  const sec = ctx && sid && ctx.section(sid) || {};
  const order = React.useMemo(() => {
    const kept = (sec.order || []).filter(k => srcOrder.includes(k));
    return [...kept, ...srcOrder.filter(k => !kept.includes(k))];
  }, [sec.order, srcOrder.join('|')]);
  const byId = Object.fromEntries(artboards.map(a => [a.props.id ?? a.props.label, a]));
  return /*#__PURE__*/React.createElement("div", {
    "data-dc-section": sid,
    style: {
      marginBottom: 80,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 60px 56px'
    }
  }, /*#__PURE__*/React.createElement(DCEditable, {
    tag: "div",
    value: sec.title ?? title,
    onChange: v => ctx && sid && ctx.patchSection(sid, {
      title: v
    }),
    style: {
      fontSize: 28,
      fontWeight: 600,
      color: DC.title,
      letterSpacing: -0.4,
      marginBottom: 6,
      display: 'inline-block'
    }
  }), subtitle && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 16,
      color: DC.subtitle
    }
  }, subtitle)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap,
      padding: '0 60px',
      alignItems: 'flex-start',
      width: 'max-content'
    }
  }, order.map(k => /*#__PURE__*/React.createElement(DCArtboardFrame, {
    key: k,
    sectionId: sid,
    artboard: byId[k],
    order: order,
    label: (sec.labels || {})[k] ?? byId[k].props.label,
    onRename: v => ctx && ctx.patchSection(sid, x => ({
      labels: {
        ...x.labels,
        [k]: v
      }
    })),
    onReorder: next => ctx && ctx.patchSection(sid, {
      order: next
    }),
    onFocus: () => ctx && ctx.setFocus(`${sid}/${k}`)
  }))), rest);
}

// DCArtboard — marker; rendered by DCArtboardFrame via DCSection.
function DCArtboard() {
  return null;
}
function DCArtboardFrame({
  sectionId,
  artboard,
  label,
  order,
  onRename,
  onReorder,
  onFocus
}) {
  const {
    id: rawId,
    label: rawLabel,
    width = 260,
    height = 480,
    children,
    style = {}
  } = artboard.props;
  const id = rawId ?? rawLabel;
  const ref = React.useRef(null);

  // Live drag-reorder: dragged card sticks to cursor; siblings slide into
  // their would-be slots in real time via transforms. DOM order only
  // changes on drop.
  const onGripDown = e => {
    e.preventDefault();
    e.stopPropagation();
    const me = ref.current;
    // translateX is applied in local (pre-scale) space but pointer deltas and
    // getBoundingClientRect().left are screen-space — divide by the viewport's
    // current scale so the dragged card tracks the cursor at any zoom level.
    const scale = me.getBoundingClientRect().width / me.offsetWidth || 1;
    const peers = Array.from(document.querySelectorAll(`[data-dc-section="${sectionId}"] [data-dc-slot]`));
    const homes = peers.map(el => ({
      el,
      id: el.dataset.dcSlot,
      x: el.getBoundingClientRect().left
    }));
    const slotXs = homes.map(h => h.x);
    const startIdx = order.indexOf(id);
    const startX = e.clientX;
    let liveOrder = order.slice();
    me.classList.add('dc-dragging');
    const layout = () => {
      for (const h of homes) {
        if (h.id === id) continue;
        const slot = liveOrder.indexOf(h.id);
        h.el.style.transform = `translateX(${(slotXs[slot] - h.x) / scale}px)`;
      }
    };
    const move = ev => {
      const dx = ev.clientX - startX;
      me.style.transform = `translateX(${dx / scale}px)`;
      const cur = homes[startIdx].x + dx;
      let nearest = 0,
        best = Infinity;
      for (let i = 0; i < slotXs.length; i++) {
        const d = Math.abs(slotXs[i] - cur);
        if (d < best) {
          best = d;
          nearest = i;
        }
      }
      if (liveOrder.indexOf(id) !== nearest) {
        liveOrder = order.filter(k => k !== id);
        liveOrder.splice(nearest, 0, id);
        layout();
      }
    };
    const up = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      const finalSlot = liveOrder.indexOf(id);
      me.classList.remove('dc-dragging');
      me.style.transform = `translateX(${(slotXs[finalSlot] - homes[startIdx].x) / scale}px)`;
      // After the settle transition, kill transitions + clear transforms +
      // commit the reorder in the same frame so there's no visual snap-back.
      setTimeout(() => {
        for (const h of homes) {
          h.el.style.transition = 'none';
          h.el.style.transform = '';
        }
        if (liveOrder.join('|') !== order.join('|')) onReorder(liveOrder);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          for (const h of homes) h.el.style.transition = '';
        }));
      }, 180);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    "data-dc-slot": id,
    style: {
      position: 'relative',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-labelrow",
    style: {
      position: 'absolute',
      bottom: '100%',
      left: -4,
      marginBottom: 4,
      color: DC.label
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "dc-grip",
    onPointerDown: onGripDown,
    title: "Drag to reorder"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "9",
    height: "13",
    viewBox: "0 0 9 13",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "2",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "2",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "6.5",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "6.5",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "2",
    cy: "11",
    r: "1.1"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "11",
    r: "1.1"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dc-labeltext",
    onClick: onFocus,
    title: "Click to focus"
  }, /*#__PURE__*/React.createElement(DCEditable, {
    value: label,
    onChange: onRename,
    onClick: e => e.stopPropagation(),
    style: {
      fontSize: 15,
      fontWeight: 500,
      color: DC.label,
      lineHeight: 1
    }
  }))), /*#__PURE__*/React.createElement("button", {
    className: "dc-expand",
    onClick: onFocus,
    onPointerDown: e => e.stopPropagation(),
    title: "Focus"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 1h4v4M5 11H1V7M11 1L7.5 4.5M1 11l3.5-3.5"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "dc-card",
    style: {
      borderRadius: 2,
      boxShadow: '0 1px 3px rgba(0,0,0,.08),0 4px 16px rgba(0,0,0,.06)',
      overflow: 'hidden',
      width,
      height,
      background: '#fff',
      ...style
    }
  }, children || /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#bbb',
      fontSize: 13,
      fontFamily: DC.font
    }
  }, id)));
}

// Inline rename — commits on blur or Enter.
function DCEditable({
  value,
  onChange,
  style,
  tag = 'span',
  onClick
}) {
  const T = tag;
  return /*#__PURE__*/React.createElement(T, {
    className: "dc-editable",
    contentEditable: true,
    suppressContentEditableWarning: true,
    onClick: onClick,
    onPointerDown: e => e.stopPropagation(),
    onBlur: e => onChange && onChange(e.currentTarget.textContent),
    onKeyDown: e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        e.currentTarget.blur();
      }
    },
    style: style
  }, value);
}

// ─────────────────────────────────────────────────────────────
// Focus mode — overlay one artboard; ←/→ within section, ↑/↓ across
// sections, Esc or backdrop click to exit.
// ─────────────────────────────────────────────────────────────
function DCFocusOverlay({
  entry,
  sectionMeta,
  sectionOrder
}) {
  const ctx = React.useContext(DCCtx);
  const {
    sectionId,
    artboard
  } = entry;
  const sec = ctx.section(sectionId);
  const meta = sectionMeta[sectionId];
  const peers = meta.slotIds;
  const aid = artboard.props.id ?? artboard.props.label;
  const idx = peers.indexOf(aid);
  const secIdx = sectionOrder.indexOf(sectionId);
  const go = d => {
    const n = peers[(idx + d + peers.length) % peers.length];
    if (n) ctx.setFocus(`${sectionId}/${n}`);
  };
  const goSection = d => {
    const ns = sectionOrder[(secIdx + d + sectionOrder.length) % sectionOrder.length];
    const first = sectionMeta[ns] && sectionMeta[ns].slotIds[0];
    if (first) ctx.setFocus(`${ns}/${first}`);
  };
  React.useEffect(() => {
    const k = e => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        go(-1);
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        go(1);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        goSection(-1);
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        goSection(1);
      }
    };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  });
  const {
    width = 260,
    height = 480,
    children
  } = artboard.props;
  const [vp, setVp] = React.useState({
    w: window.innerWidth,
    h: window.innerHeight
  });
  React.useEffect(() => {
    const r = () => setVp({
      w: window.innerWidth,
      h: window.innerHeight
    });
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);
  const scale = Math.max(0.1, Math.min((vp.w - 200) / width, (vp.h - 260) / height, 2));
  const [ddOpen, setDd] = React.useState(false);
  const Arrow = ({
    dir,
    onClick
  }) => /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      onClick();
    },
    style: {
      position: 'absolute',
      top: '50%',
      [dir]: 28,
      transform: 'translateY(-50%)',
      border: 'none',
      background: 'rgba(255,255,255,.08)',
      color: 'rgba(255,255,255,.9)',
      width: 44,
      height: 44,
      borderRadius: 22,
      fontSize: 18,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background .15s'
    },
    onMouseEnter: e => e.currentTarget.style.background = 'rgba(255,255,255,.18)',
    onMouseLeave: e => e.currentTarget.style.background = 'rgba(255,255,255,.08)'
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: dir === 'left' ? 'M11 3L5 9l6 6' : 'M7 3l6 6-6 6'
  })));

  // Portal to body so position:fixed is the real viewport regardless of any
  // transform on DesignCanvas's ancestors (including the canvas zoom itself).
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement("div", {
    onClick: () => ctx.setFocus(null),
    onWheel: e => e.preventDefault(),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      background: 'rgba(24,20,16,.6)',
      backdropFilter: 'blur(14px)',
      fontFamily: DC.font,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 72,
      display: 'flex',
      alignItems: 'flex-start',
      padding: '16px 20px 0',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setDd(o => !o),
    style: {
      border: 'none',
      background: 'transparent',
      color: '#fff',
      cursor: 'pointer',
      padding: '6px 8px',
      borderRadius: 6,
      textAlign: 'left',
      fontFamily: 'inherit'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 18,
      fontWeight: 600,
      letterSpacing: -0.3
    }
  }, meta.title), /*#__PURE__*/React.createElement("svg", {
    width: "11",
    height: "11",
    viewBox: "0 0 11 11",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    style: {
      opacity: .7
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 4l3.5 3.5L9 4"
  }))), meta.subtitle && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      fontSize: 13,
      opacity: .6,
      fontWeight: 400,
      marginTop: 2
    }
  }, meta.subtitle)), ddOpen && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      marginTop: 4,
      background: '#2a251f',
      borderRadius: 8,
      boxShadow: '0 8px 32px rgba(0,0,0,.4)',
      padding: 4,
      minWidth: 200,
      zIndex: 10
    }
  }, sectionOrder.map(sid => /*#__PURE__*/React.createElement("button", {
    key: sid,
    onClick: () => {
      setDd(false);
      const f = sectionMeta[sid].slotIds[0];
      if (f) ctx.setFocus(`${sid}/${f}`);
    },
    style: {
      display: 'block',
      width: '100%',
      textAlign: 'left',
      border: 'none',
      cursor: 'pointer',
      background: sid === sectionId ? 'rgba(255,255,255,.1)' : 'transparent',
      color: '#fff',
      padding: '8px 12px',
      borderRadius: 5,
      fontSize: 14,
      fontWeight: sid === sectionId ? 600 : 400,
      fontFamily: 'inherit'
    }
  }, sectionMeta[sid].title)))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: () => ctx.setFocus(null),
    onMouseEnter: e => e.currentTarget.style.background = 'rgba(255,255,255,.12)',
    onMouseLeave: e => e.currentTarget.style.background = 'transparent',
    style: {
      border: 'none',
      background: 'transparent',
      color: 'rgba(255,255,255,.7)',
      width: 32,
      height: 32,
      borderRadius: 16,
      fontSize: 20,
      cursor: 'pointer',
      lineHeight: 1,
      transition: 'background .12s'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 64,
      bottom: 56,
      left: 100,
      right: 100,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: width * scale,
      height: height * scale,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      transform: `scale(${scale})`,
      transformOrigin: 'top left',
      background: '#fff',
      borderRadius: 2,
      overflow: 'hidden',
      boxShadow: '0 20px 80px rgba(0,0,0,.4)'
    }
  }, children || /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#bbb'
    }
  }, aid))), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      fontSize: 14,
      fontWeight: 500,
      opacity: .85,
      textAlign: 'center'
    }
  }, (sec.labels || {})[aid] ?? artboard.props.label, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: .5,
      marginLeft: 10,
      fontVariantNumeric: 'tabular-nums'
    }
  }, idx + 1, " / ", peers.length))), /*#__PURE__*/React.createElement(Arrow, {
    dir: "left",
    onClick: () => go(-1)
  }), /*#__PURE__*/React.createElement(Arrow, {
    dir: "right",
    onClick: () => go(1)
  }), /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      position: 'absolute',
      bottom: 20,
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      gap: 8
    }
  }, peers.map((p, i) => /*#__PURE__*/React.createElement("button", {
    key: p,
    onClick: () => ctx.setFocus(`${sectionId}/${p}`),
    style: {
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      width: 6,
      height: 6,
      borderRadius: 3,
      background: i === idx ? '#fff' : 'rgba(255,255,255,.3)'
    }
  })))), document.body);
}

// ─────────────────────────────────────────────────────────────
// Post-it — absolute-positioned sticky note
// ─────────────────────────────────────────────────────────────
function DCPostIt({
  children,
  top,
  left,
  right,
  bottom,
  rotate = -2,
  width = 180
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top,
      left,
      right,
      bottom,
      width,
      background: DC.postitBg,
      padding: '14px 16px',
      fontFamily: '"Comic Sans MS", "Marker Felt", "Segoe Print", cursive',
      fontSize: 14,
      lineHeight: 1.4,
      color: DC.postitText,
      boxShadow: '0 2px 8px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
      transform: `rotate(${rotate}deg)`,
      zIndex: 5
    }
  }, children);
}
Object.assign(window, {
  DesignCanvas,
  DCSection,
  DCArtboard,
  DCPostIt
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "design-canvas.jsx", error: String((e && e.message) || e) }); }

// screens/deployment-shell.jsx
try { (() => {
/* eslint-disable no-undef */
/* Deployment shell — back-link, title block, underlined tabs, body slot.
   Each Deployment is a top-level screen that wraps a recipe UI in the
   "Recipe" tab and exposes Workflow Graph / Stages / Runs / Artifacts /
   Settings / Logs as sibling views. */

const {
  useState: dUseState
} = React;

// ─── Tabs definition ─────────────────────────────────────────────────
const DEPLOYMENT_TABS = [{
  id: "recipe",
  label: "Recipe"
}, {
  id: "graph",
  label: "Workflow Graph"
}, {
  id: "stages",
  label: "Stages"
}, {
  id: "runs",
  label: "Runs & Traces"
}, {
  id: "artifacts",
  label: "Artifacts"
}, {
  id: "settings",
  label: "Settings"
}, {
  id: "logs",
  label: "Logs"
}];

// ─── Header — back-link + title row ──────────────────────────────────
function DeploymentHeader({
  moduleName,
  name,
  recipeId,
  status = "live"
}) {
  const statusChip = status === "live" ? /*#__PURE__*/React.createElement("span", {
    className: "chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot pulse"
  }), "live") : status === "warm" ? /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "warm") : /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "idle");
  return /*#__PURE__*/React.createElement("header", {
    className: "dep-header"
  }, /*#__PURE__*/React.createElement("button", {
    className: "back-link",
    type: "button"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "arrow_back"), "Back to deployments"), /*#__PURE__*/React.createElement("div", {
    className: "dep-header__row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dep-header__title-block"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "dep-header__title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-header__module"
  }, moduleName), /*#__PURE__*/React.createElement("span", {
    className: "dep-header__sep"
  }, "\u2014"), /*#__PURE__*/React.createElement("span", {
    className: "dep-header__name"
  }, name)), /*#__PURE__*/React.createElement("div", {
    className: "dep-header__meta"
  }, statusChip, /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "recipe ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, recipeId)))), /*#__PURE__*/React.createElement("div", {
    className: "dep-header__actions"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    type: "button"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "history"), "History"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    type: "button"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "verified"), "Validate"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    type: "button"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "play_arrow"), "Run"))));
}

// ─── Underlined tab strip ────────────────────────────────────────────
function DeploymentTabBar({
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "dep-tabs",
    role: "tablist"
  }, DEPLOYMENT_TABS.map(t => /*#__PURE__*/React.createElement("button", {
    key: t.id,
    type: "button",
    role: "tab",
    "aria-selected": value === t.id,
    className: `dep-tabs__btn ${value === t.id ? "is-active" : ""}`,
    onClick: () => onChange(t.id)
  }, t.label)));
}

// ─── Stub bodies for non-Recipe tabs ─────────────────────────────────
function StubBody({
  icon,
  title,
  body,
  hint
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "dep-stub"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined dep-stub__glyph"
  }, icon), /*#__PURE__*/React.createElement("div", {
    className: "dep-stub__title"
  }, title), /*#__PURE__*/React.createElement("div", {
    className: "dep-stub__body"
  }, body), hint && /*#__PURE__*/React.createElement("div", {
    className: "dep-stub__hint mono"
  }, hint));
}

// ─── Main shell ──────────────────────────────────────────────────────
function DeploymentShell({
  moduleName,
  name,
  recipeId,
  status,
  recipe,
  // node — the recipe UI
  graph,
  stages,
  runs,
  artifacts,
  settings,
  logs,
  // optional override slots
  initialTab = "recipe"
}) {
  const [tab, setTab] = dUseState(initialTab);
  const stubs = {
    graph: /*#__PURE__*/React.createElement(StubBody, {
      icon: "account_tree",
      title: "Workflow Graph",
      body: "Interactive DAG view \u2014 draggable nodes, zoom, mini-map.",
      hint: "phase 3 \xB7 stub"
    }),
    stages: /*#__PURE__*/React.createElement(StubBody, {
      icon: "timeline",
      title: "Stages",
      body: "Pipeline checkpoints with per-stage durations and cache hits.",
      hint: "phase 3 \xB7 stub"
    }),
    runs: /*#__PURE__*/React.createElement(StubBody, {
      icon: "timer",
      title: "Runs & Traces",
      body: "Per-run trace tree, span breakdown, and span-level logs.",
      hint: "phase 3 \xB7 stub"
    }),
    artifacts: /*#__PURE__*/React.createElement(StubBody, {
      icon: "inventory_2",
      title: "Artifacts",
      body: "Output artifacts produced by this deployment, browsable and downloadable.",
      hint: "phase 3 \xB7 stub"
    }),
    settings: /*#__PURE__*/React.createElement(StubBody, {
      icon: "tune",
      title: "Settings",
      body: "Deployment-level configuration \u2014 restore policy, env vars, secrets, recipe overrides.",
      hint: "stub"
    }),
    logs: /*#__PURE__*/React.createElement(StubBody, {
      icon: "terminal",
      title: "Logs",
      body: "Streaming stdout / stderr from the deployment runtime.",
      hint: "stub"
    })
  };
  const bodyByTab = {
    recipe: recipe,
    graph: graph ?? stubs.graph,
    stages: stages ?? stubs.stages,
    runs: runs ?? stubs.runs,
    artifacts: artifacts ?? stubs.artifacts,
    settings: settings ?? stubs.settings,
    logs: logs ?? stubs.logs
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "screen dep-screen"
  }, /*#__PURE__*/React.createElement(DeploymentHeader, {
    moduleName: moduleName,
    name: name,
    recipeId: recipeId,
    status: status
  }), /*#__PURE__*/React.createElement(DeploymentTabBar, {
    value: tab,
    onChange: setTab
  }), /*#__PURE__*/React.createElement("div", {
    className: "dep-body"
  }, bodyByTab[tab]));
}
window.DeploymentShell = DeploymentShell;
})(); } catch (e) { __ds_ns.__errors.push({ path: "screens/deployment-shell.jsx", error: String((e && e.message) || e) }); }

// screens/emotion-tts.jsx
try { (() => {
/* eslint-disable no-undef */
/* Emotion TTS — Dialogue Batch
   ─────────────────────────────────────────────────────────────────────
   Composed from app primitives (PageHero, Section, .input-recess, .seg,
   .module-icon, .preview-card, .bar, .tool-pill, .diag-block, .pill).
   Screen-specific atoms (.etts-*) cover the radar chart, character
   mapping editor, dialogue parser, and waveform. */

const {
  useState: eUseState,
  useRef: eUseRef,
  useCallback: eUseCallback,
  useMemo: eUseMemo,
  useEffect: eUseEffect
} = React;

// ── deterministic pseudo-random ─────────────────────────────────────
function ettsBars(seed, n, intensity) {
  const out = new Array(n);
  let x = seed;
  for (let i = 0; i < n; i++) {
    x = (x * 9301 + 49297) % 233280;
    const r = x / 233280;
    const env = Math.min(1, i / 10, (n - i) / 10);
    out[i] = Math.max(0.06, env * (0.22 + r * 0.78) * intensity);
  }
  return out;
}

// ── 8-axis emotion vector ───────────────────────────────────────────
const ETTS_AXES = [
// ordered clockwise from top
{
  key: "happy",
  label: "happy",
  angle: -90
}, {
  key: "angry",
  label: "angry",
  angle: -45
}, {
  key: "sad",
  label: "sad",
  angle: 0
}, {
  key: "afraid",
  label: "afraid",
  angle: 45
}, {
  key: "disgusted",
  label: "disgusted",
  angle: 90
}, {
  key: "melancholic",
  label: "melancholic",
  angle: 135
}, {
  key: "surprised",
  label: "surprised",
  angle: 180
}, {
  key: "calm",
  label: "calm",
  angle: -135
}];
const ZERO_VEC = ETTS_AXES.reduce((a, x) => (a[x.key] = 0, a), {});

// ── built-in + sample-saved emotion presets ─────────────────────────
const ETTS_PRESETS = [
// built-in
{
  id: "p-neutral",
  name: "Neutral",
  kind: "builtin",
  vec: {
    ...ZERO_VEC,
    calm: 0.30
  }
}, {
  id: "p-warm",
  name: "Warm Narrative",
  kind: "builtin",
  vec: {
    ...ZERO_VEC,
    happy: 0.45,
    calm: 0.55
  }
}, {
  id: "p-thriller",
  name: "Thriller",
  kind: "builtin",
  vec: {
    ...ZERO_VEC,
    afraid: 0.62,
    surprised: 0.38,
    angry: 0.22
  }
}, {
  id: "p-grief",
  name: "Grief",
  kind: "builtin",
  vec: {
    ...ZERO_VEC,
    sad: 0.78,
    melancholic: 0.62
  }
},
// user-saved
{
  id: "p-friendly",
  name: "Friendly Teen",
  kind: "custom",
  author: "you",
  ago: "2h",
  vec: {
    ...ZERO_VEC,
    happy: 0.72,
    surprised: 0.32,
    calm: 0.18
  }
}, {
  id: "p-villain",
  name: "Soft Villain",
  kind: "custom",
  author: "you",
  ago: "yesterday",
  vec: {
    ...ZERO_VEC,
    angry: 0.55,
    disgusted: 0.42,
    calm: 0.30
  }
}, {
  id: "p-bittersweet",
  name: "Bittersweet",
  kind: "custom",
  author: "you",
  ago: "3d",
  vec: {
    ...ZERO_VEC,
    happy: 0.38,
    melancholic: 0.58,
    sad: 0.22
  }
}];

// ── character library: speaker → reference audio ────────────────────
const ETTS_REF_LIB = [{
  id: "ref-elena",
  name: "elena_session_03.wav",
  meta: "0:42 · 48 kHz · stereo",
  seed: 421,
  hue: "secondary"
}, {
  id: "ref-graphite",
  name: "graphite_take_a.flac",
  meta: "1:12 · 44.1 kHz · mono",
  seed: 117,
  hue: "primary"
}, {
  id: "ref-koto",
  name: "koto_jp_master.wav",
  meta: "0:54 · 48 kHz · stereo",
  seed: 803,
  hue: "primary"
}, {
  id: "ref-narrator",
  name: "narrator_low_pass.mp3",
  meta: "1:34 · 44.1 kHz · mono",
  seed: 219,
  hue: "tertiary"
}];

// preset built-in voices (no reference audio needed)
const ETTS_PRESET_VOICES = [{
  id: "preset-aurora",
  name: "Aurora",
  sub: "EN · F · warm"
}, {
  id: "preset-graphite",
  name: "Graphite",
  sub: "EN · M · gravelly"
}, {
  id: "preset-meridian",
  name: "Meridian",
  sub: "EN · NB · airy"
}];

// ── sample dialogue script ──────────────────────────────────────────
const SAMPLE_SCRIPT = `[Bob] Hey there. Did you see what landed on staging last night?
[Alice] Hello — yeah, I saw it just before I logged off.
[Bob|emotion_vector:happy=0.72,surprised=0.32] Honestly, I'm impressed it shipped at all.
[Alice|qwen:Friendly teen, slightly skeptical] I mean... it's nice, but did anyone actually test the rollback?
[Narrator|preset:Bittersweet] Two hours later, the dashboard turned red.
[Bob] We never test the rollback.`;

// ── dialogue parser: script -> structured lines ────────────────────
function parseDialogue(text) {
  const lines = [];
  // split on newlines, but allow blank lines between blocks
  const raw = text.split(/\n/);
  let idx = 0;
  for (const r of raw) {
    const m = r.match(/^\s*\[([^\]|]+)(?:\|([^\]]+))?\]\s*(.*)$/);
    if (!m) {
      if (r.trim() === "") continue;
      lines.push({
        idx: ++idx,
        character: null,
        override: null,
        text: r.trim()
      });
      continue;
    }
    lines.push({
      idx: ++idx,
      character: m[1].trim(),
      override: m[2] ? m[2].trim() : null,
      text: m[3].trim()
    });
  }
  return lines;
}

// derive unique characters from parsed lines
function uniqueCharacters(lines) {
  const seen = new Map();
  for (const l of lines) {
    if (!l.character) continue;
    if (!seen.has(l.character)) {
      seen.set(l.character, {
        name: l.character,
        count: 0
      });
    }
    seen.get(l.character).count += 1;
  }
  return [...seen.values()];
}

// classify the override snippet
function overrideKind(s) {
  if (!s) return null;
  if (s.startsWith("emotion_vector:")) return {
    kind: "vector",
    label: "VECTOR"
  };
  if (s.startsWith("qwen:")) return {
    kind: "qwen",
    label: "QWEN"
  };
  if (s.startsWith("preset:")) return {
    kind: "preset",
    label: "PRESET"
  };
  if (s.startsWith("audio:")) return {
    kind: "audio",
    label: "AUDIO"
  };
  return {
    kind: "raw",
    label: "OVERRIDE"
  };
}

// ═══════════════════════════════════════════════════════════════════
//  RADAR CHART — interactive 8-axis emotion editor
// ═══════════════════════════════════════════════════════════════════
function EttsRadar({
  vec,
  onChange,
  size = 280
}) {
  const ref = eUseRef(null);
  const cx = size / 2,
    cy = size / 2;
  const rMax = size / 2 - 36; // leave room for labels
  const rings = 4;
  const axisPoint = (axis, v) => {
    const rad = axis.angle * Math.PI / 180;
    return [cx + Math.cos(rad) * rMax * v, cy + Math.sin(rad) * rMax * v];
  };
  const labelPoint = axis => {
    const rad = axis.angle * Math.PI / 180;
    const r = rMax + 18;
    return [cx + Math.cos(rad) * r, cy + Math.sin(rad) * r];
  };

  // polygon for current vector
  const polyPoints = ETTS_AXES.map(a => axisPoint(a, vec[a.key] ?? 0).join(",")).join(" ");

  // drag handler — find nearest axis, project onto it
  const setFromEvent = e => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width * size;
    const py = (e.clientY - rect.top) / rect.height * size;
    const dx = px - cx,
      dy = py - cy;
    const distFromCenter = Math.sqrt(dx * dx + dy * dy);
    const angleDeg = Math.atan2(dy, dx) * 180 / Math.PI;

    // find closest axis by angular distance
    let best = ETTS_AXES[0],
      bestDelta = 999;
    for (const a of ETTS_AXES) {
      const d = Math.abs((a.angle - angleDeg + 540) % 360 - 180);
      if (d < bestDelta) {
        bestDelta = d;
        best = a;
      }
    }
    if (bestDelta > 22) return; // outside influence cone of any axis
    const next = Math.max(0, Math.min(1, distFromCenter / rMax));
    onChange({
      ...vec,
      [best.key]: parseFloat(next.toFixed(2))
    });
  };
  const onDown = e => {
    setFromEvent(e);
    const move = ev => setFromEvent(ev);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  return /*#__PURE__*/React.createElement("svg", {
    className: "etts-radar",
    ref: ref,
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`,
    onPointerDown: onDown
  }, Array.from({
    length: rings
  }).map((_, i) => {
    const t = (i + 1) / rings;
    const pts = ETTS_AXES.map(a => axisPoint(a, t).join(",")).join(" ");
    return /*#__PURE__*/React.createElement("polygon", {
      key: i,
      className: "etts-radar__ring",
      points: pts
    });
  }), ETTS_AXES.map((a, i) => {
    const [x, y] = axisPoint(a, 1);
    return /*#__PURE__*/React.createElement("line", {
      key: i,
      className: "etts-radar__spoke",
      x1: cx,
      y1: cy,
      x2: x,
      y2: y
    });
  }), /*#__PURE__*/React.createElement("polygon", {
    className: "etts-radar__poly",
    points: polyPoints
  }), ETTS_AXES.map((a, i) => {
    const v = vec[a.key] ?? 0;
    const [x, y] = axisPoint(a, v);
    return /*#__PURE__*/React.createElement("g", {
      key: i,
      className: `etts-radar__node ${v > 0.05 ? "is-on" : ""}`
    }, /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: 5
    }));
  }), ETTS_AXES.map((a, i) => {
    const [x, y] = labelPoint(a);
    const v = vec[a.key] ?? 0;
    let anchor = "middle";
    if (a.angle > -80 && a.angle < 80) anchor = "start";
    if (a.angle > 100 || a.angle < -100) anchor = "end";
    return /*#__PURE__*/React.createElement("text", {
      key: i,
      x: x,
      y: y,
      className: `etts-radar__label ${v > 0.05 ? "is-on" : ""}`,
      textAnchor: anchor,
      dominantBaseline: "middle"
    }, a.label);
  }));
}

// ── Slider primitive (matches existing .slider) ────────────────────
function EttsSlider({
  label,
  value,
  min = 0,
  max = 1,
  step = 0.01,
  format,
  manual,
  onChange
}) {
  const ref = eUseRef(null);
  const drag = eUseRef(false);
  const setFromEvent = e => {
    const r = ref.current.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const raw = min + t * (max - min);
    const snapped = Math.round(raw / step) * step;
    onChange(parseFloat(snapped.toFixed(3)));
  };
  const onDown = e => {
    drag.current = true;
    setFromEvent(e);
    const move = ev => {
      if (drag.current) setFromEvent(ev);
    };
    const up = () => {
      drag.current = false;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const pct = (value - min) / (max - min) * 100;
  return /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, /*#__PURE__*/React.createElement("span", null, label), /*#__PURE__*/React.createElement("span", {
    className: `mono ${manual ? "" : "accent-text"}`,
    style: manual ? {
      color: "var(--tertiary)"
    } : null
  }, format ? format(value) : value.toFixed(2))), /*#__PURE__*/React.createElement("div", {
    className: "slider",
    ref: ref,
    onPointerDown: onDown,
    style: {
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "slider__track"
  }, /*#__PURE__*/React.createElement("div", {
    className: "slider__fill",
    style: {
      width: `${pct}%`,
      background: manual ? "var(--tertiary)" : null
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "slider__thumb",
    style: {
      left: `${pct}%`,
      boxShadow: manual ? "0 0 0 3px color-mix(in oklch, var(--tertiary) 30%, transparent)" : null
    }
  })));
}

// ── Waveform ────────────────────────────────────────────────────────
function EttsWaveform({
  seed,
  intensity,
  playing,
  onTogglePlay
}) {
  const bars = eUseMemo(() => ettsBars(seed, 128, 0.5 + intensity * 0.6), [seed, intensity]);
  const [playhead, setPlayhead] = eUseState(0.42);
  const setFromEvent = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    setPlayhead(t);
  };
  const total = 3.4;
  const loopStart = 0.30,
    loopEnd = 0.74;
  const fmt = s => `0:0${Math.floor(s)}.${Math.floor(s * 10 % 10)}`;
  return /*#__PURE__*/React.createElement("div", {
    className: "etts-wave"
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-wave__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot pulse"
  }), "T-039"), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "22.05 kHz \xB7 16-bit"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, fmt(playhead * total), " / ", fmt(total))), /*#__PURE__*/React.createElement("div", {
    className: "etts-wave__canvas",
    onPointerDown: setFromEvent
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-wave__loop",
    style: {
      left: `${loopStart * 100}%`,
      right: `${(1 - loopEnd) * 100}%`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "etts-wave__bars"
  }, bars.map((b, i) => {
    const t = i / bars.length;
    const inLoop = t >= loopStart && t <= loopEnd;
    const past = t <= playhead;
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      className: `etts-wave__bar ${inLoop ? "loop" : ""} ${past ? "past" : ""}`,
      style: {
        height: `${Math.max(8, b * 100)}%`
      }
    });
  })), /*#__PURE__*/React.createElement("div", {
    className: "etts-wave__playhead",
    style: {
      left: `${playhead * 100}%`
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "etts-wave__ruler"
  }, [0, 1, 2, 3].map(s => /*#__PURE__*/React.createElement("span", {
    key: s,
    className: "etts-wave__tick",
    style: {
      left: `${s / total * 100}%`
    }
  }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("b", {
    className: "mono"
  }, s, "s"))))), /*#__PURE__*/React.createElement("div", {
    className: "etts-wave__transport"
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    title: "Previous"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "skip_previous")), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    title: "Rewind"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "replay_10")), /*#__PURE__*/React.createElement("button", {
    className: "etts-wave__play",
    onClick: onTogglePlay,
    title: playing ? "Pause" : "Play"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, playing ? "pause" : "play_arrow")), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    title: "Loop"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "repeat")), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn",
    title: "Next"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "skip_next")), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "loop ", /*#__PURE__*/React.createElement("span", {
    className: "accent-text"
  }, ((loopEnd - loopStart) * total).toFixed(1), "s")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    style: {
      height: 32
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "file_download"), "WAV")));
}

// ═══════════════════════════════════════════════════════════════════
//  Highlighted dialogue script editor
// ═══════════════════════════════════════════════════════════════════
function EttsScriptEditor({
  value,
  onChange,
  characterColors
}) {
  // Build a syntax-highlighted overlay that mirrors the textarea
  // (read-only ghost layer behind the textarea).
  const highlighted = eUseMemo(() => {
    const out = [];
    const lines = value.split("\n");
    lines.forEach((line, li) => {
      const m = line.match(/^(\s*)\[([^\]|]+)(\|[^\]]+)?\](.*)$/);
      if (!m) {
        out.push(/*#__PURE__*/React.createElement("span", {
          key: li
        }, line, "\n"));
        return;
      }
      const [, lead, char, ovr, rest] = m;
      const color = characterColors[char.trim()] || "var(--on-surface-variant)";
      out.push(/*#__PURE__*/React.createElement("span", {
        key: li
      }, lead, /*#__PURE__*/React.createElement("span", {
        className: "etts-tok etts-tok--bracket"
      }, "["), /*#__PURE__*/React.createElement("span", {
        className: "etts-tok etts-tok--char",
        style: {
          color,
          borderColor: color
        }
      }, char), ovr && /*#__PURE__*/React.createElement("span", {
        className: "etts-tok etts-tok--ovr"
      }, ovr), /*#__PURE__*/React.createElement("span", {
        className: "etts-tok etts-tok--bracket"
      }, "]"), /*#__PURE__*/React.createElement("span", {
        className: "etts-tok etts-tok--text"
      }, rest), "\n"));
    });
    return out;
  }, [value, characterColors]);
  return /*#__PURE__*/React.createElement("div", {
    className: "etts-script"
  }, /*#__PURE__*/React.createElement("pre", {
    className: "etts-script__ghost",
    "aria-hidden": "true"
  }, highlighted), /*#__PURE__*/React.createElement("textarea", {
    className: "etts-script__input",
    spellCheck: false,
    value: value,
    onChange: e => onChange(e.target.value)
  }));
}

// ═══════════════════════════════════════════════════════════════════
//  EMOTION TTS SCREEN
// ═══════════════════════════════════════════════════════════════════
function ScreenEmotionTTS({
  bare = false
} = {}) {
  const [script, setScript] = eUseState(SAMPLE_SCRIPT);
  const [mode, setMode] = eUseState("vector"); // none | audio | vector | qwen
  const [vec, setVec] = eUseState({
    ...ZERO_VEC,
    happy: 0.62,
    surprised: 0.34,
    calm: 0.18
  });
  const [alpha, setAlpha] = eUseState(1.0);
  const [qwenPrompt, setQwenPrompt] = eUseState("");
  const [activePreset, setActivePreset] = eUseState(null);
  const [presets, setPresets] = eUseState(ETTS_PRESETS);
  const [newPresetName, setNewPresetName] = eUseState("");
  const [intensity, setIntensity] = eUseState(0.74);
  const [speed, setSpeed] = eUseState(1.00);
  const [pitch, setPitch] = eUseState(0);
  const [seed, setSeed] = eUseState(8137);
  const [playing, setPlaying] = eUseState(false);

  // unified voice library — uploaded refs + presets, edited/managed in Section 02
  const [voiceLib, setVoiceLib] = eUseState(() => [...ETTS_REF_LIB.map(v => ({
    ...v,
    kind: "ref",
    uploadedAt: "today"
  })), ...ETTS_PRESET_VOICES.map(v => ({
    ...v,
    kind: "preset",
    uploadedAt: "built-in"
  }))]);
  const [voicePlayingId, setVoicePlayingId] = eUseState(null);
  const [voiceFilter, setVoiceFilter] = eUseState("all"); // all | ref | preset
  const [voiceQuery, setVoiceQuery] = eUseState("");
  const [renamingId, setRenamingId] = eUseState(null);
  const [renameDraft, setRenameDraft] = eUseState("");
  const [globalVoiceMenuOpen, setGlobalVoiceMenuOpen] = eUseState(false);
  const [dragOver, setDragOver] = eUseState(false);

  // quick mode — bypass character mapping, use one voice for the whole text
  const [quickMode, setQuickMode] = eUseState(false);
  const [quickVoiceId, setQuickVoiceId] = eUseState("ref-graphite");
  const [quickPickerOpen, setQuickPickerOpen] = eUseState(false);
  const [quickText, setQuickText] = eUseState("Welcome back. Today's brief is short — three updates, one risk, and a request for your sign-off before five o'clock.");

  // dialogue parsing
  const lines = eUseMemo(() => parseDialogue(script), [script]);
  const characters = eUseMemo(() => uniqueCharacters(lines), [lines]);

  // character → reference-audio mapping
  const [charMap, setCharMap] = eUseState({
    Bob: {
      kind: "ref",
      refId: "ref-graphite"
    },
    Alice: {
      kind: "ref",
      refId: "ref-elena"
    },
    Narrator: {
      kind: "preset",
      voiceId: "preset-meridian"
    }
  });
  const [activeCharId, setActiveCharId] = eUseState("Bob");

  // assign deterministic colors to characters
  const characterColors = eUseMemo(() => {
    const palette = ["#ba9eff", "#9093ff", "#ff8439", "#22c55e", "#ffd34a", "#ff7aa8"];
    const out = {};
    characters.forEach((c, i) => {
      out[c.name] = palette[i % palette.length];
    });
    return out;
  }, [characters]);

  // applying a preset to the radar
  const applyPreset = p => {
    setVec({
      ...p.vec
    });
    setActivePreset(p.id);
    setMode("vector");
  };
  const onRadarChange = next => {
    setVec(next);
    setActivePreset(null);
  };
  // Top axes (>= 0.05), sorted high → low
  const topAxes = ETTS_AXES.map(a => ({
    ...a,
    v: vec[a.key] ?? 0
  })).filter(a => a.v >= 0.05).sort((a, b) => b.v - a.v);
  // Auto-suggested preset name from top 1–2 axes
  const suggestedName = topAxes.length === 0 ? "" : topAxes.length === 1 ? topAxes[0].label.charAt(0).toUpperCase() + topAxes[0].label.slice(1) : `${topAxes[0].label.charAt(0).toUpperCase()}${topAxes[0].label.slice(1)} + ${topAxes[1].label}`;
  const effectiveName = newPresetName.trim() || suggestedName;
  const canSavePreset = effectiveName.length > 0 && topAxes.length > 0;
  const savePreset = () => {
    if (!canSavePreset) return;
    const id = `p-u-${Date.now()}`;
    const p = {
      id,
      name: effectiveName,
      kind: "custom",
      author: "you",
      ago: "just now",
      vec: {
        ...vec
      }
    };
    setPresets([...presets, p]);
    setActivePreset(id);
    setNewPresetName("");
  };
  const deletePreset = id => {
    setPresets(presets.filter(p => p.id !== id));
    if (activePreset === id) setActivePreset(null);
  };
  const totalChars = script.length;
  const lineCount = lines.length;
  const dialogueLines = lines.filter(l => l.character).length;
  const wordCount = script.replace(/\[[^\]]+\]/g, "").trim().split(/\s+/).filter(Boolean).length;
  const estDuration = (wordCount / (2.6 * speed)).toFixed(1);
  const dominantAxis = ETTS_AXES.reduce((best, a) => (vec[a.key] ?? 0) > (vec[best.key] ?? 0) ? a : best, ETTS_AXES[0]);
  const vecMagnitude = Math.sqrt(ETTS_AXES.reduce((s, a) => s + Math.pow(vec[a.key] ?? 0, 2), 0));

  // Map override character names to mapping status
  const unmappedCount = characters.filter(c => !charMap[c.name]).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "screen etts"
  }, !bare && /*#__PURE__*/React.createElement("div", {
    className: "draft-banner etts-banner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "graphic_eq"), /*#__PURE__*/React.createElement("span", null, "INDEXTTS \xB7 ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "cuda:0"), " \xB7 ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, dialogueLines), " dialogue lines", " · ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, characters.length), " characters", unmappedCount > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, " \xB7 ", /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--tertiary)"
    }
  }, unmappedCount, " unmapped"))), /*#__PURE__*/React.createElement("span", {
    className: "draft-banner__sep"
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      height: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "history"), "History"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    style: {
      height: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "graphic_eq"), "Generate + Export ZIP")), !bare && /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: /*#__PURE__*/React.createElement("span", null, "EXTENSION \xB7 ", /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, "nexus.emotion-tts")),
    accent: "secondary",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Emotion TTS ", /*#__PURE__*/React.createElement("span", {
      className: "hero__accent"
    }, "\u2014 Dialogue Batch")),
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "chip live"
    }, /*#__PURE__*/React.createElement("span", {
      className: "chip-dot pulse"
    }), "ready"), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, "indextts-1.5b"), " \xB7 ", /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, "22.05"), " kHz"), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, lineCount), " lines"), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "~ ", /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, estDuration, "s"), " @ ", /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, speed.toFixed(2), "\xD7"))),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "file_open"), "Import script"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "graphic_eq"), "Generate"))
  }), bare && /*#__PURE__*/React.createElement("div", {
    className: "dep-recipe-banner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "graphic_eq"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "indextts-1.5b"), " \xB7 ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "cuda:0"), " \xB7 ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "22.05"), " kHz"), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, dialogueLines), " lines"), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, characters.length), " chars"), unmappedCount > 0 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      color: "var(--tertiary)"
    }
  }, unmappedCount, " unmapped")), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "~", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, estDuration, "s"), " @ ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, speed.toFixed(2), "\xD7"))), /*#__PURE__*/React.createElement("div", {
    className: "etts-stack"
  }, /*#__PURE__*/React.createElement(Section, {
    number: "01",
    title: "Script",
    right: /*#__PURE__*/React.createElement("div", {
      className: "etts-script-meta-r"
    }, quickMode ? /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, quickText.length.toString().padStart(3, "0")), " chars", /*#__PURE__*/React.createElement("span", {
      className: "meta-sep",
      style: {
        margin: "0 8px"
      }
    }, "\xB7"), /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, quickText.split(/\n/).filter(Boolean).length.toString().padStart(2, "0")), " lines", /*#__PURE__*/React.createElement("span", {
      className: "meta-sep",
      style: {
        margin: "0 8px"
      }
    }, "\xB7"), /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, quickText.trim().split(/\s+/).filter(Boolean).length.toString().padStart(3, "0")), " words") : /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, characters.length), " chars \xB7 ", /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, dialogueLines), " lines \xB7 ", /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, wordCount), " words"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-ghost",
      style: {
        height: 28
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "help"), "Syntax"))
  }, /*#__PURE__*/React.createElement("div", {
    className: `etts-quick-bar ${quickMode ? "is-on" : ""}`
  }, /*#__PURE__*/React.createElement("label", {
    className: "etts-quick-check"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: quickMode,
    onChange: e => setQuickMode(e.target.checked)
  }), /*#__PURE__*/React.createElement("span", {
    className: "etts-quick-check__box"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "check")), /*#__PURE__*/React.createElement("span", {
    className: "etts-quick-check__label"
  }, /*#__PURE__*/React.createElement("span", {
    className: "etts-quick-check__title"
  }, "Quick mode"), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "single voice \xB7 plain prose \xB7 no character syntax"))), quickMode && (() => {
    const v = voiceLib.find(x => x.id === quickVoiceId) || voiceLib[0];
    const bars = ettsBars(v && v.seed || 7, 16, 0.7);
    return /*#__PURE__*/React.createElement("div", {
      className: "etts-quick-picker"
    }, /*#__PURE__*/React.createElement("button", {
      className: `etts-quick-voice ${quickPickerOpen ? "is-open" : ""}`,
      onClick: () => setQuickPickerOpen(!quickPickerOpen)
    }, /*#__PURE__*/React.createElement("span", {
      className: `etts-vcard__icon etts-vcard__icon--${v ? v.kind : "ref"}`,
      style: {
        width: 28,
        height: 28
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, v && v.kind === "preset" ? "stars" : "graphic_eq")), /*#__PURE__*/React.createElement("span", {
      className: "etts-quick-voice__body"
    }, /*#__PURE__*/React.createElement("span", {
      className: "etts-quick-voice__name"
    }, v ? v.name : "Pick a voice"), /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, v ? v.kind === "ref" ? v.meta : v.sub : "library has " + voiceLib.length + " voices")), /*#__PURE__*/React.createElement("span", {
      className: "etts-quick-voice__wave"
    }, bars.map((b, i) => /*#__PURE__*/React.createElement("i", {
      key: i,
      style: {
        height: `${b * 100}%`
      }
    }))), /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined etts-quick-voice__caret"
    }, quickPickerOpen ? "expand_less" : "expand_more")), quickPickerOpen && /*#__PURE__*/React.createElement("div", {
      className: "etts-quick-menu"
    }, /*#__PURE__*/React.createElement("div", {
      className: "etts-quick-menu__head"
    }, /*#__PURE__*/React.createElement("span", {
      className: "eyebrow-mini"
    }, "SELECT VOICE"), /*#__PURE__*/React.createElement("button", {
      className: "link-btn",
      onClick: () => {
        setQuickPickerOpen(false); /* could scroll to library */
      }
    }, "manage library \u2192")), /*#__PURE__*/React.createElement("div", {
      className: "etts-quick-menu__group"
    }, /*#__PURE__*/React.createElement("div", {
      className: "muted-mono etts-quick-menu__group-label"
    }, "UPLOADED"), voiceLib.filter(x => x.kind === "ref").map(opt => {
      const sel = quickVoiceId === opt.id;
      return /*#__PURE__*/React.createElement("button", {
        key: opt.id,
        className: `etts-quick-menu__item ${sel ? "is-selected" : ""}`,
        onClick: () => {
          setQuickVoiceId(opt.id);
          setQuickPickerOpen(false);
        }
      }, /*#__PURE__*/React.createElement("span", {
        className: "etts-vlib__apply-dot etts-vlib__apply-dot--ref"
      }), /*#__PURE__*/React.createElement("span", {
        className: "etts-quick-menu__item-name"
      }, opt.name), /*#__PURE__*/React.createElement("span", {
        className: "muted-mono"
      }, opt.meta), sel && /*#__PURE__*/React.createElement("span", {
        className: "material-symbols-outlined"
      }, "check"));
    })), /*#__PURE__*/React.createElement("div", {
      className: "etts-quick-menu__group"
    }, /*#__PURE__*/React.createElement("div", {
      className: "muted-mono etts-quick-menu__group-label"
    }, "BUILT-IN"), voiceLib.filter(x => x.kind === "preset").map(opt => {
      const sel = quickVoiceId === opt.id;
      return /*#__PURE__*/React.createElement("button", {
        key: opt.id,
        className: `etts-quick-menu__item ${sel ? "is-selected" : ""}`,
        onClick: () => {
          setQuickVoiceId(opt.id);
          setQuickPickerOpen(false);
        }
      }, /*#__PURE__*/React.createElement("span", {
        className: "etts-vlib__apply-dot etts-vlib__apply-dot--preset"
      }), /*#__PURE__*/React.createElement("span", {
        className: "etts-quick-menu__item-name"
      }, opt.name), /*#__PURE__*/React.createElement("span", {
        className: "muted-mono"
      }, opt.sub), sel && /*#__PURE__*/React.createElement("span", {
        className: "material-symbols-outlined"
      }, "check"));
    }))));
  })()), quickMode ? /*#__PURE__*/React.createElement("div", {
    className: "etts-quick-editor"
  }, /*#__PURE__*/React.createElement("textarea", {
    className: "etts-quick-textarea",
    value: quickText,
    onChange: e => setQuickText(e.target.value),
    placeholder: "Type or paste plain text. The selected voice will read every word.",
    spellCheck: "false"
  }), /*#__PURE__*/React.createElement("div", {
    className: "etts-quick-editor__foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "Quick mode bypasses ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "[Char]"), " tags, cast mapping, and per-line overrides \u2014 your global emotion + performance settings still apply."), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "~", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, (quickText.trim().split(/\s+/).filter(Boolean).length / (2.6 * speed)).toFixed(1), "s"), " @ ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, speed.toFixed(2), "\xD7")))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(EttsScriptEditor, {
    value: script,
    onChange: setScript,
    characterColors: characterColors
  }), /*#__PURE__*/React.createElement("div", {
    className: "etts-legend"
  }, /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "syntax:"), /*#__PURE__*/React.createElement("code", {
    className: "etts-legend__code"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--secondary)"
    }
  }, "[Char]"), " text"), /*#__PURE__*/React.createElement("code", {
    className: "etts-legend__code"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--secondary)"
    }
  }, "[Char"), "|", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)"
    }
  }, "emotion_vector:happy=0.7"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--secondary)"
    }
  }, "]")), /*#__PURE__*/React.createElement("code", {
    className: "etts-legend__code"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--secondary)"
    }
  }, "[Char"), "|", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)"
    }
  }, "qwen:Friendly teen"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--secondary)"
    }
  }, "]")), /*#__PURE__*/React.createElement("code", {
    className: "etts-legend__code"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--secondary)"
    }
  }, "[Char"), "|", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--accent)"
    }
  }, "preset:Bittersweet"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--secondary)"
    }
  }, "]"))))), /*#__PURE__*/React.createElement(Section, {
    number: "02",
    title: "Voice library",
    right: /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, voiceLib.length), " voices", /*#__PURE__*/React.createElement("span", {
      className: "meta-sep",
      style: {
        margin: "0 8px"
      }
    }, "\xB7"), /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, voiceLib.filter(v => v.kind === "ref").length), " uploaded")
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib"
  }, /*#__PURE__*/React.createElement("div", {
    className: `etts-vlib__drop ${dragOver ? "is-over" : ""}`,
    onDragOver: e => {
      e.preventDefault();
      setDragOver(true);
    },
    onDragLeave: () => setDragOver(false),
    onDrop: e => {
      e.preventDefault();
      setDragOver(false);
      const files = [...(e.dataTransfer?.files || [])];
      if (files.length === 0) return;
      const newVoices = files.slice(0, 6).map((f, i) => ({
        id: `ref-up-${Date.now()}-${i}`,
        kind: "ref",
        name: f.name,
        meta: `${(f.size / 1024 / 1024).toFixed(1)} MB · pending`,
        seed: Math.floor(Math.random() * 999),
        hue: ["primary", "secondary", "tertiary"][i % 3],
        uploadedAt: "now"
      }));
      setVoiceLib([...newVoices, ...voiceLib]);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib__drop-icon"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "cloud_upload")), /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib__drop-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib__drop-title"
  }, "Drop reference audio to add a voice", /*#__PURE__*/React.createElement("span", {
    className: "muted-mono",
    style: {
      marginLeft: 12
    }
  }, ".wav \xB7 .mp3 \xB7 .flac \xB7 .ogg \xB7 4\u201330s recommended")), /*#__PURE__*/React.createElement("div", {
    className: "muted-mono"
  }, "or ", /*#__PURE__*/React.createElement("button", {
    className: "link-btn",
    type: "button"
  }, "browse files"), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep",
    style: {
      margin: "0 8px"
    }
  }, "\xB7"), /*#__PURE__*/React.createElement("button", {
    className: "link-btn",
    type: "button"
  }, "paste URL"), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep",
    style: {
      margin: "0 8px"
    }
  }, "\xB7"), /*#__PURE__*/React.createElement("button", {
    className: "link-btn",
    type: "button"
  }, "record from mic"))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary etts-vlib__drop-cta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "add"), "Upload")), /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib__toolbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "input-recess etts-vlib__search"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "search"), /*#__PURE__*/React.createElement("input", {
    value: voiceQuery,
    onChange: e => setVoiceQuery(e.target.value),
    placeholder: "Search voices\u2026"
  })), /*#__PURE__*/React.createElement("div", {
    className: "seg seg--mini etts-vlib__filter"
  }, [["all", "ALL", "graphic_eq"], ["ref", "UPLOADED", "upload_file"], ["preset", "BUILT-IN", "stars"]].map(([k, label, glyph]) => /*#__PURE__*/React.createElement("button", {
    key: k,
    className: `seg__btn ${voiceFilter === k ? "is-active" : ""}`,
    onClick: () => setVoiceFilter(k)
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, glyph), label))), /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib__apply"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary etts-vlib__apply-btn",
    onClick: () => setGlobalVoiceMenuOpen(!globalVoiceMenuOpen)
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "flash_on"), "Apply to all", /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 14,
      marginLeft: 4
    }
  }, globalVoiceMenuOpen ? "expand_less" : "expand_more")), globalVoiceMenuOpen && /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib__apply-menu"
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib__apply-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-mini"
  }, "SET ALL CHARACTERS TO")), voiceLib.slice(0, 6).map(v => /*#__PURE__*/React.createElement("button", {
    key: v.id,
    className: "etts-vlib__apply-item",
    onClick: () => {
      const next = {};
      characters.forEach(c => {
        next[c.name] = v.kind === "ref" ? {
          kind: "ref",
          refId: v.id
        } : {
          kind: "preset",
          voiceId: v.id
        };
      });
      setCharMap(next);
      setGlobalVoiceMenuOpen(false);
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: `etts-vlib__apply-dot etts-vlib__apply-dot--${v.kind}`
  }), /*#__PURE__*/React.createElement("span", {
    className: "etts-vlib__apply-name"
  }, v.name), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, v.kind === "ref" ? "uploaded" : "preset"))), /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib__apply-foot muted-mono"
  }, "Will overwrite the ", characters.length, " character mapping", characters.length === 1 ? "" : "s", " below.")))), /*#__PURE__*/React.createElement("div", {
    className: "etts-vlib__grid"
  }, voiceLib.filter(v => voiceFilter === "all" ? true : v.kind === voiceFilter).filter(v => voiceQuery.trim() === "" ? true : (v.name + (v.sub || "")).toLowerCase().includes(voiceQuery.toLowerCase())).map(v => {
    const isPlaying = voicePlayingId === v.id;
    const bars = Array.from({
      length: 28
    }, (_, i) => 0.18 + 0.82 * Math.abs(Math.sin((i + (v.seed || 0)) * 0.7)) * (1 - i / 60));
    const isRenaming = renamingId === v.id;
    const usedBy = Object.entries(charMap).filter(([_, m]) => m.kind === "ref" && m.refId === v.id || m.kind === "preset" && m.voiceId === v.id).map(([c]) => c);
    return /*#__PURE__*/React.createElement("div", {
      key: v.id,
      className: `etts-vcard ${isPlaying ? "is-playing" : ""}`
    }, /*#__PURE__*/React.createElement("div", {
      className: "etts-vcard__head"
    }, /*#__PURE__*/React.createElement("div", {
      className: `etts-vcard__icon etts-vcard__icon--${v.kind}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, v.kind === "ref" ? "graphic_eq" : "stars")), /*#__PURE__*/React.createElement("div", {
      className: "etts-vcard__title-block"
    }, isRenaming ? /*#__PURE__*/React.createElement("input", {
      className: "etts-vcard__rename input-recess",
      autoFocus: true,
      value: renameDraft,
      onChange: e => setRenameDraft(e.target.value),
      onBlur: () => {
        if (renameDraft.trim()) {
          setVoiceLib(voiceLib.map(x => x.id === v.id ? {
            ...x,
            name: renameDraft.trim()
          } : x));
        }
        setRenamingId(null);
      },
      onKeyDown: e => {
        if (e.key === "Enter") e.target.blur();
      }
    }) : /*#__PURE__*/React.createElement("button", {
      className: "etts-vcard__title",
      onDoubleClick: () => {
        setRenamingId(v.id);
        setRenameDraft(v.name);
      }
    }, v.name), /*#__PURE__*/React.createElement("div", {
      className: "muted-mono"
    }, v.kind === "ref" ? v.meta : v.sub, /*#__PURE__*/React.createElement("span", {
      className: "meta-sep",
      style: {
        margin: "0 6px"
      }
    }, "\xB7"), v.kind === "ref" ? v.uploadedAt : "built-in")), /*#__PURE__*/React.createElement("span", {
      className: `etts-vcard__chip etts-vcard__chip--${v.kind}`
    }, v.kind === "ref" ? "UPLOADED" : "PRESET")), /*#__PURE__*/React.createElement("button", {
      className: "etts-vcard__wave",
      onClick: () => setVoicePlayingId(isPlaying ? null : v.id)
    }, /*#__PURE__*/React.createElement("span", {
      className: "etts-vcard__play material-symbols-outlined"
    }, isPlaying ? "pause" : "play_arrow"), /*#__PURE__*/React.createElement("div", {
      className: "etts-vcard__wave-bars"
    }, bars.map((b, i) => /*#__PURE__*/React.createElement("i", {
      key: i,
      style: {
        height: `${b * 100}%`
      }
    })))), /*#__PURE__*/React.createElement("div", {
      className: "etts-vcard__foot"
    }, usedBy.length > 0 ? /*#__PURE__*/React.createElement("div", {
      className: "etts-vcard__used"
    }, /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, "used by"), usedBy.map(c => /*#__PURE__*/React.createElement("span", {
      key: c,
      className: "etts-vcard__used-chip",
      style: {
        color: characterColors[c],
        borderColor: characterColors[c]
      }
    }, c))) : /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, "unassigned"), /*#__PURE__*/React.createElement("div", {
      className: "etts-vcard__actions"
    }, /*#__PURE__*/React.createElement("button", {
      className: "icon-btn icon-btn--sm",
      title: "Rename",
      onClick: () => {
        setRenamingId(v.id);
        setRenameDraft(v.name);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "edit")), /*#__PURE__*/React.createElement("button", {
      className: "icon-btn icon-btn--sm",
      title: "Duplicate"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "content_copy")), v.kind === "ref" && /*#__PURE__*/React.createElement("button", {
      className: "icon-btn icon-btn--sm icon-btn--danger",
      title: "Delete",
      onClick: () => setVoiceLib(voiceLib.filter(x => x.id !== v.id))
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "delete")))));
  })))), !quickMode && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Section, {
    number: "03",
    title: "Parsed dialogue",
    right: /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, dialogueLines), " / ", lineCount)
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-parsed"
  }, lines.map(l => {
    const ovr = overrideKind(l.override);
    const color = l.character ? characterColors[l.character] : "var(--outline)";
    return /*#__PURE__*/React.createElement("div", {
      key: l.idx,
      className: "etts-parsed-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "etts-parsed__idx mono"
    }, l.idx.toString().padStart(2, "0")), l.character ? /*#__PURE__*/React.createElement("span", {
      className: "etts-parsed__char",
      style: {
        color,
        borderColor: color
      }
    }, l.character) : /*#__PURE__*/React.createElement("span", {
      className: "etts-parsed__char etts-parsed__char--narration"
    }, "narration"), /*#__PURE__*/React.createElement("span", {
      className: "etts-parsed__text"
    }, l.text), ovr && /*#__PURE__*/React.createElement("span", {
      className: `etts-parsed__ovr etts-parsed__ovr--${ovr.kind}`
    }, ovr.label));
  }))), /*#__PURE__*/React.createElement(Section, {
    number: "04",
    title: "Cast \u2014 character mapping",
    right: /*#__PURE__*/React.createElement("span", {
      className: `chip ${unmappedCount > 0 ? "" : "live"}`
    }, /*#__PURE__*/React.createElement("span", {
      className: "chip-dot"
    }), unmappedCount > 0 ? `${unmappedCount} unmapped` : "all mapped")
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-cast"
  }, characters.map(c => {
    const m = charMap[c.name];
    const ref = m && m.kind === "ref" ? voiceLib.find(r => r.id === m.refId) : null;
    const preset = m && m.kind === "preset" ? voiceLib.find(v => v.id === m.voiceId) : null;
    const color = characterColors[c.name];
    const active = activeCharId === c.name;
    return /*#__PURE__*/React.createElement("button", {
      key: c.name,
      className: `etts-cast-row ${active ? "is-active" : ""}`,
      onClick: () => setActiveCharId(c.name)
    }, /*#__PURE__*/React.createElement("span", {
      className: "etts-cast__char",
      style: {
        color,
        borderColor: color,
        backgroundColor: `${color}1a`
      }
    }, c.name[0]), /*#__PURE__*/React.createElement("div", {
      className: "etts-cast__meta"
    }, /*#__PURE__*/React.createElement("div", {
      className: "etts-cast__name"
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color
      }
    }, c.name), /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, "\xB7 ", /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, c.count), " lines")), m ? m.kind === "ref" ? /*#__PURE__*/React.createElement("div", {
      className: "etts-cast__assign"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "graphic_eq"), /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, ref ? ref.name : "—"), /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, "\xB7 ", ref ? ref.meta : "")) : /*#__PURE__*/React.createElement("div", {
      className: "etts-cast__assign"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "record_voice_over"), /*#__PURE__*/React.createElement("span", null, preset ? preset.name : "—"), /*#__PURE__*/React.createElement("span", {
      className: "muted-mono"
    }, "\xB7 ", preset ? preset.sub : "")) : /*#__PURE__*/React.createElement("div", {
      className: "etts-cast__assign etts-cast__assign--empty"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "link_off"), /*#__PURE__*/React.createElement("span", null, "no voice mapped"))), /*#__PURE__*/React.createElement("span", {
      className: "etts-cast__action"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "arrow_forward")));
  })), activeCharId && (() => {
    const m = charMap[activeCharId] || {};
    const color = characterColors[activeCharId];
    return /*#__PURE__*/React.createElement("div", {
      className: "etts-cast-detail"
    }, /*#__PURE__*/React.createElement("div", {
      className: "etts-cast-detail__head"
    }, /*#__PURE__*/React.createElement("span", {
      className: "etts-cast__char",
      style: {
        color,
        borderColor: color,
        backgroundColor: `${color}1a`
      }
    }, activeCharId[0]), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "etts-cast-detail__title"
    }, "Assign voice for ", /*#__PURE__*/React.createElement("span", {
      style: {
        color
      }
    }, activeCharId)), /*#__PURE__*/React.createElement("div", {
      className: "muted-mono"
    }, "paste reference audio, or pick a built-in preset"))), /*#__PURE__*/React.createElement("div", {
      className: "seg seg--mini",
      style: {
        alignSelf: "flex-start"
      }
    }, /*#__PURE__*/React.createElement("button", {
      className: `seg__btn ${m.kind === "ref" ? "is-active" : ""}`,
      onClick: () => {
        const firstRef = voiceLib.find(v => v.kind === "ref");
        setCharMap({
          ...charMap,
          [activeCharId]: {
            kind: "ref",
            refId: m.refId || firstRef && firstRef.id || ETTS_REF_LIB[0].id
          }
        });
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "graphic_eq"), "Reference"), /*#__PURE__*/React.createElement("button", {
      className: `seg__btn ${m.kind === "preset" ? "is-active" : ""}`,
      onClick: () => {
        const firstPreset = voiceLib.find(v => v.kind === "preset");
        setCharMap({
          ...charMap,
          [activeCharId]: {
            kind: "preset",
            voiceId: m.voiceId || firstPreset && firstPreset.id || ETTS_PRESET_VOICES[0].id
          }
        });
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "record_voice_over"), "Preset")), m.kind === "ref" ? /*#__PURE__*/React.createElement("div", {
      className: "etts-ref-grid"
    }, voiceLib.filter(v => v.kind === "ref").map(r => {
      const bars = ettsBars(r.seed, 32, 0.85);
      const sel = m.refId === r.id;
      return /*#__PURE__*/React.createElement("button", {
        key: r.id,
        className: `etts-ref-tile ${sel ? "is-selected" : ""}`,
        onClick: () => setCharMap({
          ...charMap,
          [activeCharId]: {
            kind: "ref",
            refId: r.id
          }
        })
      }, /*#__PURE__*/React.createElement("div", {
        className: "etts-ref-tile__wave"
      }, bars.map((b, i) => /*#__PURE__*/React.createElement("i", {
        key: i,
        style: {
          height: `${b * 100}%`
        }
      }))), /*#__PURE__*/React.createElement("div", {
        className: "etts-ref-tile__name"
      }, r.name), /*#__PURE__*/React.createElement("div", {
        className: "muted-mono"
      }, r.meta), sel && /*#__PURE__*/React.createElement("span", {
        className: "etts-ref-tile__check material-symbols-outlined"
      }, "check_circle"));
    }), /*#__PURE__*/React.createElement("div", {
      className: "etts-ref-tile etts-ref-tile--drop"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "upload_file"), /*#__PURE__*/React.createElement("div", {
      className: "etts-ref-tile__name"
    }, "Drop audio"), /*#__PURE__*/React.createElement("div", {
      className: "muted-mono"
    }, ".wav \xB7 .mp3 \xB7 .flac"))) : /*#__PURE__*/React.createElement("div", {
      className: "etts-preset-voices"
    }, voiceLib.filter(v => v.kind === "preset").map(v => {
      const sel = m.voiceId === v.id;
      return /*#__PURE__*/React.createElement("button", {
        key: v.id,
        className: `etts-preset-voice ${sel ? "is-selected" : ""}`,
        onClick: () => setCharMap({
          ...charMap,
          [activeCharId]: {
            kind: "preset",
            voiceId: v.id
          }
        })
      }, /*#__PURE__*/React.createElement(ModuleIcon, {
        glyph: "record_voice_over",
        hue: "primary"
      }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", null, v.name), /*#__PURE__*/React.createElement("div", {
        className: "muted-mono"
      }, v.sub)), sel && /*#__PURE__*/React.createElement("span", {
        className: "material-symbols-outlined",
        style: {
          color: "var(--accent)",
          marginLeft: "auto"
        }
      }, "check_circle"));
    })));
  })())), /*#__PURE__*/React.createElement(Section, {
    number: "05",
    title: "Emotion",
    right: /*#__PURE__*/React.createElement("div", {
      className: "seg seg--mini"
    }, [["none", "NONE", "circle"], ["audio", "AUDIO REF", "graphic_eq"], ["vector", "VECTOR", "radar"], ["qwen", "QWEN", "auto_awesome"]].map(([k, label, glyph]) => /*#__PURE__*/React.createElement("button", {
      key: k,
      className: `seg__btn ${mode === k ? "is-active" : ""}`,
      onClick: () => setMode(k)
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, glyph), label)))
  }, mode === "none" && /*#__PURE__*/React.createElement("div", {
    className: "etts-mode-empty"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "circle"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "etts-mode-empty__title"
  }, "No emotion conditioning"), /*#__PURE__*/React.createElement("div", {
    className: "muted-mono"
  }, "Voices speak in their reference register. Per-line ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "[Char|...]"), " overrides still apply."))), mode === "audio" && /*#__PURE__*/React.createElement("div", {
    className: "etts-mode-empty"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "graphic_eq"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "etts-mode-empty__title"
  }, "Emotion taken from per-character audio reference"), /*#__PURE__*/React.createElement("div", {
    className: "muted-mono"
  }, "The mapping editor above wires references. The global panel only toggles the mode."))), mode === "vector" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "etts-radar-wrap"
  }, /*#__PURE__*/React.createElement(EttsRadar, {
    vec: vec,
    onChange: onRadarChange,
    size: 360
  }), /*#__PURE__*/React.createElement("div", {
    className: "etts-radar-side"
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-radar-readout"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-mini"
  }, "DOMINANT"), /*#__PURE__*/React.createElement("div", {
    className: "etts-radar-readout__name accent-text"
  }, dominantAxis.label), /*#__PURE__*/React.createElement("div", {
    className: "muted-mono"
  }, "\u2016v\u2016 = ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, vecMagnitude.toFixed(2)))), /*#__PURE__*/React.createElement("div", {
    className: "etts-radar-axes"
  }, ETTS_AXES.map(a => {
    const v = vec[a.key] ?? 0;
    return /*#__PURE__*/React.createElement("button", {
      key: a.key,
      className: `etts-axis-chip ${v > 0.05 ? "is-on" : ""}`,
      onClick: () => onRadarChange({
        ...vec,
        [a.key]: v > 0.05 ? 0 : 0.5
      })
    }, /*#__PURE__*/React.createElement("span", {
      className: "etts-axis-chip__name"
    }, a.label), /*#__PURE__*/React.createElement("span", {
      className: "etts-axis-chip__bar"
    }, /*#__PURE__*/React.createElement("i", {
      style: {
        width: `${v * 100}%`
      }
    })), /*#__PURE__*/React.createElement("span", {
      className: "mono etts-axis-chip__val"
    }, v.toFixed(2)));
  })), /*#__PURE__*/React.createElement("div", {
    className: "etts-radar-actions"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      height: 30
    },
    onClick: () => {
      setVec({
        ...ZERO_VEC
      });
      setActivePreset(null);
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "restart_alt"), "Reset")))), /*#__PURE__*/React.createElement("div", {
    className: `etts-save-preset ${canSavePreset ? "" : "is-disabled"}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-save-preset__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "bookmark_add"), /*#__PURE__*/React.createElement("span", {
    className: "etts-save-preset__title"
  }, "Save current as preset"), topAxes.length === 0 && /*#__PURE__*/React.createElement("span", {
    className: "etts-save-preset__hint mono"
  }, "adjust the radar to enable")), /*#__PURE__*/React.createElement("div", {
    className: "etts-save-preset__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-save-preset__fp"
  }, /*#__PURE__*/React.createElement(EttsRadarMini, {
    vec: vec,
    size: 44
  }), /*#__PURE__*/React.createElement("div", {
    className: "etts-save-preset__chips"
  }, topAxes.length === 0 ? /*#__PURE__*/React.createElement("span", {
    className: "etts-save-preset__chip is-empty"
  }, "no axes set") : topAxes.slice(0, 3).map(a => /*#__PURE__*/React.createElement("span", {
    key: a.key,
    className: "etts-save-preset__chip"
  }, a.label, /*#__PURE__*/React.createElement("b", {
    className: "mono"
  }, a.v.toFixed(2)))), topAxes.length > 3 && /*#__PURE__*/React.createElement("span", {
    className: "etts-save-preset__chip is-more mono"
  }, "+", topAxes.length - 3))), /*#__PURE__*/React.createElement("div", {
    className: "etts-save-preset__form"
  }, /*#__PURE__*/React.createElement("input", {
    className: "input-recess etts-save-preset__input",
    placeholder: suggestedName || "name your preset…",
    value: newPresetName,
    onChange: e => setNewPresetName(e.target.value),
    onKeyDown: e => {
      if (e.key === "Enter") savePreset();
    },
    disabled: topAxes.length === 0
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary etts-save-preset__btn",
    onClick: savePreset,
    disabled: !canSavePreset
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "add"), "Save")))), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-mini"
  }, "PRESETS \xB7 BUILT-IN"), /*#__PURE__*/React.createElement("div", {
    className: "etts-presets"
  }, presets.filter(p => p.kind === "builtin").map(p => /*#__PURE__*/React.createElement("button", {
    key: p.id,
    className: `etts-preset ${activePreset === p.id ? "is-active" : ""}`,
    onClick: () => applyPreset(p)
  }, /*#__PURE__*/React.createElement(EttsRadarMini, {
    vec: p.vec
  }), /*#__PURE__*/React.createElement("span", {
    className: "etts-preset__name"
  }, p.name)))), presets.some(p => p.kind === "custom") && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-mini"
  }, "PRESETS \xB7 CUSTOM"), /*#__PURE__*/React.createElement("div", {
    className: "etts-presets"
  }, presets.filter(p => p.kind === "custom").map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    className: `etts-preset etts-preset--custom ${activePreset === p.id ? "is-active" : ""}`
  }, /*#__PURE__*/React.createElement("button", {
    className: "etts-preset__main",
    onClick: () => applyPreset(p)
  }, /*#__PURE__*/React.createElement(EttsRadarMini, {
    vec: p.vec
  }), /*#__PURE__*/React.createElement("span", {
    className: "etts-preset__name"
  }, p.name), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, p.ago)), /*#__PURE__*/React.createElement("button", {
    className: "etts-preset__del icon-btn",
    title: "Delete preset",
    onClick: e => {
      e.stopPropagation();
      deletePreset(p.id);
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "close"))))))), mode === "qwen" && /*#__PURE__*/React.createElement("div", {
    className: "etts-qwen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-qwen__icon"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "auto_awesome")), /*#__PURE__*/React.createElement("div", {
    className: "etts-qwen__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-qwen__label"
  }, /*#__PURE__*/React.createElement("span", null, "Qwen prompt"), /*#__PURE__*/React.createElement("span", {
    className: "chip ai"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "qwen-2.5-7b")), /*#__PURE__*/React.createElement("input", {
    className: "input-recess etts-qwen__input",
    placeholder: "exhausted but trying to stay upbeat \u2014 brief warmth before the second sentence",
    value: qwenPrompt,
    onChange: e => setQwenPrompt(e.target.value)
  })), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    style: {
      height: 36
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "graph_3"), "Map to vector")), /*#__PURE__*/React.createElement("div", {
    className: "etts-alpha"
  }, /*#__PURE__*/React.createElement(EttsSlider, {
    label: "Alpha \xB7 global mix",
    value: alpha,
    onChange: setAlpha,
    format: v => v.toFixed(2)
  }), /*#__PURE__*/React.createElement("div", {
    className: "muted-mono etts-alpha__hint"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "info"), "Per-line ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "[Char|...]"), " overrides bypass alpha"))), /*#__PURE__*/React.createElement(Section, {
    number: "06",
    title: "Performance"
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-perf"
  }, /*#__PURE__*/React.createElement(EttsSlider, {
    label: "Intensity",
    value: intensity,
    onChange: setIntensity,
    format: v => `${(v * 100).toFixed(0)}%`
  }), /*#__PURE__*/React.createElement(EttsSlider, {
    label: "Pace",
    min: 0.5,
    max: 2.0,
    step: 0.01,
    value: speed,
    onChange: setSpeed,
    manual: true,
    format: v => `${v.toFixed(2)}×`
  }), /*#__PURE__*/React.createElement(EttsSlider, {
    label: "Pitch",
    min: -12,
    max: 12,
    step: 1,
    value: pitch,
    onChange: setPitch,
    manual: true,
    format: v => `${v >= 0 ? "+" : ""}${v.toFixed(0)} st`
  })), /*#__PURE__*/React.createElement("div", {
    className: "diag-block etts-diag"
  }, /*#__PURE__*/React.createElement("div", {
    className: "diag-block__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "checklist"), /*#__PURE__*/React.createElement("span", null, "Pre-flight"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, 3 + (unmappedCount === 0 ? 1 : 0), " / 4 OK")), /*#__PURE__*/React.createElement("div", {
    className: `diag-row ${unmappedCount === 0 ? "diag-row--ok" : "diag-row--warn"}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, unmappedCount === 0 ? "check_circle" : "warning"), unmappedCount === 0 ? /*#__PURE__*/React.createElement(React.Fragment, null, "All ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, characters.length), " characters mapped to a voice") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, unmappedCount), " character", unmappedCount > 1 ? "s" : "", " unmapped \u2014 assign in section 03")), /*#__PURE__*/React.createElement("div", {
    className: "diag-row diag-row--ok"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "check_circle"), "Mode ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, mode.toUpperCase()), mode === "vector" && /*#__PURE__*/React.createElement(React.Fragment, null, " \xB7 dominant ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, dominantAxis.label))), /*#__PURE__*/React.createElement("div", {
    className: "diag-row diag-row--ok"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "check_circle"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, lineCount), " lines \xB7 ~", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, estDuration, "s"), " @ ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, speed.toFixed(2), "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "diag-row diag-row--info"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "info"), "Seed ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, seed), " \xB7 deterministic across the batch"))), /*#__PURE__*/React.createElement(Section, {
    number: "07",
    title: "Recent generations",
    right: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary",
      style: {
        height: 30
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "queue_music"), "Open Queue")
  }, /*#__PURE__*/React.createElement("div", {
    className: "etts-recent-empty"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "graphic_eq"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "etts-recent-empty__title"
  }, "No generations yet"), /*#__PURE__*/React.createElement("div", {
    className: "muted-mono"
  }, "Hit ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "Generate"), " to enqueue a batch. Track progress and compare takes in the Queue."))))));
}

// ── Mini radar (used in preset chips) ──────────────────────────────
function EttsRadarMini({
  vec,
  size = 36
}) {
  const cx = size / 2,
    cy = size / 2,
    rMax = size / 2 - 2;
  const axisPoint = (axis, v) => {
    const rad = axis.angle * Math.PI / 180;
    return [cx + Math.cos(rad) * rMax * v, cy + Math.sin(rad) * rMax * v];
  };
  const ringPts = ETTS_AXES.map(a => axisPoint(a, 1).join(",")).join(" ");
  const polyPts = ETTS_AXES.map(a => axisPoint(a, vec[a.key] ?? 0).join(",")).join(" ");
  return /*#__PURE__*/React.createElement("svg", {
    className: "etts-radar-mini",
    width: size,
    height: size,
    viewBox: `0 0 ${size} ${size}`
  }, /*#__PURE__*/React.createElement("polygon", {
    className: "etts-radar-mini__ring",
    points: ringPts
  }), /*#__PURE__*/React.createElement("polygon", {
    className: "etts-radar-mini__poly",
    points: polyPts
  }));
}
window.ScreenEmotionTTS = ScreenEmotionTTS;
})(); } catch (e) { __ds_ns.__errors.push({ path: "screens/emotion-tts.jsx", error: String((e && e.message) || e) }); }

// screens/installer-rework.jsx
try { (() => {
/* ─── Spec 035 rework — Dependencies tab (4 states) + Extensions gallery ───
   Same objects as production (dependencies.tab.tsx / step_row.tsx /
   gallery.ui.tsx), regrouped + rehierarchized. No new objects. */

/* ═══ Fixtures — SVI 2.0 Pro Video Generator's 13-step plan ═══════ */

const TOOLCHAIN = [{
  id: "python",
  glyph: "λ",
  type: "Runtime",
  sub: "language runtime"
}, {
  id: "ffmpeg",
  glyph: "▣",
  type: "Binary",
  sub: "ffmpeg >=4.0 (system path)"
}, {
  id: "pkgs",
  glyph: "{}",
  type: "Packages",
  sub: "third-party packages",
  req: ["python"]
}];
const MODELS = [{
  id: "model_wan_base",
  files: "0/2",
  size: "8.4 GB"
}, {
  id: "model_svi_lora",
  files: "0/2",
  size: "1.2 GB"
}, {
  id: "model_wan_encoder",
  files: "0/2",
  size: "2.3 GB"
}, {
  id: "model_tokenizer",
  files: "0/4",
  size: "12 MB"
}, {
  id: "model_vae",
  files: "0/1",
  size: "320 MB"
}, {
  id: "model_text_encoder",
  files: "0/2",
  size: "4.7 GB"
}, {
  id: "model_clip_vision",
  files: "0/1",
  size: "1.9 GB"
}, {
  id: "model_umt5_xxl",
  files: "0/2",
  size: "9.1 GB"
}, {
  id: "model_upscaler",
  files: "0/1",
  size: "680 MB"
}];
const VALIDATION = [{
  id: "validate",
  glyph: "✓",
  type: "Validation",
  sub: "worker handshake",
  req: ["pkgs"]
}];
const STATUS_META = {
  pending: {
    cls: "",
    label: "Pending"
  },
  running: {
    cls: "dep-status--running",
    label: "Installing"
  },
  ok: {
    cls: "dep-status--ok",
    label: "Installed"
  },
  failed: {
    cls: "dep-status--failed",
    label: "Failed"
  },
  paused: {
    cls: "dep-status--paused",
    label: "Paused"
  }
};

/* ═══ Dependencies tab primitives ═════════════════════════════════ */

function DepStatus({
  kind
}) {
  const m = STATUS_META[kind] || STATUS_META.pending;
  return /*#__PURE__*/React.createElement("span", {
    className: `dep-status ${m.cls}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-status__dot"
  }), m.label);
}
function DepTrail({
  kind,
  locked
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "dep-trail"
  }, /*#__PURE__*/React.createElement(DepStatus, {
    kind: kind
  }), kind === "ok" && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dep-act",
    "data-disabled": locked || undefined
  }, "Reinstall"), (kind === "pending" || kind === "paused") && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dep-act",
    "data-disabled": locked || undefined,
    title: locked ? "Install upstream first" : "Install only this step"
  }, "Install only this"), kind === "failed" && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dep-retry"
  }, "Retry"));
}
function Requires({
  req
}) {
  if (!req || req.length === 0) return null;
  return /*#__PURE__*/React.createElement("span", {
    className: "dep-req"
  }, "requires ", /*#__PURE__*/React.createElement("b", null, req.join(", ")));
}

/* Toolchain / validation row — keeps the glyph tile */
function ToolRow({
  step,
  kind,
  locked,
  live,
  error,
  errorOpen
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: `dep-row${kind === "running" ? " dep-row--running" : ""}`
  }, /*#__PURE__*/React.createElement("span", {
    className: `dep-tile${kind === "pending" || kind === "paused" ? " dep-tile--dim" : ""}`,
    "aria-hidden": "true"
  }, step.glyph), /*#__PURE__*/React.createElement("div", {
    className: "dep-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dep-title-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-id"
  }, step.id), /*#__PURE__*/React.createElement("span", {
    className: "dep-type"
  }, step.type)), /*#__PURE__*/React.createElement("span", {
    className: "dep-sub"
  }, step.sub), step.req && /*#__PURE__*/React.createElement("div", {
    className: "dep-meta-row"
  }, /*#__PURE__*/React.createElement(Requires, {
    req: step.req
  })), live && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "dep-progress",
    role: "progressbar",
    "aria-valuenow": live.pct,
    "aria-valuemin": "0",
    "aria-valuemax": "100"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-progress__fill",
    style: {
      width: `${live.pct}%`
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "dep-live"
  }, /*#__PURE__*/React.createElement("b", null, live.phase), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, live.detail))), error && !errorOpen && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dep-error-toggle"
  }, "View error details"), error && errorOpen && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dep-error-toggle"
  }, "Hide error details"), /*#__PURE__*/React.createElement("div", {
    className: "dep-error",
    role: "alert"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-error__line"
  }, error.line), /*#__PURE__*/React.createElement("span", {
    className: "dep-error__hint"
  }, error.hint), /*#__PURE__*/React.createElement("pre", {
    className: "dep-error__log"
  }, error.log)))), /*#__PURE__*/React.createElement(DepTrail, {
    kind: kind,
    locked: locked
  }));
}

/* Model row — denser, no tile; the group header carries the ✦ identity */
function ModelRow({
  m,
  kind,
  locked,
  live
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "dep-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-tile dep-tile--dim",
    style: {
      width: "26px",
      height: "26px",
      fontSize: "11px",
      borderRadius: "var(--r-sm)"
    },
    "aria-hidden": "true"
  }, "\u2726"), /*#__PURE__*/React.createElement("div", {
    className: "dep-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dep-title-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-id"
  }, m.id)), /*#__PURE__*/React.createElement("div", {
    className: "dep-meta-row"
  }, /*#__PURE__*/React.createElement("span", null, live ? live.files : m.files, " files"), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, m.size), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "\xB7"), /*#__PURE__*/React.createElement(Requires, {
    req: ["python"]
  })), live && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: `dep-progress${kind === "paused" ? " dep-progress--paused" : ""}`,
    role: "progressbar",
    "aria-valuenow": live.pct,
    "aria-valuemin": "0",
    "aria-valuemax": "100"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-progress__fill",
    style: {
      width: `${live.pct}%`
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "dep-live"
  }, /*#__PURE__*/React.createElement("b", null, live.phase), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, live.detail)))), /*#__PURE__*/React.createElement(DepTrail, {
    kind: kind,
    locked: locked
  }));
}
function DepGroupHead({
  num,
  title,
  right
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, num), /*#__PURE__*/React.createElement("h3", {
    className: "section__title"
  }, title), /*#__PURE__*/React.createElement("span", {
    className: "section__right muted-mono"
  }, right));
}
function DepBanner({
  done,
  headline,
  note,
  strip,
  actions
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "dep-banner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dep-banner__row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-banner__fraction"
  }, done, /*#__PURE__*/React.createElement("span", {
    className: "den"
  }, "/13")), /*#__PURE__*/React.createElement("div", {
    className: "dep-banner__text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-banner__eyebrow"
  }, "Dependency plan \xB7 13 steps"), /*#__PURE__*/React.createElement("span", {
    className: "dep-banner__headline"
  }, headline), note && /*#__PURE__*/React.createElement("span", {
    className: "dep-banner__note"
  }, note)), /*#__PURE__*/React.createElement("div", {
    className: "dep-banner__actions"
  }, actions)), /*#__PURE__*/React.createElement("div", {
    className: "dep-strip",
    "aria-hidden": "true"
  }, strip.map((k, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: `dep-strip__seg${k ? ` is-${k}` : ""}`
  }))));
}

/* ═══ The four states ═════════════════════════════════════════════ */

function DepsScreen({
  state
}) {
  /* per-state status of toolchain / models / validation */
  const S = state;
  const modelKinds = MODELS.map(m => S.modelOverrides && S.modelOverrides[m.id] ? S.modelOverrides[m.id].kind : S.modelDefault);
  const okModels = modelKinds.filter(k => k === "ok").length;
  const modelSummary = okModels === MODELS.length ? "9 items · 17/17 files · 28.6 GB on disk" : `9 items · ${S.modelFiles} files · ${S.modelRemaining} to download`;
  return /*#__PURE__*/React.createElement("div", {
    className: "dep-screen"
  }, /*#__PURE__*/React.createElement(DepBanner, {
    done: S.done,
    headline: S.headline,
    note: S.note,
    strip: S.strip,
    actions: S.actions
  }), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement(DepGroupHead, {
    num: "01",
    title: "Toolchain",
    right: "3 steps"
  }), /*#__PURE__*/React.createElement("div", {
    className: "dep-group"
  }, TOOLCHAIN.map(step => {
    const o = S.tool[step.id];
    return /*#__PURE__*/React.createElement(ToolRow, {
      key: step.id,
      step: step,
      kind: o.kind,
      locked: o.locked,
      live: o.live,
      error: o.error,
      errorOpen: o.errorOpen
    });
  }))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement(DepGroupHead, {
    num: "02",
    title: "Model weights",
    right: modelSummary
  }), /*#__PURE__*/React.createElement("div", {
    className: "dep-group"
  }, MODELS.map(m => {
    const o = S.modelOverrides && S.modelOverrides[m.id] || {};
    return /*#__PURE__*/React.createElement(ModelRow, {
      key: m.id,
      m: m,
      kind: o.kind || S.modelDefault,
      locked: o.locked !== undefined ? o.locked : S.modelLocked,
      live: o.live
    });
  }))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement(DepGroupHead, {
    num: "03",
    title: "Validation",
    right: "1 step"
  }), /*#__PURE__*/React.createElement("div", {
    className: "dep-group"
  }, VALIDATION.map(step => /*#__PURE__*/React.createElement(ToolRow, {
    key: step.id,
    step: step,
    kind: S.validate.kind,
    locked: S.validate.locked
  })))));
}
const ACT = {
  cancel: /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary"
  }, "Cancel"),
  idle: (anyOk, primary) => /*#__PURE__*/React.createElement(React.Fragment, null, anyOk && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-ghost btn-uninstall"
  }, "Uninstall"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary"
  }, "Reinstall everything"), primary)
};
const DEP_STATES = {
  installing: {
    done: 1,
    headline: "27.3 GB remaining · ↓ 8.4 MB/s",
    note: null,
    strip: ["run", "ok", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: ACT.cancel,
    tool: {
      python: {
        kind: "running",
        live: {
          pct: 59,
          phase: "Installing",
          detail: "124 MB / 210 MB · 59% · 8.4 MB/s · ETA 12s"
        }
      },
      ffmpeg: {
        kind: "ok",
        locked: true
      },
      pkgs: {
        kind: "pending",
        locked: true
      }
    },
    modelDefault: "pending",
    modelLocked: true,
    modelFiles: "0/17",
    modelRemaining: "28.6 GB",
    validate: {
      kind: "pending",
      locked: true
    }
  },
  failed: {
    done: 2,
    headline: "Some steps need attention",
    note: null,
    strip: ["ok", "ok", "fail", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: ACT.idle(true, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn-primary"
    }, "Install all")),
    tool: {
      python: {
        kind: "ok"
      },
      ffmpeg: {
        kind: "ok"
      },
      pkgs: {
        kind: "failed",
        errorOpen: true,
        error: {
          line: "pip: subprocess exited with code 1",
          hint: "A wheel failed to build. Retry usually resolves transient network errors; if it persists, check the log for the failing package.",
          log: "Collecting xformers==0.0.27\n  Downloading xformers-0.0.27.tar.gz (7.9 MB)\nERROR: Failed building wheel for xformers\nerror: command '/usr/bin/gcc' failed with exit code 1"
        }
      }
    },
    modelDefault: "pending",
    modelLocked: true,
    modelFiles: "0/17",
    modelRemaining: "28.6 GB",
    validate: {
      kind: "pending",
      locked: true
    }
  },
  paused: {
    done: 3,
    headline: "25.4 GB remaining",
    note: "paused — resume to continue from 3.2 GB already downloaded",
    strip: ["ok", "ok", "ok", "part", 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: ACT.idle(true, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn-primary"
    }, "Resume install")),
    tool: {
      python: {
        kind: "ok"
      },
      ffmpeg: {
        kind: "ok"
      },
      pkgs: {
        kind: "ok"
      }
    },
    modelDefault: "pending",
    modelLocked: false,
    modelFiles: "1/17",
    modelRemaining: "25.4 GB",
    modelOverrides: {
      model_wan_base: {
        kind: "paused",
        live: {
          pct: 38,
          files: "1/2",
          phase: "Paused",
          detail: "3.2 GB / 8.4 GB · 38%"
        }
      }
    },
    validate: {
      kind: "pending",
      locked: true
    }
  },
  done: {
    done: 13,
    headline: "All dependencies satisfied",
    note: null,
    strip: ["ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok"],
    actions: ACT.idle(true, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "btn btn-primary",
      disabled: true,
      style: {
        opacity: 0.45,
        cursor: "default"
      }
    }, "All set")),
    tool: {
      python: {
        kind: "ok"
      },
      ffmpeg: {
        kind: "ok"
      },
      pkgs: {
        kind: "ok"
      }
    },
    modelDefault: "ok",
    modelLocked: false,
    modelFiles: "17/17",
    modelRemaining: "0 B",
    validate: {
      kind: "ok"
    }
  }
};

/* ═══ Extensions gallery ══════════════════════════════════════════ */

const EXTS = [{
  initials: "LL",
  name: "Local LLM Chat & RAG",
  core: true,
  version: "0.2.0",
  pub: "nexus",
  missing: 3,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "NETWORK.LOOPBACK", "NETWORK.REMOTE"]
}, {
  initials: "E",
  name: "EmotionTTS",
  core: true,
  version: "0.2.0",
  pub: "nexus",
  ready: true,
  on: true,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"],
  metrics: {
    mem: "1.9 GB",
    lat: "412 ms"
  }
}, {
  initials: "LV",
  name: "LTX 2.3 Video Generator",
  core: true,
  version: "0.1.0",
  pub: "nexus",
  missing: 1,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"]
}, {
  initials: "LV",
  name: "LongCat Video Generator",
  core: true,
  version: "0.1.0",
  pub: "nexus",
  missing: 3,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"]
}, {
  initials: "SP",
  name: "SVI 2.0 Pro Video Generator",
  core: true,
  version: "0.1.0",
  pub: "nexus",
  missing: 10,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"]
}];
function XgCard({
  ext
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "xg-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-tile",
    "aria-hidden": "true"
  }, ext.initials), /*#__PURE__*/React.createElement("div", {
    className: "xg-headtext"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-name-row"
  }, /*#__PURE__*/React.createElement("a", {
    className: "xg-name",
    title: "Open extension settings"
  }, ext.name), ext.core && /*#__PURE__*/React.createElement("span", {
    className: "xg-core"
  }, "Core")), /*#__PURE__*/React.createElement("span", {
    className: "xg-version"
  }, "v", ext.version, " \xB7 ", ext.pub, ext.ready && /*#__PURE__*/React.createElement("span", {
    className: "ready"
  }, " \xB7 \u2713 ready"))), /*#__PURE__*/React.createElement("span", {
    className: "chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot pulse"
  }), "Active")), /*#__PURE__*/React.createElement("div", {
    className: "xg-caps"
  }, ext.caps.map((c, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: c
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, " · "), /*#__PURE__*/React.createElement("span", null, c)))), ext.metrics && /*#__PURE__*/React.createElement("div", {
    className: "xg-metrics"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-metric"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__label"
  }, "Peak memory"), /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__value"
  }, ext.metrics.mem)), /*#__PURE__*/React.createElement("div", {
    className: "xg-metric"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__label"
  }, "Avg latency"), /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__value"
  }, ext.metrics.lat))), /*#__PURE__*/React.createElement("div", {
    className: "xg-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-footer__icons"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "icon-btn",
    title: "Settings"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "settings")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "icon-btn",
    title: "Open extension folder"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "folder_open"))), ext.missing ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "xg-setup"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-setup__pulse",
    "aria-hidden": "true"
  }), "Set up", /*#__PURE__*/React.createElement("span", {
    className: "xg-setup__count"
  }, ext.missing, " missing")) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `xg-toggle${ext.on ? " is-on" : ""}`,
    role: "switch",
    "aria-checked": ext.on ? "true" : "false"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-toggle__knob"
  }))));
}
function ScreenExtensionsGallery() {
  const setupCount = EXTS.filter(e => e.missing).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "xg-screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow"
  }, "Operator surface \xB7 Capability registry"), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, "Extensions", /*#__PURE__*/React.createElement("span", {
    className: "hero__count mono"
  }, "\xB7 5"))), /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, "Built-in and externally installed extensions. Toggle to enable, manage dependencies, or open the gallery to install more.")), /*#__PURE__*/React.createElement("div", {
    className: "xg-stats"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__value"
  }, "5"), /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__label"
  }, "Total")), /*#__PURE__*/React.createElement("div", {
    className: "xg-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__value"
  }, "5"), /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__label"
  }, "Active")), /*#__PURE__*/React.createElement("div", {
    className: "xg-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: `xg-stat__value${setupCount > 0 ? " xg-stat__value--warn" : ""}`
  }, setupCount), /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__label"
  }, "Setup required"))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "01"), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, "Built-in")), /*#__PURE__*/React.createElement("ul", {
    className: "xg-grid"
  }, EXTS.map(ext => /*#__PURE__*/React.createElement("li", {
    key: ext.name
  }, /*#__PURE__*/React.createElement(XgCard, {
    ext: ext
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "02"), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, "External")), /*#__PURE__*/React.createElement("ul", {
    className: "xg-grid"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("div", {
    className: "xg-install",
    role: "button",
    tabIndex: "0",
    "aria-label": "Install new extension"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    "aria-hidden": "true"
  }, "add_box"), /*#__PURE__*/React.createElement("span", {
    className: "xg-install__title"
  }, "Install new extension"), /*#__PURE__*/React.createElement("span", {
    className: "xg-install__hint"
  }, "Open ZIP installer"))))));
}
Object.assign(window, {
  DepsScreen,
  DEP_STATES,
  ScreenExtensionsGallery
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "screens/installer-rework.jsx", error: String((e && e.message) || e) }); }

// screens/screens.jsx
try { (() => {
/* eslint-disable no-undef */
/* All five priority screens, plus shared mini-components.
   Each screen is a self-contained React component that takes no props
   and renders a complete page. */

const {
  useState: rUseState
} = React;

// ─── Shared mini-primitives ──────────────────────────────────────────
function Eyebrow({
  children,
  accent
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    "data-accent-text": accent || ""
  }, children);
}
function PageHero({
  eyebrow,
  title,
  accent,
  meta,
  actions
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__top"
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    accent: accent
  }, eyebrow)), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, title), actions && /*#__PURE__*/React.createElement("div", {
    className: "hero__actions"
  }, actions)), meta && /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, meta));
}
function Section({
  number,
  title,
  right,
  children,
  dense
}) {
  return /*#__PURE__*/React.createElement("section", {
    className: `section ${dense ? "section--dense" : ""}`
  }, /*#__PURE__*/React.createElement("header", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__num mono"
  }, number), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, title), right && /*#__PURE__*/React.createElement("div", {
    className: "section__right"
  }, right)), /*#__PURE__*/React.createElement("div", {
    className: "section__body"
  }, children));
}
function ModuleIcon({
  glyph,
  hue = "primary"
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: `module-icon module-icon--${hue}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, glyph));
}
function StatusChip({
  kind = "live",
  label
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: `chip ${kind}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), label);
}

// ═════════════════════════════════════════════════════════════════════
//  1. MODULE BLUEPRINT (read-only)
// ═════════════════════════════════════════════════════════════════════
function ScreenBlueprint() {
  const [activeRecipe, setActiveRecipe] = rUseState("captioning-rag");
  const [mode, setMode] = rUseState("recipe");
  const recipes = [{
    id: "captioning-rag",
    name: "Captioning · RAG",
    primary: true,
    steps: 7
  }, {
    id: "captioning-fast",
    name: "Fast Caption",
    primary: false,
    steps: 4
  }, {
    id: "captioning-batch",
    name: "Batch / Offline",
    primary: false,
    steps: 9
  }];
  const steps = [{
    i: 1,
    title: "Ingest Manifest",
    op: "manifest.read",
    stage: "Prepare",
    inputs: [["path", "input:image_dir"]]
  }, {
    i: 2,
    title: "Extract Frames",
    op: "vision.frames",
    stage: "Prepare",
    inputs: [["src", "ingest_manifest.files"]]
  }, {
    i: 3,
    title: "Vision Encode",
    op: "clip.encode",
    stage: "Generate",
    inputs: [["images", "extract_frames.tensor"]]
  }, {
    i: 4,
    title: "Retrieve Context",
    op: "rag.lookup",
    stage: "Generate",
    inputs: [["query", "vision_encode.embedding"], ["k", "value:8"]]
  }, {
    i: 5,
    title: "Caption · LLM",
    op: "llm.generate",
    stage: "Generate",
    inputs: [["context", "retrieve_context.docs"]],
    ai: true
  }, {
    i: 6,
    title: "Score · Coherence",
    op: "metric.coherence",
    stage: "Score"
  }, {
    i: 7,
    title: "Persist Artifact",
    op: "artifact.write",
    stage: "Persist"
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "screen blueprint"
  }, /*#__PURE__*/React.createElement("button", {
    className: "back-link",
    type: "button"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "arrow_back"), " Back to module"), /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "MODULE \xB7 BLUEPRINT",
    accent: "primary",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Caption Studio ", /*#__PURE__*/React.createElement("span", {
      className: "hero__accent"
    }, "\u2014 Captioning \xB7 RAG")),
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, "Recipe projection"), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, steps.length), " steps"), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, "14"), " nodes"), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, "21"), " edges"), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", {
      className: "chip live"
    }, /*#__PURE__*/React.createElement("span", {
      className: "chip-dot"
    }), "extension active")),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "play_arrow"), "Dry Run"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "file_download"), "Export .nx"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "rocket_launch"), "Clone to Deployment"))
  }), /*#__PURE__*/React.createElement("div", {
    className: "pill-row"
  }, recipes.map(r => /*#__PURE__*/React.createElement("button", {
    key: r.id,
    className: `pill ${activeRecipe === r.id ? "is-active" : ""}`,
    onClick: () => setActiveRecipe(r.id)
  }, r.primary && /*#__PURE__*/React.createElement("span", {
    className: "pill__star"
  }, "\u2605"), r.name, /*#__PURE__*/React.createElement("span", {
    className: "pill__count mono"
  }, r.steps)))), /*#__PURE__*/React.createElement("div", {
    className: "seg",
    role: "tablist"
  }, /*#__PURE__*/React.createElement("button", {
    className: `seg__btn ${mode === "recipe" ? "is-active" : ""}`,
    onClick: () => setMode("recipe")
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "list_alt"), "Recipe"), /*#__PURE__*/React.createElement("button", {
    className: `seg__btn ${mode === "workflow" ? "is-active" : ""}`,
    onClick: () => setMode("workflow")
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "account_tree"), "Workflow graph")), /*#__PURE__*/React.createElement(Section, {
    number: "01",
    title: "Overview",
    right: /*#__PURE__*/React.createElement("span", {
      className: "eyebrow-mini"
    }, "Recipe author \xB7 ext.vision-lab")
  }, /*#__PURE__*/React.createElement("p", {
    className: "overview"
  }, "Captioning pipeline that grounds a vision-language model in a vector store of prior captions. Designed for batch image archives with up to ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "10\u2076"), " entries; falls back to single-shot generation when the retrieval index is cold."), /*#__PURE__*/React.createElement("div", {
    className: "kv-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kv"
  }, /*#__PURE__*/React.createElement("span", {
    className: "kv__k"
  }, "Input"), /*#__PURE__*/React.createElement("span", {
    className: "kv__v mono"
  }, "image_dir, vector_store")), /*#__PURE__*/React.createElement("div", {
    className: "kv"
  }, /*#__PURE__*/React.createElement("span", {
    className: "kv__k"
  }, "Output"), /*#__PURE__*/React.createElement("span", {
    className: "kv__v mono"
  }, "artifact[caption.json]")), /*#__PURE__*/React.createElement("div", {
    className: "kv"
  }, /*#__PURE__*/React.createElement("span", {
    className: "kv__k"
  }, "Runtime"), /*#__PURE__*/React.createElement("span", {
    className: "kv__v"
  }, "GPU \xB7 A100 \xB7 40GB")), /*#__PURE__*/React.createElement("div", {
    className: "kv"
  }, /*#__PURE__*/React.createElement("span", {
    className: "kv__k"
  }, "P95 latency"), /*#__PURE__*/React.createElement("span", {
    className: "kv__v mono"
  }, "2.4s / image")))), /*#__PURE__*/React.createElement(Section, {
    number: "02",
    title: `Steps (${steps.length})`,
    right: /*#__PURE__*/React.createElement("div", {
      className: "stage-legend"
    }, ["Prepare", "Generate", "Score", "Persist"].map(s => /*#__PURE__*/React.createElement("span", {
      key: s,
      className: "stage-tag"
    }, s)))
  }, /*#__PURE__*/React.createElement("ol", {
    className: "step-list"
  }, steps.map(step => /*#__PURE__*/React.createElement("li", {
    key: step.i,
    className: "step"
  }, /*#__PURE__*/React.createElement("div", {
    className: "step__rail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "step__num mono"
  }, String(step.i).padStart(2, "0")), /*#__PURE__*/React.createElement("div", {
    className: "step__line"
  })), /*#__PURE__*/React.createElement("div", {
    className: "step__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "step__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "step__title"
  }, step.title), /*#__PURE__*/React.createElement("span", {
    className: "op-chip mono"
  }, step.op), step.ai && /*#__PURE__*/React.createElement("span", {
    className: "chip ai"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 13
    }
  }, "auto_awesome"), "AI"), /*#__PURE__*/React.createElement("span", {
    className: "stage-tag stage-tag--ghost"
  }, step.stage)), step.inputs && /*#__PURE__*/React.createElement("div", {
    className: "step__inputs"
  }, /*#__PURE__*/React.createElement("span", {
    className: "step__inputs-label"
  }, "Inputs"), step.inputs.map(([n, v]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    className: "step__input mono"
  }, /*#__PURE__*/React.createElement("span", {
    className: "step__input-name"
  }, n), /*#__PURE__*/React.createElement("span", {
    className: "step__input-arrow"
  }, "\u2190"), /*#__PURE__*/React.createElement("span", {
    className: v.startsWith("input:") ? "src-ext" : v.startsWith("value:") ? "src-val" : "src-ref"
  }, v))))))))), /*#__PURE__*/React.createElement("aside", {
    className: "float-inspector"
  }, /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-mini"
  }, "SELECTED \xB7 STEP 05"), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "close"))), /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__title"
  }, "Caption \xB7 LLM"), /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__meta mono"
  }, "llm.generate \xB7 v3.1.2"), /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__row"
  }, /*#__PURE__*/React.createElement("span", null, "Model"), /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "llama-3.3-70b-q4")), /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__row"
  }, /*#__PURE__*/React.createElement("span", null, "Temperature"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "0.42")), /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__row"
  }, /*#__PURE__*/React.createElement("span", null, "Max tokens"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "256")), /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__row"
  }, /*#__PURE__*/React.createElement("span", null, "Stop"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "[\"\\\\n\\\\n\"]")), /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "float-inspector__row float-inspector__ai"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip ai"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 13
    }
  }, "auto_awesome"), "Suggestion"), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 11
    }
  }, "Drop k \u2192 5 to halve latency at 0.7%-pt coherence cost."))));
}

// ═════════════════════════════════════════════════════════════════════
//  2. MODULE DRAFT / EDITOR
// ═════════════════════════════════════════════════════════════════════
function ScreenDraft() {
  const [tab, setTab] = rUseState("compose");
  return /*#__PURE__*/React.createElement("div", {
    className: "screen draft"
  }, /*#__PURE__*/React.createElement("div", {
    className: "draft-banner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "edit_note"), /*#__PURE__*/React.createElement("span", null, "Draft \xB7 ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "9f3c\u2026b21"), " \xB7 auto-saving every 500ms \xB7 47s ago"), /*#__PURE__*/React.createElement("span", {
    className: "draft-banner__sep"
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      height: 28
    }
  }, "Discard"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    style: {
      height: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "save"), "Save as Deployment")), /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "DRAFT \xB7 UNTITLED MODULE",
    accent: "tertiary",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Personal Code Reviewer ", /*#__PURE__*/React.createElement("span", {
      className: "hero__cursor"
    })),
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, "Forked from ", /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, "code.review.v2")), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "Manual override \xB7 tertiary"))
  }), /*#__PURE__*/React.createElement("div", {
    className: "seg",
    role: "tablist"
  }, /*#__PURE__*/React.createElement("button", {
    className: `seg__btn ${tab === "compose" ? "is-active" : ""}`,
    onClick: () => setTab("compose")
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "tune"), "Compose"), /*#__PURE__*/React.createElement("button", {
    className: `seg__btn ${tab === "schema" ? "is-active" : ""}`,
    onClick: () => setTab("schema")
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "schema"), "Schema"), /*#__PURE__*/React.createElement("button", {
    className: `seg__btn ${tab === "preview" ? "is-active" : ""}`,
    onClick: () => setTab("preview")
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "preview"), "Preview")), /*#__PURE__*/React.createElement("div", {
    className: "draft-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "draft-col"
  }, /*#__PURE__*/React.createElement(Section, {
    number: "01",
    title: "Identity"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Display name"), /*#__PURE__*/React.createElement("input", {
    className: "input-recess",
    defaultValue: "Personal Code Reviewer"
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Slug"), /*#__PURE__*/React.createElement("input", {
    className: "input-recess mono",
    defaultValue: "user/code-reviewer-v3"
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row"
  }, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Summary"), /*#__PURE__*/React.createElement("textarea", {
    className: "input-recess input-recess--multi",
    defaultValue: "Reviews diffs against a curated taste profile. Cites prior reviews via RAG; defers to a human when confidence < 0.6."
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-row form-row--split"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Category"), /*#__PURE__*/React.createElement("select", {
    className: "input-recess"
  }, /*#__PURE__*/React.createElement("option", null, "LLM"), /*#__PURE__*/React.createElement("option", null, "RAG"), /*#__PURE__*/React.createElement("option", null, "Vision"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Visibility"), /*#__PURE__*/React.createElement("div", {
    className: "seg seg--mini"
  }, /*#__PURE__*/React.createElement("button", {
    className: "seg__btn is-active"
  }, "Private"), /*#__PURE__*/React.createElement("button", {
    className: "seg__btn"
  }, "Workspace"), /*#__PURE__*/React.createElement("button", {
    className: "seg__btn"
  }, "Public"))))), /*#__PURE__*/React.createElement(Section, {
    number: "02",
    title: "Inputs",
    right: /*#__PURE__*/React.createElement("button", {
      className: "btn btn-ghost",
      style: {
        height: 28
      }
    }, "+ Add input")
  }, /*#__PURE__*/React.createElement("div", {
    className: "param-list"
  }, [{
    n: "diff",
    t: "string",
    req: true,
    d: "Unified diff text from any source"
  }, {
    n: "context.repo",
    t: "ref",
    req: true,
    d: "Repository handle for symbol resolution"
  }, {
    n: "taste",
    t: "embedding",
    req: false,
    d: "Optional taste vector — defaults to operator's profile"
  }, {
    n: "max_comments",
    t: "number",
    req: false,
    d: "Cap output to N comments. 0 = no cap."
  }].map(p => /*#__PURE__*/React.createElement("div", {
    key: p.n,
    className: "param"
  }, /*#__PURE__*/React.createElement("div", {
    className: "param__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "param__name mono"
  }, p.n), /*#__PURE__*/React.createElement("span", {
    className: `param__type mono param__type--${p.t}`
  }, p.t), p.req && /*#__PURE__*/React.createElement("span", {
    className: "param__req"
  }, "required")), /*#__PURE__*/React.createElement("div", {
    className: "param__desc"
  }, p.d))))), /*#__PURE__*/React.createElement(Section, {
    number: "03",
    title: "Generation"
  }, /*#__PURE__*/React.createElement("div", {
    className: "form-row form-row--split3"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Model"), /*#__PURE__*/React.createElement("div", {
    className: "model-pick"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined accent-text"
  }, "psychology"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "mono",
    style: {
      fontSize: 13
    }
  }, "claude-haiku-4-5"), /*#__PURE__*/React.createElement("div", {
    className: "muted-mono"
  }, "200k context \xB7 1024 out")), /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      marginLeft: "auto"
    }
  }, "expand_more"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Temperature ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "0.32")), /*#__PURE__*/React.createElement("div", {
    className: "slider"
  }, /*#__PURE__*/React.createElement("div", {
    className: "slider__track"
  }, /*#__PURE__*/React.createElement("div", {
    className: "slider__fill",
    style: {
      width: "32%"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "slider__thumb",
    style: {
      left: "32%"
    }
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    className: "form-label"
  }, "Top-p ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "0.95")), /*#__PURE__*/React.createElement("div", {
    className: "slider"
  }, /*#__PURE__*/React.createElement("div", {
    className: "slider__track"
  }, /*#__PURE__*/React.createElement("div", {
    className: "slider__fill",
    style: {
      width: "95%"
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "slider__thumb",
    style: {
      left: "95%"
    }
  })))))), /*#__PURE__*/React.createElement("aside", {
    className: "draft-preview"
  }, /*#__PURE__*/React.createElement("div", {
    className: "draft-preview__bar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-mini"
  }, "LIVE PREVIEW"), /*#__PURE__*/React.createElement("span", {
    className: "chip ai"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "synced"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "refresh")), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "open_in_full"))), /*#__PURE__*/React.createElement("div", {
    className: "draft-preview__body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "preview-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "preview-card__head"
  }, /*#__PURE__*/React.createElement(ModuleIcon, {
    glyph: "rate_review",
    hue: "tertiary"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "preview-card__title"
  }, "Personal Code Reviewer"), /*#__PURE__*/React.createElement("div", {
    className: "preview-card__sub mono"
  }, "user/code-reviewer-v3")), /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "draft")), /*#__PURE__*/React.createElement("div", {
    className: "preview-card__body muted"
  }, "Reviews diffs against a curated taste profile. Cites prior reviews via RAG; defers to a human when confidence < 0.6."), /*#__PURE__*/React.createElement("div", {
    className: "preview-card__cta"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    disabled: true
  }, "View Blueprint"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    disabled: true
  }, "Deploy Instance"))), /*#__PURE__*/React.createElement("div", {
    className: "diag-block"
  }, /*#__PURE__*/React.createElement("div", {
    className: "diag-block__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "checklist"), /*#__PURE__*/React.createElement("span", null, "Pre-flight"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "3 / 4 OK")), /*#__PURE__*/React.createElement("div", {
    className: "diag-row diag-row--ok"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "check_circle"), "Identity is unique within workspace"), /*#__PURE__*/React.createElement("div", {
    className: "diag-row diag-row--ok"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "check_circle"), "All required inputs declared"), /*#__PURE__*/React.createElement("div", {
    className: "diag-row diag-row--ok"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "check_circle"), "Model is reachable on selected runtime"), /*#__PURE__*/React.createElement("div", {
    className: "diag-row diag-row--warn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "warning"), "No cost cap set \u2014 runs are uncapped"))))));
}

// ═════════════════════════════════════════════════════════════════════
//  3. DEPLOYMENTS — INDEX
// ═════════════════════════════════════════════════════════════════════
function ScreenDeployments() {
  const items = [{
    name: "EmotionTTS · Dialogue Batch",
    slug: "user/emo-dialogue-batch",
    module: "EmotionTTS",
    moduleIcon: "graphic_eq",
    moduleHue: "secondary",
    state: "live",
    restore: "warm",
    runs: 148,
    ago: "just now"
  }, {
    name: "Local LLM · Local Chat",
    slug: "user/local-chat",
    module: "Local LLM",
    moduleIcon: "chat",
    moduleHue: "primary",
    state: "live",
    restore: "warm",
    runs: 362,
    ago: "5m ago"
  }, {
    name: "Local LLM · Local RAG Chat",
    slug: "user/local-rag-chat",
    module: "Local LLM",
    moduleIcon: "menu_book",
    moduleHue: "tertiary",
    state: "idle",
    restore: "warm",
    runs: 47,
    ago: "1h ago"
  }, {
    name: "ProductCopy · Q3 push",
    slug: "user/copy-prod-q3",
    module: "Copy Generator",
    moduleIcon: "edit_note",
    moduleHue: "primary",
    state: "live",
    restore: "warm",
    runs: 1284,
    ago: "2m ago"
  }, {
    name: "Vision · Aurora bench",
    slug: "user/aurora-bench-3",
    module: "Caption Studio",
    moduleIcon: "image",
    moduleHue: "secondary",
    state: "live",
    restore: "warm",
    runs: 86,
    ago: "11m ago"
  }, {
    name: "Triage · pager-duty",
    slug: "ops/triage-pager",
    module: "Incident Triage",
    moduleIcon: "emergency",
    moduleHue: "tertiary",
    state: "idle",
    restore: "cold",
    runs: 12,
    ago: "yesterday"
  }, {
    name: "Search · staging",
    slug: "user/staging-search",
    module: "Hybrid Search",
    moduleIcon: "search",
    moduleHue: "primary",
    state: "error",
    restore: "warm",
    runs: 4,
    ago: "3d ago"
  }, {
    name: "Embed · nightly recompute",
    slug: "ops/embed-nightly",
    module: "Embedder",
    moduleIcon: "memory",
    moduleHue: "secondary",
    state: "live",
    restore: "warm",
    runs: 214,
    ago: "12h ago"
  }, {
    name: "Reviewer · personal",
    slug: "user/code-reviewer-v3",
    module: "Code Reviewer",
    moduleIcon: "rate_review",
    moduleHue: "tertiary",
    state: "idle",
    restore: "warm",
    runs: 31,
    ago: "4h ago"
  }];
  const stateChip = s => ({
    live: "live",
    idle: "idle",
    error: "error"
  })[s];
  return /*#__PURE__*/React.createElement("div", {
    className: "screen deployments"
  }, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "WORKSPACE",
    accent: "primary",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Deployments ", /*#__PURE__*/React.createElement("span", {
      className: "hero__count mono"
    }, items.length)),
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, "Saved working states of modules \u2014 name, restore, and re-run them without touching the source.")),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("input", {
      className: "input-recess",
      placeholder: "Search\u2026",
      style: {
        width: 220,
        height: 36
      }
    }), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "filter_list"), "Filters \xB7 2"))
  }), /*#__PURE__*/React.createElement("div", {
    className: "deploy-summary"
  }, [{
    k: "LIVE",
    v: "5",
    hint: "of 9",
    tone: "ok"
  }, {
    k: "RUNS · 24H",
    v: "2,288",
    hint: "+18.4%",
    tone: "neu"
  }, {
    k: "P95 LATENCY",
    v: "342ms",
    hint: "+18ms",
    tone: "warn"
  }, {
    k: "SPEND · MTD",
    v: "$84.21",
    hint: "of $250 cap",
    tone: "neu"
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.k,
    className: `stat stat--${s.tone}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat__k"
  }, s.k), /*#__PURE__*/React.createElement("div", {
    className: "stat__v mono"
  }, s.v), /*#__PURE__*/React.createElement("div", {
    className: "stat__hint mono"
  }, s.hint)))), /*#__PURE__*/React.createElement("div", {
    className: "deploy-list"
  }, /*#__PURE__*/React.createElement("div", {
    className: "deploy-list__head"
  }, /*#__PURE__*/React.createElement("div", null, "NAME"), /*#__PURE__*/React.createElement("div", null, "MODULE"), /*#__PURE__*/React.createElement("div", null, "STATE"), /*#__PURE__*/React.createElement("div", null, "RUNS"), /*#__PURE__*/React.createElement("div", null, "UPDATED"), /*#__PURE__*/React.createElement("div", null)), items.map(d => /*#__PURE__*/React.createElement("div", {
    key: d.slug,
    className: "deploy-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "deploy-row__name"
  }, /*#__PURE__*/React.createElement("div", {
    className: "deploy-row__title"
  }, d.name), /*#__PURE__*/React.createElement("div", {
    className: "deploy-row__slug mono"
  }, d.slug)), /*#__PURE__*/React.createElement("div", {
    className: "deploy-row__module"
  }, /*#__PURE__*/React.createElement(ModuleIcon, {
    glyph: d.moduleIcon,
    hue: d.moduleHue
  }), /*#__PURE__*/React.createElement("span", null, d.module)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusChip, {
    kind: stateChip(d.state),
    label: d.state
  })), /*#__PURE__*/React.createElement("div", {
    className: "deploy-row__runs"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mono"
  }, d.runs.toLocaleString()), /*#__PURE__*/React.createElement("div", {
    className: "bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bar__fill",
    style: {
      width: `${Math.min(100, d.runs / 15)}%`
    }
  }))), /*#__PURE__*/React.createElement("div", {
    className: "deploy-row__time mono"
  }, d.ago), /*#__PURE__*/React.createElement("div", {
    className: "deploy-row__actions"
  }, /*#__PURE__*/React.createElement("button", {
    className: "icon-btn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "play_arrow")), /*#__PURE__*/React.createElement("button", {
    className: "icon-btn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "more_horiz")))))));
}

// ═════════════════════════════════════════════════════════════════════
//  4. DEPLOYMENT — DETAIL
// ═════════════════════════════════════════════════════════════════════
function ScreenDeploymentDetail() {
  const auroraRecipe = /*#__PURE__*/React.createElement("div", {
    className: "ext-frame"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ext-frame__chrome"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "extension"), /*#__PURE__*/React.createElement("span", null, "extension"), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "nexus.vision-lab"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot pulse"
  }), "sandbox")), /*#__PURE__*/React.createElement("div", {
    className: "chat-pane"
  }, /*#__PURE__*/React.createElement("div", {
    className: "chat-pane__rail"
  }, /*#__PURE__*/React.createElement("div", {
    className: "thread-row is-active"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "chat"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "thread-row__t"
  }, "Aurora \xB7 run #86"), /*#__PURE__*/React.createElement("div", {
    className: "thread-row__sub mono"
  }, "2m ago \xB7 12 turns"))), /*#__PURE__*/React.createElement("div", {
    className: "thread-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "chat"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "thread-row__t"
  }, "Drone footage A/B"), /*#__PURE__*/React.createElement("div", {
    className: "thread-row__sub mono"
  }, "11m ago \xB7 4 turns"))), /*#__PURE__*/React.createElement("div", {
    className: "thread-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "chat"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "thread-row__t"
  }, "Studio \xB7 poster set"), /*#__PURE__*/React.createElement("div", {
    className: "thread-row__sub mono"
  }, "yesterday \xB7 31 turns"))), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      justifyContent: "flex-start",
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "add"), "New thread")), /*#__PURE__*/React.createElement("div", {
    className: "chat-pane__main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bubble bubble--you"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bubble__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bubble__avatar"
  }, "JK"), /*#__PURE__*/React.createElement("span", {
    className: "bubble__name"
  }, "You"), /*#__PURE__*/React.createElement("span", {
    className: "bubble__time mono"
  }, "14:02")), /*#__PURE__*/React.createElement("div", {
    className: "bubble__body"
  }, "Caption these 4 frames. Keep it under 12 words and reference the lighting."), /*#__PURE__*/React.createElement("div", {
    className: "bubble__attach"
  }, [1, 2, 3, 4].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "thumb thumb--placeholder"
  }, "Frame ", i)))), /*#__PURE__*/React.createElement("div", {
    className: "bubble bubble--ai"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bubble__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bubble__avatar bubble__avatar--ai"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 14
    }
  }, "auto_awesome")), /*#__PURE__*/React.createElement("span", {
    className: "bubble__name"
  }, "vision-lab"), /*#__PURE__*/React.createElement("span", {
    className: "chip ai",
    style: {
      marginLeft: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "generating"), /*#__PURE__*/React.createElement("span", {
    className: "bubble__time mono"
  }, "14:02")), /*#__PURE__*/React.createElement("ol", {
    className: "caption-list mono"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "cl__num"
  }, "01"), " Auroral sweep over basalt cliffs, low-key indigo cast."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "cl__num"
  }, "02"), " Single hiker silhouette beneath shifting violet curtain."), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "cl__num"
  }, "03"), " Long-exposure ribbon, mid-frame, against deep graphite sky."), /*#__PURE__*/React.createElement("li", {
    className: "cl__streaming"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cl__num"
  }, "04"), " Lake mirror catches faint magenta band along", /*#__PURE__*/React.createElement("span", {
    className: "cl__cursor"
  }, "\u258D"))), /*#__PURE__*/React.createElement("div", {
    className: "bubble__foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      height: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "content_copy"), "Copy"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      height: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "replay"), "Regenerate"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "tokens 412 \xB7 1.8s"))), /*#__PURE__*/React.createElement("div", {
    className: "composer"
  }, /*#__PURE__*/React.createElement("input", {
    className: "input-recess",
    placeholder: "Caption next batch \u2014 drag images here, or paste a URL\u2026",
    style: {
      height: 44
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    style: {
      height: 44
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "attach_file")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    style: {
      height: 44
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "send"), "Send"))), /*#__PURE__*/React.createElement("aside", {
    className: "run-strip"
  }, /*#__PURE__*/React.createElement("div", {
    className: "run-strip__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-mini"
  }, "RUN \xB7 086"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot pulse"
  }), "running")), /*#__PURE__*/React.createElement("div", {
    className: "run-bar"
  }, [{
    n: "ingest",
    d: 18,
    ok: true
  }, {
    n: "frames",
    d: 36,
    ok: true
  }, {
    n: "encode",
    d: 22,
    ok: true
  }, {
    n: "retrieve",
    d: 14,
    ok: true
  }, {
    n: "caption",
    d: 28,
    ok: false,
    active: true
  }, {
    n: "score",
    d: 12,
    ok: false
  }, {
    n: "persist",
    d: 6,
    ok: false
  }].map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    className: `run-bar__cell ${s.ok ? "ok" : ""} ${s.active ? "active" : ""}`,
    style: {
      flex: s.d
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, s.n)))), /*#__PURE__*/React.createElement("div", {
    className: "run-strip__foot mono"
  }, /*#__PURE__*/React.createElement("span", null, "elapsed ", /*#__PURE__*/React.createElement("span", {
    className: "accent-text"
  }, "1.8s")), /*#__PURE__*/React.createElement("span", null, "\xB7 est ", /*#__PURE__*/React.createElement("span", null, "2.4s")), /*#__PURE__*/React.createElement("span", null, "\xB7 tokens ", /*#__PURE__*/React.createElement("span", null, "412"))))));
  return /*#__PURE__*/React.createElement(DeploymentShellRef, {
    moduleName: "Caption Studio",
    name: "Aurora bench",
    recipeId: "captioning-rag",
    status: "live",
    recipe: auroraRecipe
  });
}

// Helper component — looks up DeploymentShell on window at render time
function DeploymentShellRef(props) {
  const Shell = window.DeploymentShell;
  if (!Shell) return null;
  return /*#__PURE__*/React.createElement(Shell, props);
}

// ═════════════════════════════════════════════════════════════════════
//  4b. DEPLOYMENT — EmotionTTS (Dialogue Batch recipe)
// ═════════════════════════════════════════════════════════════════════
function ScreenDeploymentEmotionTTS() {
  const Recipe = window.ScreenEmotionTTS;
  return /*#__PURE__*/React.createElement(DeploymentShellRef, {
    moduleName: "EmotionTTS",
    name: "Dialogue Batch",
    recipeId: "dialogue-batch",
    status: "live",
    recipe: Recipe ? /*#__PURE__*/React.createElement(Recipe, {
      bare: true
    }) : null
  });
}

// ═════════════════════════════════════════════════════════════════════
//  4c. DEPLOYMENT — Local LLM (Local Chat recipe)
// ═════════════════════════════════════════════════════════════════════
function ScreenDeploymentLocalChat() {
  return /*#__PURE__*/React.createElement(DeploymentShellRef, {
    moduleName: "Local LLM",
    name: "Local Chat",
    recipeId: "local-chat",
    status: "live",
    recipe: /*#__PURE__*/React.createElement(ScreenExtensionLayout, {
      bare: true,
      variant: "chat"
    })
  });
}

// ═════════════════════════════════════════════════════════════════════
//  4d. DEPLOYMENT — Local LLM (Local RAG Chat recipe)
// ═════════════════════════════════════════════════════════════════════
function ScreenDeploymentLocalRAG() {
  return /*#__PURE__*/React.createElement(DeploymentShellRef, {
    moduleName: "Local LLM",
    name: "Local RAG Chat",
    recipeId: "local-rag-chat",
    status: "warm",
    recipe: /*#__PURE__*/React.createElement(ScreenExtensionLayout, {
      bare: true,
      variant: "rag"
    })
  });
}

// ═════════════════════════════════════════════════════════════════════
//  5. EXTENSION CUSTOM LAYOUT (built-in extension UI)
// ═════════════════════════════════════════════════════════════════════
function ScreenExtensionLayout({
  bare = false,
  variant = "chat"
} = {}) {
  const isRag = variant === "rag";
  return /*#__PURE__*/React.createElement("div", {
    className: "screen ext-layout"
  }, !bare && /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: /*#__PURE__*/React.createElement("span", null, "EXTENSION \xB7 ", /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, "nexus.local-llm")),
    accent: "secondary",
    title: isRag ? "Local LLM · RAG Chat" : "Local LLM · Chat",
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
      className: "chip live"
    }, /*#__PURE__*/React.createElement("span", {
      className: "chip-dot pulse"
    }), "active"), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "Provided by extension \xB7 ", /*#__PURE__*/React.createElement("span", {
      className: "mono accent-text"
    }, "v0.7.2")), /*#__PURE__*/React.createElement("span", {
      className: "meta-sep"
    }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, "3"), " threads \xB7 ", /*#__PURE__*/React.createElement("span", {
      className: "mono"
    }, "llama-3.3-70b-q4"))),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "settings"), "Settings"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "memory"), "Switch model"), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-primary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "add"), "New thread"))
  }), bare && isRag && /*#__PURE__*/React.createElement("div", {
    className: "dep-recipe-banner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "menu_book"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "llama-3.3-70b-q4"), " \xB7 cuda:0 \xB7 ctx 8K"), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "Index ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "corpus/eng-docs")), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "14,283"), " chunks indexed"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "retriever ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "bge-m3"), " \xB7 k=", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "8"))), bare && !isRag && /*#__PURE__*/React.createElement("div", {
    className: "dep-recipe-banner"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "chat"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "llama-3.3-70b-q4"), " \xB7 cuda:0 \xB7 ctx 8K"), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "3"), " threads"), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "vRAM ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "14.8 GB"), " \xB7 idle")), /*#__PURE__*/React.createElement("div", {
    className: "ext-grid"
  }, /*#__PURE__*/React.createElement("aside", {
    className: "ext-threads"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-mini",
    style: {
      padding: "0 16px"
    }
  }, "RECENT"), [{
    t: "Refactor — search hooks",
    s: "claude-haiku-4-5",
    a: "2m ago",
    active: true
  }, {
    t: "RAG pipeline review",
    s: "llama-3.3-70b-q4",
    a: "44m ago"
  }, {
    t: "Title generator",
    s: "claude-haiku-4-5",
    a: "yesterday"
  }, {
    t: "Long-form draft",
    s: "llama-3.3-70b-q4",
    a: "2d ago"
  }, {
    t: "SQL · denormalize plan",
    s: "claude-haiku-4-5",
    a: "1w ago"
  }].map((th, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: `thread-row ${th.active ? "is-active" : ""}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "chat"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "thread-row__t"
  }, th.t), /*#__PURE__*/React.createElement("div", {
    className: "thread-row__sub mono"
  }, th.s, " \xB7 ", th.a))))), /*#__PURE__*/React.createElement("div", {
    className: "ext-chat"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bubble bubble--you"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bubble__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bubble__avatar"
  }, "JK"), /*#__PURE__*/React.createElement("span", {
    className: "bubble__name"
  }, "You"), /*#__PURE__*/React.createElement("span", {
    className: "bubble__time mono"
  }, "14:08")), /*#__PURE__*/React.createElement("div", {
    className: "bubble__body"
  }, "The ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "use_search"), " hook re-fetches when controls is unchanged \u2014 what's the cleanest way to memoize the dependency?")), /*#__PURE__*/React.createElement("div", {
    className: "bubble bubble--ai"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bubble__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bubble__avatar bubble__avatar--ai"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 14
    }
  }, "auto_awesome")), /*#__PURE__*/React.createElement("span", {
    className: "bubble__name"
  }, "claude-haiku-4-5"), /*#__PURE__*/React.createElement("span", {
    className: "bubble__time mono"
  }, "14:08")), /*#__PURE__*/React.createElement("div", {
    className: "bubble__body"
  }, "Two options. The lazy fix is to wrap ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "controls"), " in ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "use_memo"), " with the four primitive fields you actually read. The principled fix is to lift the ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "SWR"), " key out of the component:"), /*#__PURE__*/React.createElement("pre", {
    className: "codeblock mono"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cb-line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cb-num"
  }, "1"), /*#__PURE__*/React.createElement("span", {
    className: "cb-kw"
  }, "const"), " ", /*#__PURE__*/React.createElement("span", {
    className: "cb-fn"
  }, "key"), " = ", /*#__PURE__*/React.createElement("span", {
    className: "cb-fn"
  }, "useMemo"), "(() ", /*#__PURE__*/React.createElement("span", {
    className: "cb-kw"
  }, "=>"), " ["), /*#__PURE__*/React.createElement("span", {
    className: "cb-line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cb-num"
  }, "2"), "  ", /*#__PURE__*/React.createElement("span", {
    className: "cb-str"
  }, "\"search\""), ", q.", /*#__PURE__*/React.createElement("span", {
    className: "cb-prop"
  }, "query"), ", q.", /*#__PURE__*/React.createElement("span", {
    className: "cb-prop"
  }, "filters"), ", q.", /*#__PURE__*/React.createElement("span", {
    className: "cb-prop"
  }, "page")), /*#__PURE__*/React.createElement("span", {
    className: "cb-line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cb-num"
  }, "3"), "], [q.", /*#__PURE__*/React.createElement("span", {
    className: "cb-prop"
  }, "query"), ", q.", /*#__PURE__*/React.createElement("span", {
    className: "cb-prop"
  }, "filters"), ", q.", /*#__PURE__*/React.createElement("span", {
    className: "cb-prop"
  }, "page"), "]);"), /*#__PURE__*/React.createElement("span", {
    className: "cb-line"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cb-num"
  }, "4"), /*#__PURE__*/React.createElement("span", {
    className: "cb-kw"
  }, "const"), " ", "{ data }", " = ", /*#__PURE__*/React.createElement("span", {
    className: "cb-fn"
  }, "useSWR"), "(key, ", /*#__PURE__*/React.createElement("span", {
    className: "cb-fn"
  }, "fetcher"), ");")), /*#__PURE__*/React.createElement("div", {
    className: "bubble__foot"
  }, /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      height: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "content_copy"), "Copy"), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      height: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "thumb_up")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      height: 28
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "thumb_down")), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, "218 tok \xB7 0.9s \xB7 cached"))), /*#__PURE__*/React.createElement("div", {
    className: "bubble bubble--you"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bubble__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bubble__avatar"
  }, "JK"), /*#__PURE__*/React.createElement("span", {
    className: "bubble__name"
  }, "You"), /*#__PURE__*/React.createElement("span", {
    className: "bubble__time mono"
  }, "14:09")), /*#__PURE__*/React.createElement("div", {
    className: "bubble__body"
  }, "Show me how the test would change.")), /*#__PURE__*/React.createElement("div", {
    className: "bubble bubble--ai is-streaming"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bubble__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bubble__avatar bubble__avatar--ai"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 14
    }
  }, "auto_awesome")), /*#__PURE__*/React.createElement("span", {
    className: "bubble__name"
  }, "claude-haiku-4-5"), /*#__PURE__*/React.createElement("span", {
    className: "chip ai"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "generating")), /*#__PURE__*/React.createElement("div", {
    className: "bubble__body"
  }, "You'd swap the manual ", /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "act()"), " dance for an assertion on the", /*#__PURE__*/React.createElement("span", {
    className: "cl__cursor"
  }, "\u258D"))), /*#__PURE__*/React.createElement("div", {
    className: "composer"
  }, /*#__PURE__*/React.createElement("input", {
    className: "input-recess",
    placeholder: "Reply to claude-haiku-4-5\u2026",
    style: {
      height: 48
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    style: {
      height: 48
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "attach_file")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-secondary",
    style: {
      height: 48
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "mic")), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-primary",
    style: {
      height: 48
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "send"), "Send"))), /*#__PURE__*/React.createElement("aside", {
    className: "ext-inspector"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-mini"
  }, "MODEL"), /*#__PURE__*/React.createElement("div", {
    className: "model-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "model-card__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined accent-text",
    style: {
      fontSize: 22
    }
  }, "psychology"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "model-card__name mono"
  }, "claude-haiku-4-5"), /*#__PURE__*/React.createElement("div", {
    className: "model-card__sub"
  }, "Anthropic \xB7 cloud \xB7 sandboxed"))), /*#__PURE__*/React.createElement("div", {
    className: "model-card__bars"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bar-row"
  }, /*#__PURE__*/React.createElement("span", null, "Context used"), /*#__PURE__*/React.createElement("div", {
    className: "bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bar__fill",
    style: {
      width: "23%"
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "23%")), /*#__PURE__*/React.createElement("div", {
    className: "bar-row"
  }, /*#__PURE__*/React.createElement("span", null, "Output budget"), /*#__PURE__*/React.createElement("div", {
    className: "bar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bar__fill bar__fill--alt",
    style: {
      width: "41%"
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "41%")))), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-mini"
  }, "PARAMETERS"), /*#__PURE__*/React.createElement("div", {
    className: "param-stack"
  }, /*#__PURE__*/React.createElement("div", {
    className: "param-stack__row"
  }, /*#__PURE__*/React.createElement("span", null, "Temperature"), /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text"
  }, "0.42")), /*#__PURE__*/React.createElement("div", {
    className: "param-stack__row"
  }, /*#__PURE__*/React.createElement("span", null, "Top-p"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "0.95")), /*#__PURE__*/React.createElement("div", {
    className: "param-stack__row"
  }, /*#__PURE__*/React.createElement("span", null, "Max tokens"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "1024")), /*#__PURE__*/React.createElement("div", {
    className: "param-stack__row"
  }, /*#__PURE__*/React.createElement("span", null, "System prompt"), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, "override"))), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow-mini"
  }, "TOOLS \xB7 4 ENABLED"), /*#__PURE__*/React.createElement("div", {
    className: "tool-grid"
  }, [["search", "search", true], ["read_file", "draft", true], ["write_file", "edit_note", true], ["run_script", "terminal", true], ["browse", "public", false], ["image_gen", "image", false]].map(([n, g, on]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    className: `tool-pill ${on ? "is-on" : ""}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, g), /*#__PURE__*/React.createElement("span", {
    className: "mono"
  }, n), on && /*#__PURE__*/React.createElement("span", {
    className: "tool-pill__dot"
  })))))));
}

// ═════════════════════════════════════════════════════════════════════
//  6. RECIPES
// ═════════════════════════════════════════════════════════════════════
function ScreenRecipes() {
  const groups = [{
    ext: {
      name: "vision-lab",
      id: "nexus.vision-lab",
      recipes: 6,
      hue: "secondary",
      icon: "visibility"
    },
    items: [{
      t: "Caption · RAG",
      c: "Vision",
      v: "3.1.2",
      g: "image",
      sum: "Ground a VLM in a vector store of prior captions."
    }, {
      t: "OCR · Triage",
      c: "Vision",
      v: "1.4.0",
      g: "scanner",
      sum: "Extract text → classify → route to one of four queues."
    }, {
      t: "Diff · Two frames",
      c: "Vision",
      v: "0.9.1",
      g: "compare",
      sum: "Pixel + perceptual diff with a written explanation."
    }]
  }, {
    ext: {
      name: "local-llm",
      id: "nexus.local-llm",
      recipes: 4,
      hue: "primary",
      icon: "chat"
    },
    items: [{
      t: "Code Reviewer",
      c: "LLM",
      v: "2.0.0",
      g: "rate_review",
      sum: "Reviews a diff against a curated taste profile."
    }, {
      t: "Title Generator",
      c: "LLM",
      v: "0.6.4",
      g: "title",
      sum: "Six titles in three voices, ranked by predicted CTR."
    }, {
      t: "Long-form Drafter",
      c: "LLM",
      v: "1.2.0",
      g: "article",
      sum: "Outline → section drafts → polish — humanly reviewable each stage."
    }]
  }, {
    ext: {
      name: "voice-stack",
      id: "nexus.voice-stack",
      recipes: 2,
      hue: "tertiary",
      icon: "graphic_eq"
    },
    items: [{
      t: "Transcribe + Diarize",
      c: "Audio",
      v: "0.4.0",
      g: "voice_chat",
      sum: "Whisper-large with speaker turns and chapter splits."
    }]
  }];
  const [activeFilter, setActiveFilter] = rUseState("all");
  return /*#__PURE__*/React.createElement("div", {
    className: "screen recipes"
  }, /*#__PURE__*/React.createElement(PageHero, {
    eyebrow: "WORKSPACE",
    accent: "primary",
    title: /*#__PURE__*/React.createElement(React.Fragment, null, "Recipes ", /*#__PURE__*/React.createElement("span", {
      className: "hero__count mono"
    }, "9")),
    meta: /*#__PURE__*/React.createElement(React.Fragment, null, "One-shot pipelines shipped by extensions. Click to inspect the projection \u2014 fork to a deployment from the blueprint."),
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("input", {
      className: "input-recess",
      placeholder: "Search recipes by name, category, or extension\u2026",
      style: {
        width: 320,
        height: 36
      }
    }), /*#__PURE__*/React.createElement("button", {
      className: "btn btn-secondary"
    }, /*#__PURE__*/React.createElement("span", {
      className: "material-symbols-outlined"
    }, "filter_list"), "Filters"))
  }), /*#__PURE__*/React.createElement("div", {
    className: "filter-bar"
  }, ["all", "LLM", "Vision", "Audio", "RAG"].map(f => /*#__PURE__*/React.createElement("button", {
    key: f,
    className: `pill ${activeFilter === f ? "is-active" : ""}`,
    onClick: () => setActiveFilter(f)
  }, f === "all" ? "All categories" : f)), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "eyebrow-mini"
  }, "SORT"), /*#__PURE__*/React.createElement("button", {
    className: "pill"
  }, /*#__PURE__*/React.createElement("span", null, "Most used"), /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: 16
    }
  }, "expand_more"))), groups.map((g, gi) => /*#__PURE__*/React.createElement("section", {
    key: gi,
    className: "recipe-group"
  }, /*#__PURE__*/React.createElement("header", {
    className: "recipe-group__head"
  }, /*#__PURE__*/React.createElement(ModuleIcon, {
    glyph: g.ext.icon,
    hue: g.ext.hue
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "recipe-group__title"
  }, g.ext.name), /*#__PURE__*/React.createElement("div", {
    className: "recipe-group__sub mono"
  }, g.ext.id, " \xB7 ", g.ext.recipes, " recipes")), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    className: "btn btn-ghost",
    style: {
      height: 32
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "folder_open"), "Folder")), /*#__PURE__*/React.createElement("div", {
    className: "recipe-grid"
  }, g.items.map((r, ri) => /*#__PURE__*/React.createElement("button", {
    key: ri,
    className: "recipe-card surface-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "recipe-card__top"
  }, /*#__PURE__*/React.createElement(ModuleIcon, {
    glyph: r.g,
    hue: g.ext.hue
  }), /*#__PURE__*/React.createElement("span", {
    className: "cat-badge"
  }, r.c)), /*#__PURE__*/React.createElement("div", {
    className: "recipe-card__title"
  }, r.t), /*#__PURE__*/React.createElement("div", {
    className: "recipe-card__sum"
  }, r.sum), /*#__PURE__*/React.createElement("div", {
    className: "recipe-card__foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "muted-mono"
  }, r.c, " \xB7 v", r.v), /*#__PURE__*/React.createElement("span", {
    className: "recipe-card__open"
  }, "Open ", /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "arrow_forward")))))))));
}
window.ScreenBlueprint = ScreenBlueprint;
window.ScreenDraft = ScreenDraft;
window.ScreenDeployments = ScreenDeployments;
window.ScreenDeploymentDetail = ScreenDeploymentDetail;
window.ScreenDeploymentEmotionTTS = ScreenDeploymentEmotionTTS;
window.ScreenDeploymentLocalChat = ScreenDeploymentLocalChat;
window.ScreenDeploymentLocalRAG = ScreenDeploymentLocalRAG;
window.ScreenExtensionLayout = ScreenExtensionLayout;
window.ScreenRecipes = ScreenRecipes;
})(); } catch (e) { __ds_ns.__errors.push({ path: "screens/screens.jsx", error: String((e && e.message) || e) }); }

// screens/shell.jsx
try { (() => {
/* eslint-disable no-undef */
/* App Shell — sidebar, top-bar, content slot.
   Implements the "Kinetic Observatory" sidebar:
   - sidebar floats on a tonally-shifted surface (no border)
   - it does NOT reach the top of the viewport (asymmetry)
   - top-bar sits over the content surface, not over the sidebar
   - sidebar is expandable: click the chevron at the top to collapse to a rail */

const {
  useState
} = React;

/* Flat primary nav. System items (Settings/Help) are pinned to the foot. */
const NAV_PRIMARY = [{
  id: "home",
  icon: "home",
  label: "Home"
}, {
  id: "modules",
  icon: "apps",
  label: "Modules"
}, {
  id: "deployments",
  icon: "rocket_launch",
  label: "Deployments"
}, {
  id: "backends",
  icon: "memory",
  label: "Backends"
}, {
  id: "models",
  icon: "track_changes",
  label: "Models"
}, {
  id: "runs",
  icon: "play_arrow",
  label: "Runs"
}, {
  id: "artifacts",
  icon: "inventory_2",
  label: "Artifacts"
}, {
  id: "extensions",
  icon: "extension",
  label: "Extensions"
}];
const NAV_SYSTEM = [{
  id: "settings",
  icon: "settings",
  label: "Settings"
}, {
  id: "help",
  icon: "help_outline",
  label: "Help"
}];
function NavItem({
  item,
  isActive,
  isRail,
  onNav
}) {
  return /*#__PURE__*/React.createElement("button", {
    className: `shell-sidebar__item ${isActive ? "is-active" : ""}`,
    onClick: () => onNav(item.id),
    title: isRail ? item.label : undefined
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, item.icon), !isRail && /*#__PURE__*/React.createElement("span", {
    className: "shell-sidebar__item-label"
  }, item.label));
}
function Sidebar({
  activeId = "modules",
  variant = "expanded",
  onNav = () => {},
  onToggle = () => {}
}) {
  const isRail = variant === "rail";
  return /*#__PURE__*/React.createElement("aside", {
    className: `shell-sidebar shell-sidebar--${variant}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__brand-mark",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "20",
    height: "20"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "brand-grad",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "var(--primary)"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "var(--secondary)"
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M4 20 L4 4 L8 4 L20 16 L20 4 L20 4",
    fill: "none",
    stroke: "url(#brand-grad)",
    strokeWidth: "2.4",
    strokeLinecap: "square",
    strokeLinejoin: "miter"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "2.4",
    fill: "var(--tertiary)"
  }))), !isRail && /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__brand-name"
  }, "NexuDNN"), /*#__PURE__*/React.createElement("button", {
    className: "shell-sidebar__toggle",
    onClick: onToggle,
    title: isRail ? "Expand sidebar" : "Collapse sidebar",
    "aria-label": isRail ? "Expand sidebar" : "Collapse sidebar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, isRail ? "menu" : "menu_open"))), /*#__PURE__*/React.createElement("nav", {
    className: "shell-sidebar__nav"
  }, NAV_PRIMARY.map(item => /*#__PURE__*/React.createElement(NavItem, {
    key: item.id,
    item: item,
    isActive: activeId === item.id,
    isRail: isRail,
    onNav: onNav
  }))), /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__system"
  }, NAV_SYSTEM.map(item => /*#__PURE__*/React.createElement(NavItem, {
    key: item.id,
    item: item,
    isActive: activeId === item.id,
    isRail: isRail,
    onNav: onNav
  }))));
}
function TopBar({
  breadcrumbs = [],
  children,
  runtime = "GPU · A100"
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "shell-topbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell-topbar__crumbs"
  }, breadcrumbs.map((c, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: `shell-topbar__crumb ${i === breadcrumbs.length - 1 ? "is-leaf" : ""}`
  }, c), i < breadcrumbs.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "shell-topbar__sep"
  }, "/")))), /*#__PURE__*/React.createElement("div", {
    className: "shell-topbar__spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "shell-topbar__runtime chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot pulse"
  }), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 11
    }
  }, runtime)), /*#__PURE__*/React.createElement("button", {
    className: "shell-topbar__icon",
    title: "Command palette"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "search"), /*#__PURE__*/React.createElement("span", {
    className: "shell-topbar__kbd mono"
  }, "\u2318K")), /*#__PURE__*/React.createElement("button", {
    className: "shell-topbar__icon",
    title: "Notifications"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "notifications"), /*#__PURE__*/React.createElement("span", {
    className: "shell-topbar__dot"
  })), /*#__PURE__*/React.createElement("button", {
    className: "shell-topbar__avatar",
    title: "Jamie Karis \xB7 Operator"
  }, "JK"), children);
}
function Shell({
  activeId,
  sidebarVariant: initialVariant = "expanded",
  breadcrumbs,
  children,
  runtime,
  topbarExtra
}) {
  const [variant, setVariant] = useState(initialVariant);
  const isFloat = variant === "float";
  const toggle = () => {
    setVariant(v => v === "rail" ? "expanded" : "rail");
  };
  return /*#__PURE__*/React.createElement("div", {
    className: `shell shell--${variant}`
  }, /*#__PURE__*/React.createElement(Sidebar, {
    activeId: activeId,
    variant: variant,
    onToggle: toggle
  }), /*#__PURE__*/React.createElement("div", {
    className: "shell-stage"
  }, /*#__PURE__*/React.createElement(TopBar, {
    breadcrumbs: breadcrumbs,
    runtime: runtime
  }, topbarExtra), /*#__PURE__*/React.createElement("main", {
    className: "shell-content"
  }, children)));
}
window.Shell = Shell;
window.Sidebar = Sidebar;
window.TopBar = TopBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "screens/shell.jsx", error: String((e && e.message) || e) }); }

// tweaks-panel.jsx
try { (() => {
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;width:100%;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;

  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}
function TweakColor({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
    type: "color",
    className: "twk-swatch",
    value: value,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/nexudnn/extensions.jsx
try { (() => {
/* ═══ UI kit — Extensions gallery + Dependencies tab (spec 035) ═══
   The reworked surfaces: one status chip per card, capabilities as a
   quiet mono line, one orange signal per card; deps tab with grouped
   model weights and one status signal per row. */

/* ─── Fixtures ────────────────────────────────────────────────────── */
const X_TOOLCHAIN = [{
  id: "python",
  glyph: "λ",
  type: "Runtime",
  sub: "language runtime"
}, {
  id: "ffmpeg",
  glyph: "▣",
  type: "Binary",
  sub: "ffmpeg >=4.0 (system path)"
}, {
  id: "pkgs",
  glyph: "{}",
  type: "Packages",
  sub: "third-party packages",
  req: ["python"]
}];
const X_MODELS = [{
  id: "model_wan_base",
  files: "0/2",
  size: "8.4 GB"
}, {
  id: "model_svi_lora",
  files: "0/2",
  size: "1.2 GB"
}, {
  id: "model_wan_encoder",
  files: "0/2",
  size: "2.3 GB"
}, {
  id: "model_tokenizer",
  files: "0/4",
  size: "12 MB"
}, {
  id: "model_vae",
  files: "0/1",
  size: "320 MB"
}, {
  id: "model_text_encoder",
  files: "0/2",
  size: "4.7 GB"
}, {
  id: "model_clip_vision",
  files: "0/1",
  size: "1.9 GB"
}, {
  id: "model_umt5_xxl",
  files: "0/2",
  size: "9.1 GB"
}, {
  id: "model_upscaler",
  files: "0/1",
  size: "680 MB"
}];
const X_EXTS = [{
  initials: "LL",
  name: "Local LLM Chat & RAG",
  core: true,
  version: "0.2.0",
  pub: "nexus",
  missing: 3,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "NETWORK.LOOPBACK", "NETWORK.REMOTE"]
}, {
  initials: "E",
  name: "EmotionTTS",
  core: true,
  version: "0.2.0",
  pub: "nexus",
  ready: true,
  on: true,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"],
  metrics: {
    mem: "1.9 GB",
    lat: "412 ms"
  }
}, {
  initials: "LV",
  name: "LTX 2.3 Video Generator",
  core: true,
  version: "0.1.0",
  pub: "nexus",
  missing: 1,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"]
}, {
  initials: "LV",
  name: "LongCat Video Generator",
  core: true,
  version: "0.1.0",
  pub: "nexus",
  missing: 3,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"]
}, {
  initials: "SP",
  name: "SVI 2.0 Pro Video Generator",
  core: true,
  version: "0.1.0",
  pub: "nexus",
  missing: 10,
  caps: ["FILESYSTEM.READ", "FILESYSTEM.WRITE", "PROCESS.SPAWN", "GPU.COMPUTE"]
}];

/* ─── Gallery ─────────────────────────────────────────────────────── */
function XgCard({
  ext,
  onSetup
}) {
  const [on, setOn] = React.useState(!!ext.on);
  return /*#__PURE__*/React.createElement("article", {
    className: "xg-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-tile",
    "aria-hidden": "true"
  }, ext.initials), /*#__PURE__*/React.createElement("div", {
    className: "xg-headtext"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-name-row"
  }, /*#__PURE__*/React.createElement("a", {
    className: "xg-name",
    title: "Open extension settings"
  }, ext.name), ext.core && /*#__PURE__*/React.createElement("span", {
    className: "xg-core"
  }, "Core")), /*#__PURE__*/React.createElement("span", {
    className: "xg-version"
  }, "v", ext.version, " \xB7 ", ext.pub, ext.ready && /*#__PURE__*/React.createElement("span", {
    className: "ready"
  }, " \xB7 \u2713 ready"))), /*#__PURE__*/React.createElement("span", {
    className: "chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot pulse"
  }), "Active")), /*#__PURE__*/React.createElement("div", {
    className: "xg-caps"
  }, ext.caps.map((c, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: c
  }, i > 0 && /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, " · "), /*#__PURE__*/React.createElement("span", null, c)))), ext.metrics && /*#__PURE__*/React.createElement("div", {
    className: "xg-metrics"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-metric"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__label"
  }, "Peak memory"), /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__value"
  }, ext.metrics.mem)), /*#__PURE__*/React.createElement("div", {
    className: "xg-metric"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__label"
  }, "Avg latency"), /*#__PURE__*/React.createElement("span", {
    className: "xg-metric__value"
  }, ext.metrics.lat))), /*#__PURE__*/React.createElement("div", {
    className: "xg-footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-footer__icons"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "icon-btn",
    title: "Settings"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "settings")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "icon-btn",
    title: "Open extension folder"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "folder_open"))), ext.missing ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "xg-setup",
    onClick: onSetup
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-setup__pulse",
    "aria-hidden": "true"
  }), "Set up", /*#__PURE__*/React.createElement("span", {
    className: "xg-setup__count"
  }, ext.missing, " missing")) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `xg-toggle${on ? " is-on" : ""}`,
    role: "switch",
    "aria-checked": on ? "true" : "false",
    onClick: () => setOn(!on)
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-toggle__knob"
  }))));
}
function ScreenExtensions({
  go
}) {
  const setupCount = X_EXTS.filter(e => e.missing).length;
  return /*#__PURE__*/React.createElement("div", {
    className: "screen xg-screen",
    style: {
      gap: "var(--d-7)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow mono"
  }, "Operator surface \xB7 Capability registry"), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, "Extensions", /*#__PURE__*/React.createElement("span", {
    className: "hero__count mono"
  }, "\xB7 5"))), /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, "Built-in and externally installed extensions. Toggle to enable, manage dependencies, or open the gallery to install more.")), /*#__PURE__*/React.createElement("div", {
    className: "xg-stats"
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__value"
  }, "5"), /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__label"
  }, "Total")), /*#__PURE__*/React.createElement("div", {
    className: "xg-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__value"
  }, "5"), /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__label"
  }, "Active")), /*#__PURE__*/React.createElement("div", {
    className: "xg-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: `xg-stat__value${setupCount > 0 ? " xg-stat__value--warn" : ""}`
  }, setupCount), /*#__PURE__*/React.createElement("span", {
    className: "xg-stat__label"
  }, "Setup required"))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "01"), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, "Built-in")), /*#__PURE__*/React.createElement("ul", {
    className: "xg-grid"
  }, X_EXTS.map(ext => /*#__PURE__*/React.createElement("li", {
    key: ext.name,
    style: {
      listStyle: "none"
    }
  }, /*#__PURE__*/React.createElement(XgCard, {
    ext: ext,
    onSetup: () => go("deps")
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "02"), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, "External")), /*#__PURE__*/React.createElement("ul", {
    className: "xg-grid"
  }, /*#__PURE__*/React.createElement("li", {
    style: {
      listStyle: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "xg-install",
    role: "button",
    tabIndex: "0",
    "aria-label": "Install new extension"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    "aria-hidden": "true"
  }, "add_box"), /*#__PURE__*/React.createElement("span", {
    className: "xg-install__title"
  }, "Install new extension"), /*#__PURE__*/React.createElement("span", {
    className: "xg-install__hint"
  }, "Open ZIP installer"))))));
}

/* ─── Dependencies tab ────────────────────────────────────────────── */
function XDepStatus({
  kind
}) {
  const META = {
    pending: {
      cls: "",
      label: "Pending"
    },
    running: {
      cls: " dep-status--running",
      label: "Installing"
    },
    ok: {
      cls: " dep-status--ok",
      label: "Installed"
    },
    failed: {
      cls: " dep-status--failed",
      label: "Failed"
    },
    paused: {
      cls: " dep-status--paused",
      label: "Paused"
    }
  };
  const m = META[kind] || META.pending;
  return /*#__PURE__*/React.createElement("span", {
    className: `dep-status${m.cls}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-status__dot"
  }), m.label);
}
function XDepTrail({
  kind,
  locked
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "dep-trail"
  }, /*#__PURE__*/React.createElement(XDepStatus, {
    kind: kind
  }), kind === "ok" && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dep-act",
    "data-disabled": locked || undefined
  }, "Reinstall"), (kind === "pending" || kind === "paused") && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dep-act",
    "data-disabled": locked || undefined,
    title: locked ? "Install upstream first" : "Install only this step"
  }, "Install only this"), kind === "failed" && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dep-retry"
  }, "Retry"));
}
function XRequires({
  req
}) {
  if (!req || req.length === 0) return null;
  return /*#__PURE__*/React.createElement("span", {
    className: "dep-req"
  }, "requires ", /*#__PURE__*/React.createElement("b", null, req.join(", ")));
}
function XToolRow({
  step,
  kind,
  locked,
  live,
  error,
  errorOpen
}) {
  const [open, setOpen] = React.useState(!!errorOpen);
  return /*#__PURE__*/React.createElement("article", {
    className: `dep-row${kind === "running" ? " dep-row--running" : ""}`
  }, /*#__PURE__*/React.createElement("span", {
    className: `dep-tile${kind === "pending" || kind === "paused" ? " dep-tile--dim" : ""}`,
    "aria-hidden": "true"
  }, step.glyph), /*#__PURE__*/React.createElement("div", {
    className: "dep-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dep-title-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-id"
  }, step.id), /*#__PURE__*/React.createElement("span", {
    className: "dep-type"
  }, step.type)), /*#__PURE__*/React.createElement("span", {
    className: "dep-sub"
  }, step.sub), step.req && /*#__PURE__*/React.createElement("div", {
    className: "dep-meta-row"
  }, /*#__PURE__*/React.createElement(XRequires, {
    req: step.req
  })), live && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "dep-progress",
    role: "progressbar",
    "aria-valuenow": live.pct,
    "aria-valuemin": "0",
    "aria-valuemax": "100"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-progress__fill",
    style: {
      width: `${live.pct}%`
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "dep-live"
  }, /*#__PURE__*/React.createElement("b", null, live.phase), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, live.detail))), error && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "dep-error-toggle",
    onClick: () => setOpen(!open)
  }, open ? "Hide" : "View", " error details"), open && /*#__PURE__*/React.createElement("div", {
    className: "dep-error",
    role: "alert"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-error__line"
  }, error.line), /*#__PURE__*/React.createElement("span", {
    className: "dep-error__hint"
  }, error.hint), /*#__PURE__*/React.createElement("pre", {
    className: "dep-error__log"
  }, error.log)))), /*#__PURE__*/React.createElement(XDepTrail, {
    kind: kind,
    locked: locked
  }));
}
function XModelRow({
  m,
  kind,
  locked,
  live
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: "dep-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-tile dep-tile--dim",
    style: {
      width: "26px",
      height: "26px",
      fontSize: "11px",
      borderRadius: "var(--r-sm)"
    },
    "aria-hidden": "true"
  }, "\u2726"), /*#__PURE__*/React.createElement("div", {
    className: "dep-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dep-title-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-id"
  }, m.id)), /*#__PURE__*/React.createElement("div", {
    className: "dep-meta-row"
  }, /*#__PURE__*/React.createElement("span", null, live ? live.files : m.files, " files"), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, m.size), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "\xB7"), /*#__PURE__*/React.createElement(XRequires, {
    req: ["python"]
  })), live && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: `dep-progress${kind === "paused" ? " dep-progress--paused" : ""}`
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-progress__fill",
    style: {
      width: `${live.pct}%`
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "dep-live"
  }, /*#__PURE__*/React.createElement("b", null, live.phase), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, live.detail)))), /*#__PURE__*/React.createElement(XDepTrail, {
    kind: kind,
    locked: locked
  }));
}
const X_DEP_STATES = {
  installing: {
    label: "Installing",
    done: 1,
    headline: "27.3 GB remaining · ↓ 8.4 MB/s",
    note: null,
    strip: ["run", "ok", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: "cancel",
    tool: {
      python: {
        kind: "running",
        live: {
          pct: 59,
          phase: "Installing",
          detail: "124 MB / 210 MB · 59% · 8.4 MB/s · ETA 12s"
        }
      },
      ffmpeg: {
        kind: "ok",
        locked: true
      },
      pkgs: {
        kind: "pending",
        locked: true
      }
    },
    modelDefault: "pending",
    modelLocked: true,
    modelFiles: "0/17",
    modelRemaining: "28.6 GB",
    validate: {
      kind: "pending",
      locked: true
    }
  },
  failed: {
    label: "Failed",
    done: 2,
    headline: "Some steps need attention",
    note: null,
    strip: ["ok", "ok", "fail", 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: "idle",
    primary: "Install all",
    tool: {
      python: {
        kind: "ok"
      },
      ffmpeg: {
        kind: "ok"
      },
      pkgs: {
        kind: "failed",
        errorOpen: true,
        error: {
          line: "pip: subprocess exited with code 1",
          hint: "A wheel failed to build. Retry usually resolves transient network errors; if it persists, check the log for the failing package.",
          log: "Collecting xformers==0.0.27\n  Downloading xformers-0.0.27.tar.gz (7.9 MB)\nERROR: Failed building wheel for xformers\nerror: command '/usr/bin/gcc' failed with exit code 1"
        }
      }
    },
    modelDefault: "pending",
    modelLocked: true,
    modelFiles: "0/17",
    modelRemaining: "28.6 GB",
    validate: {
      kind: "pending",
      locked: true
    }
  },
  paused: {
    label: "Paused",
    done: 3,
    headline: "25.4 GB remaining",
    note: "paused — resume to continue from 3.2 GB already downloaded",
    strip: ["ok", "ok", "ok", "part", 0, 0, 0, 0, 0, 0, 0, 0, 0],
    actions: "idle",
    primary: "Resume install",
    tool: {
      python: {
        kind: "ok"
      },
      ffmpeg: {
        kind: "ok"
      },
      pkgs: {
        kind: "ok"
      }
    },
    modelDefault: "pending",
    modelLocked: false,
    modelFiles: "1/17",
    modelRemaining: "25.4 GB",
    modelOverrides: {
      model_wan_base: {
        kind: "paused",
        live: {
          pct: 38,
          files: "1/2",
          phase: "Paused",
          detail: "3.2 GB / 8.4 GB · 38%"
        }
      }
    },
    validate: {
      kind: "pending",
      locked: true
    }
  },
  done: {
    label: "All set",
    done: 13,
    headline: "All dependencies satisfied",
    note: null,
    strip: ["ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok", "ok"],
    actions: "idle",
    primary: null,
    tool: {
      python: {
        kind: "ok"
      },
      ffmpeg: {
        kind: "ok"
      },
      pkgs: {
        kind: "ok"
      }
    },
    modelDefault: "ok",
    modelLocked: false,
    modelFiles: "17/17",
    modelRemaining: "0 B",
    validate: {
      kind: "ok"
    }
  }
};
function ScreenDeps({
  go
}) {
  const [stateId, setStateId] = React.useState("installing");
  const S = X_DEP_STATES[stateId];
  const okModels = X_MODELS.filter(m => (S.modelOverrides && S.modelOverrides[m.id] || {}).kind === "ok" || S.modelDefault === "ok").length;
  const modelSummary = okModels === X_MODELS.length ? "9 items · 17/17 files · 28.6 GB on disk" : `9 items · ${S.modelFiles} files · ${S.modelRemaining} to download`;
  return /*#__PURE__*/React.createElement("div", {
    className: "screen dep-screen",
    style: {
      gap: "var(--d-6)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "back-link mono",
    onClick: () => go("extensions"),
    style: {
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      fontSize: "11px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "arrow_back"), "Back to extensions"), /*#__PURE__*/React.createElement("div", {
    className: "hero",
    style: {
      gap: "var(--d-2)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow mono"
  }, "SVI 2.0 Pro Video Generator \xB7 Dependencies"), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title",
    style: {
      fontSize: "clamp(28px, 1.6rem + 1vw, 40px)"
    }
  }, "Dependencies"), /*#__PURE__*/React.createElement("div", {
    className: "seg seg--mini"
  }, Object.entries(X_DEP_STATES).map(([id, s]) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: id,
    className: `seg__btn${stateId === id ? " is-active" : ""}`,
    onClick: () => setStateId(id)
  }, s.label))))), /*#__PURE__*/React.createElement("header", {
    className: "dep-banner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "dep-banner__row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-banner__fraction"
  }, S.done, /*#__PURE__*/React.createElement("span", {
    className: "den"
  }, "/13")), /*#__PURE__*/React.createElement("div", {
    className: "dep-banner__text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dep-banner__eyebrow"
  }, "Dependency plan \xB7 13 steps"), /*#__PURE__*/React.createElement("span", {
    className: "dep-banner__headline"
  }, S.headline), S.note && /*#__PURE__*/React.createElement("span", {
    className: "dep-banner__note"
  }, S.note)), /*#__PURE__*/React.createElement("div", {
    className: "dep-banner__actions"
  }, S.actions === "cancel" ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary"
  }, "Cancel") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-ghost btn-uninstall"
  }, "Uninstall"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary"
  }, "Reinstall everything"), S.primary ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-primary"
  }, S.primary) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-primary",
    disabled: true
  }, "All set")))), /*#__PURE__*/React.createElement("div", {
    className: "dep-strip",
    "aria-hidden": "true"
  }, S.strip.map((k, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: `dep-strip__seg${k ? ` is-${k}` : ""}`
  })))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "01"), /*#__PURE__*/React.createElement("h3", {
    className: "section__title"
  }, "Toolchain"), /*#__PURE__*/React.createElement("span", {
    className: "section__right muted-mono"
  }, "3 steps")), /*#__PURE__*/React.createElement("div", {
    className: "dep-group"
  }, X_TOOLCHAIN.map(step => {
    const o = S.tool[step.id];
    return /*#__PURE__*/React.createElement(XToolRow, {
      key: `${stateId}-${step.id}`,
      step: step,
      kind: o.kind,
      locked: o.locked,
      live: o.live,
      error: o.error,
      errorOpen: o.errorOpen
    });
  }))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "02"), /*#__PURE__*/React.createElement("h3", {
    className: "section__title"
  }, "Model weights"), /*#__PURE__*/React.createElement("span", {
    className: "section__right muted-mono"
  }, modelSummary)), /*#__PURE__*/React.createElement("div", {
    className: "dep-group"
  }, X_MODELS.map(m => {
    const o = S.modelOverrides && S.modelOverrides[m.id] || {};
    return /*#__PURE__*/React.createElement(XModelRow, {
      key: m.id,
      m: m,
      kind: o.kind || S.modelDefault,
      locked: o.locked !== undefined ? o.locked : S.modelLocked,
      live: o.live
    });
  }))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "03"), /*#__PURE__*/React.createElement("h3", {
    className: "section__title"
  }, "Validation"), /*#__PURE__*/React.createElement("span", {
    className: "section__right muted-mono"
  }, "1 step")), /*#__PURE__*/React.createElement("div", {
    className: "dep-group"
  }, /*#__PURE__*/React.createElement(XToolRow, {
    step: {
      id: "validate",
      glyph: "✓",
      type: "Validation",
      sub: "worker handshake",
      req: ["pkgs"]
    },
    kind: S.validate.kind,
    locked: S.validate.locked
  }))));
}
Object.assign(window, {
  ScreenExtensions,
  ScreenDeps
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/nexudnn/extensions.jsx", error: String((e && e.message) || e) }); }

// ui_kits/nexudnn/screens-a.jsx
try { (() => {
/* ═══ UI kit screens A — Home · Modules · Deployments ═════════════ */

/* ─── Home ────────────────────────────────────────────────────────── */
const HOME_GROUPS = [{
  name: "Local LLM Chat & RAG",
  version: "v0.2.0",
  items: [{
    icon: "forum",
    badge: "LLM",
    title: "Local Chat",
    desc: "Chat with a local LLM model",
    foot: "LLM · v0.1.0"
  }, {
    icon: "forum",
    badge: "LLM",
    title: "Local RAG Chat",
    desc: "Chat with retrieval from local document corpora",
    foot: "LLM · v0.1.0"
  }]
}, {
  name: "EmotionTTS",
  version: "v0.2.0",
  items: [{
    icon: "graphic_eq",
    badge: "AUDIO",
    title: "Dialogue Batch",
    desc: "Batch-render expressive dialogue takes from a script",
    foot: "TTS · v0.2.0"
  }]
}];
function ScreenHome({
  go
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow mono"
  }, "Nexus DNN \xB7 Local-first AI runtime"), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, "Welcome back")), /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip idle"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "Local-only"), "Launch a recipe to start working, inspect a workflow graph, or manage the extensions that power your local AI stack.")), /*#__PURE__*/React.createElement("div", {
    className: "stat-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__k"
  }, "Recipes"), /*#__PURE__*/React.createElement("span", {
    className: "stat__v mono"
  }, "5"), /*#__PURE__*/React.createElement("span", {
    className: "stat__hint"
  }, "available to run")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__k"
  }, "Workflows"), /*#__PURE__*/React.createElement("span", {
    className: "stat__v mono"
  }, "4"), /*#__PURE__*/React.createElement("span", {
    className: "stat__hint"
  }, "compiled graphs")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__k"
  }, "Extensions"), /*#__PURE__*/React.createElement("span", {
    className: "stat__v mono"
  }, "5"), /*#__PURE__*/React.createElement("span", {
    className: "stat__hint"
  }, "5 active")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__k"
  }, "Runs"), /*#__PURE__*/React.createElement("span", {
    className: "stat__v mono"
  }, "\u2014"), /*#__PURE__*/React.createElement("span", {
    className: "stat__hint"
  }, "last 24h"))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "01"), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, "Featured recipes"), /*#__PURE__*/React.createElement("span", {
    className: "section__right"
  }, /*#__PURE__*/React.createElement("a", {
    className: "accent-text",
    style: {
      fontSize: "13px",
      cursor: "pointer"
    }
  }, "View all \u2192"))), /*#__PURE__*/React.createElement("div", {
    className: "home-controls"
  }, /*#__PURE__*/React.createElement("div", {
    className: "search-field"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "search"), /*#__PURE__*/React.createElement("input", {
    className: "input-recess",
    placeholder: "Search recipes by name, category, or extension\u2026"
  })), /*#__PURE__*/React.createElement("select", {
    className: "input-recess"
  }, /*#__PURE__*/React.createElement("option", null, "All extensions"), /*#__PURE__*/React.createElement("option", null, "Local LLM Chat & RAG"), /*#__PURE__*/React.createElement("option", null, "EmotionTTS"))), HOME_GROUPS.map(g => /*#__PURE__*/React.createElement("div", {
    className: "section",
    key: g.name,
    style: {
      gap: "var(--d-3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "recipe-group-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "recipe-group-head__title"
  }, g.name), /*#__PURE__*/React.createElement("span", {
    className: "recipe-group-head__meta"
  }, g.version, " \xB7 ", g.items.length, " item", g.items.length > 1 ? "s" : ""), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary btn--sm"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "folder_open"), "Folder")), /*#__PURE__*/React.createElement("div", {
    className: "recipe-open-grid"
  }, g.items.map(r => /*#__PURE__*/React.createElement("article", {
    className: "recipe-open-card",
    key: r.title,
    onClick: () => go("deployments")
  }, /*#__PURE__*/React.createElement("div", {
    className: "recipe-open-card__top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-icon module-icon--secondary"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, r.icon)), /*#__PURE__*/React.createElement("span", {
    className: "cap-chip"
  }, r.badge)), /*#__PURE__*/React.createElement("span", {
    className: "recipe-open-card__title"
  }, r.title), /*#__PURE__*/React.createElement("span", {
    className: "recipe-open-card__desc"
  }, r.desc), /*#__PURE__*/React.createElement("div", {
    className: "recipe-open-card__foot"
  }, /*#__PURE__*/React.createElement("span", null, r.foot), /*#__PURE__*/React.createElement("span", {
    className: "recipe-open-card__open"
  }, "Open", /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "arrow_forward"))))))))));
}

/* ─── Modules ─────────────────────────────────────────────────────── */
const MODULES = [{
  monogram: "E",
  name: "EmotionTTS",
  version: "0.2.0",
  id: "nexus.audio.emotiontts",
  deployments: 0
}, {
  monogram: "LV",
  name: "LTX 2.3 Video Generator",
  version: "0.1.0",
  id: "nexus.video.ltx23",
  deployments: 0
}, {
  monogram: "LL",
  name: "Local LLM Chat & RAG",
  version: "0.2.0",
  id: "nexus.local-llm",
  deployments: 0,
  blueprints: 2
}, {
  monogram: "SP",
  name: "SVI 2.0 Pro Video Generator",
  version: "0.1.0",
  id: "nexus.video.svi2-pro",
  deployments: 0
}];
function ScreenModules({
  go
}) {
  const [tab, setTab] = React.useState("all");
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow mono"
  }, "Authoring surface \xB7 Module catalog"), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, "Modules"), /*#__PURE__*/React.createElement("div", {
    className: "hero__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "add"), "Install Extension"))), /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, "One card per extension or user-authored flow. Open detail, inspect blueprints, or deploy a live instance.")), /*#__PURE__*/React.createElement("div", {
    className: "deploy-filters"
  }, /*#__PURE__*/React.createElement("div", {
    className: "search-field",
    style: {
      width: "280px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "search"), /*#__PURE__*/React.createElement("input", {
    className: "input-recess",
    placeholder: "Search modules, tags, extensions\u2026"
  })), /*#__PURE__*/React.createElement("div", {
    className: "seg"
  }, [["all", "All"], ["ext", "Extensions"], ["user", "User"]].map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: id,
    className: `seg__btn${tab === id ? " is-active" : ""}`,
    onClick: () => setTab(id)
  }, label)))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "01"), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, "Extension modules (4)")), /*#__PURE__*/React.createElement("div", {
    className: "card-grid card-grid--4"
  }, MODULES.map(m => /*#__PURE__*/React.createElement("article", {
    className: "module-card",
    key: m.id
  }, /*#__PURE__*/React.createElement("div", {
    className: "module-card__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-icon module-icon--mono"
  }, m.monogram), /*#__PURE__*/React.createElement("div", {
    className: "module-card__text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-card__name"
  }, m.name), /*#__PURE__*/React.createElement("span", {
    className: "module-card__id"
  }, m.version, " \xB7 ", m.id))), /*#__PURE__*/React.createElement("div", {
    className: "module-card__meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "rocket_launch"), /*#__PURE__*/React.createElement("span", null, m.deployments), m.blueprints && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "menu_book"), /*#__PURE__*/React.createElement("span", null, m.blueprints, " blueprints"))), /*#__PURE__*/React.createElement("div", {
    className: "module-card__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary btn--md",
    onClick: () => go("blueprint")
  }, "View Blueprint"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-primary btn--md",
    onClick: () => go("deployments")
  }, "Deploy Instance")))))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "02"), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, "User modules (0)")), /*#__PURE__*/React.createElement("div", {
    className: "card-grid card-grid--4"
  }, /*#__PURE__*/React.createElement("article", {
    className: "module-card module-card--blank"
  }, /*#__PURE__*/React.createElement("div", {
    className: "module-card__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-icon module-icon--mono"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined",
    style: {
      fontSize: "18px"
    }
  }, "add_box")), /*#__PURE__*/React.createElement("div", {
    className: "module-card__text"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-card__name"
  }, "Blank Module"), /*#__PURE__*/React.createElement("span", {
    className: "module-card__id"
  }, "Start from an empty workflow"))), /*#__PURE__*/React.createElement("div", {
    className: "module-card__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-primary btn--md",
    style: {
      flex: 1
    }
  }, "Start Building"))))));
}

/* ─── Deployments ─────────────────────────────────────────────────── */
const DEPLOYMENTS = [{
  title: "LTX 2.3 — Image to Long Video",
  slug: "ltx-2-3---image-to-long-video-427b3d5433e74de08acc02efa368d209",
  updated: "5/15/2026, 5:53:41 PM",
  module: "LTX 2.3 Video Generator",
  mono: "LV"
}, {
  title: "Local Chat",
  slug: "local-chat-683179968513448c92ffb10096974235",
  updated: "5/6/2026, 10:39:24 PM",
  module: "Local LLM Chat & RAG",
  mono: "LL"
}, {
  title: "EmotionTTS — Dialogue Batch",
  slug: "emotiontts---dialogue-batch-00f29378442842bab242eb66d07aed2a",
  updated: "4/27/2026, 6:10:16 PM",
  module: "EmotionTTS",
  mono: "E"
}, {
  title: "Local Chat",
  slug: "local-chat-0a215f328c8749a982fb7f082f826573",
  updated: "4/16/2026, 11:17:11 PM",
  module: "Local LLM Chat & RAG",
  mono: "LL"
}, {
  title: "Local Chat",
  slug: "local-chat-f808b39b69184bc8904a5f1f1e888b8e",
  updated: "4/16/2026, 11:13:15 PM",
  module: "Local LLM Chat & RAG",
  mono: "LL"
}];
function ScreenDeployments() {
  const [userOnly, setUserOnly] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow mono"
  }, "Operator surface \xB7 Saved working states"), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, "Deployments")), /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, "Saved working states of modules \u2014 name, restore, and re-run them without touching the source.")), /*#__PURE__*/React.createElement("div", {
    className: "stat-row stat-row--3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__k"
  }, "Total"), /*#__PURE__*/React.createElement("span", {
    className: "stat__v mono"
  }, "5")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__k"
  }, "User modules"), /*#__PURE__*/React.createElement("span", {
    className: "stat__v mono"
  }, "0")), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "stat__k"
  }, "Runs total"), /*#__PURE__*/React.createElement("span", {
    className: "stat__v mono"
  }, "\u2014"))), /*#__PURE__*/React.createElement("div", {
    className: "deploy-filters"
  }, /*#__PURE__*/React.createElement("label", {
    className: "switch"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: userOnly,
    onChange: e => setUserOnly(e.target.checked)
  }), /*#__PURE__*/React.createElement("span", {
    className: "switch__track"
  }), /*#__PURE__*/React.createElement("span", {
    className: "switch__label"
  }, "User modules only")), /*#__PURE__*/React.createElement("select", {
    className: "input-recess",
    style: {
      width: "220px"
    }
  }, /*#__PURE__*/React.createElement("option", null, "All modules"), /*#__PURE__*/React.createElement("option", null, "Local LLM Chat & RAG"), /*#__PURE__*/React.createElement("option", null, "EmotionTTS"), /*#__PURE__*/React.createElement("option", null, "LTX 2.3 Video Generator"))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "01"), /*#__PURE__*/React.createElement("h2", {
    className: "section__title"
  }, "All deployments")), userOnly ? /*#__PURE__*/React.createElement("div", {
    className: "surface-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "empty-state"
  }, /*#__PURE__*/React.createElement("span", {
    className: "empty-state__zero"
  }, "0"), /*#__PURE__*/React.createElement("span", {
    className: "empty-state__copy"
  }, "No deployments from user modules yet. Build a module, then deploy it."), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-primary btn--md"
  }, "Start Building"))) : /*#__PURE__*/React.createElement("div", {
    className: "deploy-grid"
  }, DEPLOYMENTS.map(d => /*#__PURE__*/React.createElement("article", {
    className: "deploy-card",
    key: d.slug
  }, /*#__PURE__*/React.createElement("div", {
    className: "deploy-card__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "deploy-card__title"
  }, d.title), /*#__PURE__*/React.createElement("span", {
    className: "chip idle"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "saved")), /*#__PURE__*/React.createElement("span", {
    className: "deploy-card__slug"
  }, d.slug), /*#__PURE__*/React.createElement("div", {
    className: "deploy-card__meta"
  }, /*#__PURE__*/React.createElement("span", null, "FROM ", /*#__PURE__*/React.createElement("b", null, "modules")), /*#__PURE__*/React.createElement("span", null, "RUNS ", /*#__PURE__*/React.createElement("b", null, "0")), /*#__PURE__*/React.createElement("span", null, "UPDATED ", /*#__PURE__*/React.createElement("b", null, d.updated))), /*#__PURE__*/React.createElement("div", {
    className: "deploy-card__from"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-chip"
  }, /*#__PURE__*/React.createElement("span", {
    className: "module-icon module-icon--mono"
  }, d.mono), d.module)))))));
}
Object.assign(window, {
  ScreenHome,
  ScreenModules,
  ScreenDeployments
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/nexudnn/screens-a.jsx", error: String((e && e.message) || e) }); }

// ui_kits/nexudnn/screens-b.jsx
try { (() => {
/* ═══ UI kit screens B — Backends · Model Foundry · Blueprint ═════ */

/* ─── Backends ────────────────────────────────────────────────────── */
function ScreenBackends() {
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow mono"
  }, "Operator surface \xB7 Inference runtimes"), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, "Backends")), /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, "Install, validate, and configure local inference runtimes.")), /*#__PURE__*/React.createElement("div", {
    className: "muted-mono",
    style: {
      fontSize: "12px"
    }
  }, "Installed runtimes: 1\xA0\xA0Validated: 1\xA0\xA0Issues: 0"), /*#__PURE__*/React.createElement("div", {
    className: "card-grid",
    style: {
      gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))"
    }
  }, /*#__PURE__*/React.createElement("article", {
    className: "runtime-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "runtime-card__name"
  }, "TensorRT-LLM"), /*#__PURE__*/React.createElement("span", {
    className: "cap-chip cap-chip--ghost"
  }, "Unavailable in this build")), /*#__PURE__*/React.createElement("p", {
    className: "runtime-card__desc",
    style: {
      margin: 0
    }
  }, "NVIDIA TensorRT-LLM \u2014 native Windows support planned for later slice."), /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary btn--md"
  }, "View Details")), /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__note"
  }, "Native Windows support planned for a later slice.")), /*#__PURE__*/React.createElement("article", {
    className: "runtime-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "runtime-card__name"
  }, "llama.cpp"), /*#__PURE__*/React.createElement("span", {
    className: "ready-tag"
  }, "Ready")), /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__build"
  }, /*#__PURE__*/React.createElement("span", null, "b8827"), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "windows-x64"), /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, "cuda13")), /*#__PURE__*/React.createElement("p", {
    className: "runtime-card__desc",
    style: {
      margin: 0
    }
  }, "GGUF-first local runtime using the upstream llama-server executable."), /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-primary btn--md"
  }, "Settings"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary btn--md"
  }, "Validate")), /*#__PURE__*/React.createElement("div", {
    className: "runtime-card__note"
  }, "Use this runtime from Deployments to load GGUF models."))));
}

/* ─── Model Foundry ───────────────────────────────────────────────── */
const F_MODELS = [{
  owner: "sentence-transformers",
  name: "all-MiniLM-L6-v2",
  size: "230.8M",
  tags: ["PYTORCH_BIN", "EMBEDDING"],
  files: [["model.safetensors", "safetensors · —"], ["openvino_model.bin", "pytorch_bin · —"], ["openvino_model_qint8_quantized.bin", "pytorch_bin · —"], ["pytorch_model.bin", "pytorch_bin · —"]],
  fileCount: 6,
  warns: 2
}, {
  owner: "cross-encoder",
  name: "ms-marco-MiniLM-L6-v2",
  size: "70.2M",
  tags: ["PYTORCH_BIN", "OTHER"],
  files: [["model.safetensors", "safetensors · —"], ["openvino_model.bin", "pytorch_bin · —"], ["openvino_model_qint8_quantized.bin", "pytorch_bin · —"], ["pytorch_model.bin", "pytorch_bin · —"]],
  fileCount: 6,
  warns: 2
}, {
  owner: "google-bert",
  name: "bert-base-uncased",
  size: "58.4M",
  tags: ["PYTORCH_BIN", "OTHER"],
  files: [["weight.bin", "pytorch_bin · —"], ["model.safetensors", "safetensors · —"], ["pytorch_model.bin", "pytorch_bin · —"], ["tokenizer.json", "unknown · —"]],
  fileCount: 5,
  warns: 2
}];
const F_FILTERS = {
  format: ["GGUF", "SAFETENSORS", "PYTORCH BIN", "PTH"],
  backend: ["LLAMA.CPP"],
  modality: ["LLM", "IMAGE", "VIDEO", "AUDIO", "UPSCALER", "EMBEDDING"],
  compat: ["READY", "DOWNLOAD ONLY", "NEEDS SETUP"]
};
function FPillRow({
  label,
  options,
  active,
  onPick,
  trailing
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "f-filter-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-filter-row__label"
  }, label), options.map(o => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: o,
    className: `pill${active === o ? " is-active" : ""}`,
    style: {
      height: "28px",
      fontSize: "11px",
      fontFamily: "var(--font-mono)"
    },
    onClick: () => onPick && onPick(o)
  }, o)), trailing);
}
function ScreenFoundry() {
  const [compat, setCompat] = React.useState(null);
  const [unsupported, setUnsupported] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow mono"
  }, "Operator surface \xB7 Model registry"), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title"
  }, "Model Foundry"), /*#__PURE__*/React.createElement("div", {
    className: "hero__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "sync"), "Revalidate"))), /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, "Discover and quantize state-of-the-art architectures", /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), "Showing ", /*#__PURE__*/React.createElement("span", {
    className: "mono accent-text",
    style: {
      fontSize: "12px"
    }
  }, "29 models"))), /*#__PURE__*/React.createElement("div", {
    className: "f-controls"
  }, /*#__PURE__*/React.createElement("div", {
    className: "search-field"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "search"), /*#__PURE__*/React.createElement("input", {
    className: "input-recess mono",
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "12.5px"
    },
    placeholder: "search neural registry\u2026"
  })), /*#__PURE__*/React.createElement("input", {
    className: "input-recess mono",
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "12.5px"
    },
    placeholder: "repo filter (owner/name)\u2026"
  })), /*#__PURE__*/React.createElement("div", {
    className: "f-filter-rows"
  }, /*#__PURE__*/React.createElement(FPillRow, {
    label: "Format",
    options: F_FILTERS.format
  }), /*#__PURE__*/React.createElement(FPillRow, {
    label: "Backend",
    options: F_FILTERS.backend
  }), /*#__PURE__*/React.createElement(FPillRow, {
    label: "Modality",
    options: F_FILTERS.modality
  }), /*#__PURE__*/React.createElement(FPillRow, {
    label: "Compat",
    options: F_FILTERS.compat,
    active: compat,
    onPick: o => setCompat(compat === o ? null : o),
    trailing: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("label", {
      className: "switch",
      style: {
        marginLeft: "var(--d-3)"
      }
    }, /*#__PURE__*/React.createElement("input", {
      type: "checkbox",
      checked: unsupported,
      onChange: e => setUnsupported(e.target.checked)
    }), /*#__PURE__*/React.createElement("span", {
      className: "switch__track"
    }), /*#__PURE__*/React.createElement("span", {
      className: "switch__label"
    }, "Show unsupported")), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "pill",
      style: {
        height: "28px",
        fontSize: "11px",
        fontFamily: "var(--font-mono)"
      }
    }, "DOWNLOADED"))
  })), /*#__PURE__*/React.createElement("div", {
    className: "f-toolbar"
  }, /*#__PURE__*/React.createElement("select", {
    className: "input-recess",
    style: {
      width: "200px"
    }
  }, /*#__PURE__*/React.createElement("option", null, "Sort \u2014 Most relevant"), /*#__PURE__*/React.createElement("option", null, "Sort \u2014 Smallest"), /*#__PURE__*/React.createElement("option", null, "Sort \u2014 Newest")), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "seg seg--mini"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "seg__btn is-active"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "grid_view")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "seg__btn"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "view_list")))), /*#__PURE__*/React.createElement("div", {
    className: "f-grid"
  }, F_MODELS.map(m => /*#__PURE__*/React.createElement("article", {
    className: "f-card",
    key: m.name
  }, /*#__PURE__*/React.createElement("div", {
    className: "f-card__eyebrow"
  }, /*#__PURE__*/React.createElement("span", null, m.owner), /*#__PURE__*/React.createElement("span", {
    className: "f-card__size"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "download"), m.size)), /*#__PURE__*/React.createElement("span", {
    className: "f-card__name"
  }, m.name), /*#__PURE__*/React.createElement("div", {
    className: "f-card__tags"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip warn",
    style: {
      height: "22px",
      fontSize: "10px",
      fontFamily: "var(--font-mono)",
      letterSpacing: "0.08em",
      textTransform: "uppercase"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "Download only"), m.tags.map((t, i) => /*#__PURE__*/React.createElement("span", {
    key: t,
    className: `cap-chip${i === 0 ? " cap-chip--accent" : ""}`
  }, t))), /*#__PURE__*/React.createElement("span", {
    className: "f-files-label"
  }, "Files \xB7 ", m.fileCount), /*#__PURE__*/React.createElement("div", {
    className: "f-files"
  }, m.files.map(([n, meta]) => /*#__PURE__*/React.createElement("div", {
    className: "f-file",
    key: n
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-file__name"
  }, n), /*#__PURE__*/React.createElement("span", {
    className: "f-file__meta"
  }, meta), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "icon-btn",
    title: "Download file"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "download_for_offline"))))), /*#__PURE__*/React.createElement("div", {
    className: "f-warns"
  }, /*#__PURE__*/React.createElement("span", {
    className: "f-warn"
  }, "Tokenizer \xB7 required"), /*#__PURE__*/React.createElement("span", {
    className: "f-warn"
  }, "Tokenizer \xB7 required")), /*#__PURE__*/React.createElement("div", {
    className: "f-card__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn--md btn-download"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "download"), "Download"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary btn--md"
  }, "Details"))))));
}

/* ─── Blueprint (read-only x-ray) ─────────────────────────────────── */
function ScreenBlueprint({
  go
}) {
  const [view, setView] = React.useState("recipe");
  return /*#__PURE__*/React.createElement("div", {
    className: "screen"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "back-link mono",
    onClick: () => go("modules"),
    style: {
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      fontSize: "11px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "arrow_back"), "Back to module"), /*#__PURE__*/React.createElement("div", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow mono"
  }, "Module blueprint \xB7 Read-only x-ray"), /*#__PURE__*/React.createElement("div", {
    className: "hero__row"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "hero__title",
    style: {
      fontSize: "clamp(30px, 1.8rem + 1.2vw, 48px)"
    }
  }, "SVI 2.0 Pro Video Generator \u2014 ", /*#__PURE__*/React.createElement("span", {
    className: "hero__accent"
  }, "SVI 2.0 Pro \u2014 Long Image-to-Video"))), /*#__PURE__*/React.createElement("div", {
    className: "hero__row",
    style: {
      justifyContent: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero__actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-secondary"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "play_arrow"), "Dry Run"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "btn btn-primary"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "rocket_launch"), "Clone to Deployment"))), /*#__PURE__*/React.createElement("div", {
    className: "hero__meta"
  }, "Recipe projection", /*#__PURE__*/React.createElement("span", {
    className: "meta-sep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: "12px"
    }
  }, "0 steps"))), /*#__PURE__*/React.createElement("div", {
    className: "seg",
    style: {
      alignSelf: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `seg__btn${view === "recipe" ? " is-active" : ""}`,
    onClick: () => setView("recipe")
  }, "Recipe"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `seg__btn${view === "graph" ? " is-active" : ""}`,
    onClick: () => setView("graph")
  }, "Workflow graph")), view === "recipe" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "01 / Overview")), /*#__PURE__*/React.createElement("p", {
    className: "overview"
  }, "Drop a reference image, pick a preset, write one motion prompt, render an identity-locked long take."), /*#__PURE__*/React.createElement("div", {
    className: "kv-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "kv"
  }, /*#__PURE__*/React.createElement("span", {
    className: "kv__k"
  }, "Input"), /*#__PURE__*/React.createElement("span", {
    className: "kv__v mono",
    style: {
      fontSize: "13px"
    }
  }, "reference_image, prompt")), /*#__PURE__*/React.createElement("div", {
    className: "kv"
  }, /*#__PURE__*/React.createElement("span", {
    className: "kv__k"
  }, "Output"), /*#__PURE__*/React.createElement("span", {
    className: "kv__v mono",
    style: {
      fontSize: "13px"
    }
  }, "artifact[video.mp4]")), /*#__PURE__*/React.createElement("div", {
    className: "kv"
  }, /*#__PURE__*/React.createElement("span", {
    className: "kv__k"
  }, "Runtime"), /*#__PURE__*/React.createElement("span", {
    className: "kv__v mono",
    style: {
      fontSize: "13px"
    }
  }, "GPU \xB7 local")), /*#__PURE__*/React.createElement("div", {
    className: "kv"
  }, /*#__PURE__*/React.createElement("span", {
    className: "kv__k"
  }, "Extension"), /*#__PURE__*/React.createElement("span", {
    className: "kv__v mono",
    style: {
      fontSize: "13px"
    }
  }, "nexus.video.svi2-pro")))), /*#__PURE__*/React.createElement("div", {
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "section__head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "section__num mono"
  }, "02 / Steps (0)")), /*#__PURE__*/React.createElement("p", {
    className: "overview",
    style: {
      fontStyle: "italic",
      color: "var(--on-surface-variant)",
      fontSize: "14px"
    }
  }, "This module has no workflow bound yet \u2014 recipes describe the intent but the graph projection is pending."))) : /*#__PURE__*/React.createElement("div", {
    className: "surface-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "empty-state"
  }, /*#__PURE__*/React.createElement("span", {
    className: "empty-state__zero"
  }, "\u2014"), /*#__PURE__*/React.createElement("span", {
    className: "empty-state__copy"
  }, "No compiled graph for this recipe yet. Bind a workflow in Draft to project it here."))), /*#__PURE__*/React.createElement("div", {
    className: "bp-instances"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bp-instances__label"
  }, "Instances of this module (0)"), /*#__PURE__*/React.createElement("span", {
    className: "bp-instances__copy"
  }, "No instances yet. Click ", /*#__PURE__*/React.createElement("b", null, "Clone to Deployment"), " above to spin the first one up from this blueprint.")));
}
Object.assign(window, {
  ScreenBackends,
  ScreenFoundry,
  ScreenBlueprint
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/nexudnn/screens-b.jsx", error: String((e && e.message) || e) }); }

// ui_kits/nexudnn/shell.jsx
try { (() => {
/* UI kit shell — window-global Sidebar/TopBar for the click-through.
   Mirrors components/navigation/*. */

const KIT_NAV = [{
  id: "home",
  icon: "home",
  label: "Home"
}, {
  id: "modules",
  icon: "apps",
  label: "Modules"
}, {
  id: "deployments",
  icon: "rocket_launch",
  label: "Deployments"
}, {
  id: "backends",
  icon: "memory",
  label: "Backends"
}, {
  id: "models",
  icon: "track_changes",
  label: "Models"
}, {
  id: "extensions",
  icon: "extension",
  label: "Extensions"
}];
const KIT_NAV_SYSTEM = [{
  id: "settings",
  icon: "settings",
  label: "Settings"
}, {
  id: "help",
  icon: "help_outline",
  label: "Help"
}];
function KitSidebar({
  activeId,
  onNav
}) {
  const Item = ({
    item
  }) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: `shell-sidebar__item ${activeId === item.id ? "is-active" : ""}`,
    onClick: () => onNav(item.id)
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, item.icon), /*#__PURE__*/React.createElement("span", {
    className: "shell-sidebar__item-label"
  }, item.label));
  return /*#__PURE__*/React.createElement("aside", {
    className: "shell-sidebar shell-sidebar--expanded"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__brand-mark",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "20",
    height: "20"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "kit-brand-grad",
    x1: "0",
    y1: "0",
    x2: "1",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0",
    stopColor: "var(--primary)"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "1",
    stopColor: "var(--secondary)"
  }))), /*#__PURE__*/React.createElement("path", {
    d: "M4 20 L4 4 L8 4 L20 16 L20 4",
    fill: "none",
    stroke: "url(#kit-brand-grad)",
    strokeWidth: "2.4",
    strokeLinecap: "square",
    strokeLinejoin: "miter"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "20",
    r: "2.4",
    fill: "var(--tertiary)"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__brand-name"
  }, "NexuDNN"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-sidebar__toggle",
    title: "Collapse sidebar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "menu_open"))), /*#__PURE__*/React.createElement("nav", {
    className: "shell-sidebar__nav"
  }, KIT_NAV.map(item => /*#__PURE__*/React.createElement(Item, {
    key: item.id,
    item: item
  }))), /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "shell-sidebar__system"
  }, KIT_NAV_SYSTEM.map(item => /*#__PURE__*/React.createElement(Item, {
    key: item.id,
    item: item
  }))));
}
function KitTopBar({
  crumbs = []
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "shell-topbar"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell-topbar__crumbs"
  }, crumbs.map((c, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    className: `shell-topbar__crumb ${i === crumbs.length - 1 ? "is-leaf" : ""}`
  }, c), i < crumbs.length - 1 && /*#__PURE__*/React.createElement("span", {
    className: "shell-topbar__sep"
  }, "\u203A")))), /*#__PURE__*/React.createElement("div", {
    className: "shell-topbar__spacer"
  }), /*#__PURE__*/React.createElement("span", {
    className: "chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "Host online"), /*#__PURE__*/React.createElement("span", {
    className: "chip live"
  }, /*#__PURE__*/React.createElement("span", {
    className: "chip-dot"
  }), "5 leased"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-topbar__icon",
    title: "Command palette"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "search"), /*#__PURE__*/React.createElement("span", {
    className: "shell-topbar__kbd mono"
  }, "\u2318K")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-topbar__icon",
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "tune")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-topbar__icon",
    title: "Notifications"
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-outlined"
  }, "notifications"), /*#__PURE__*/React.createElement("span", {
    className: "shell-topbar__dot"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "shell-topbar__avatar",
    title: "Operator"
  }, "\xB7"));
}
Object.assign(window, {
  KitSidebar,
  KitTopBar
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/nexudnn/shell.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.SegmentedControl = __ds_scope.SegmentedControl;

__ds_ns.ToggleSwitch = __ds_scope.ToggleSwitch;

__ds_ns.DeploymentCard = __ds_scope.DeploymentCard;

__ds_ns.ExtensionCard = __ds_scope.ExtensionCard;

__ds_ns.ModuleCard = __ds_scope.ModuleCard;

__ds_ns.PageHero = __ds_scope.PageHero;

__ds_ns.RuntimeCard = __ds_scope.RuntimeCard;

__ds_ns.Section = __ds_scope.Section;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.CapabilityChip = __ds_scope.CapabilityChip;

__ds_ns.CatBadge = __ds_scope.CatBadge;

__ds_ns.DepStatus = __ds_scope.DepStatus;

__ds_ns.FilterPill = __ds_scope.FilterPill;

__ds_ns.KeyValueRow = __ds_scope.KeyValueRow;

__ds_ns.ModuleIcon = __ds_scope.ModuleIcon;

__ds_ns.PlanStrip = __ds_scope.PlanStrip;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.StatTile = __ds_scope.StatTile;

__ds_ns.StatusChip = __ds_scope.StatusChip;

__ds_ns.Banner = __ds_scope.Banner;

__ds_ns.EmptyState = __ds_scope.EmptyState;

__ds_ns.Menu = __ds_scope.Menu;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.SearchField = __ds_scope.SearchField;

__ds_ns.SelectField = __ds_scope.SelectField;

__ds_ns.SliderField = __ds_scope.SliderField;

__ds_ns.TextInput = __ds_scope.TextInput;

__ds_ns.Shell = __ds_scope.Shell;

__ds_ns.Sidebar = __ds_scope.Sidebar;

__ds_ns.TopBar = __ds_scope.TopBar;

})();
