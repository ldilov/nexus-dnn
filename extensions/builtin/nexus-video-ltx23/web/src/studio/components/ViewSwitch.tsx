import type { ReactElement } from "react";
import * as s from "../studio.css";
import * as h from "./header.css";
import { Icon } from "./primitives";

export type AppView = "studio" | "legacy";

const VIEW_KEY = "nexus.ltx23.view";

export function loadView(): AppView {
  try {
    return globalThis.localStorage?.getItem(VIEW_KEY) === "legacy" ? "legacy" : "studio";
  } catch {
    return "studio";
  }
}

export function saveView(view: AppView): void {
  try {
    globalThis.localStorage?.setItem(VIEW_KEY, view);
  } catch {
    /* storage unavailable: the choice lasts for this session only */
  }
}

interface ViewSwitchProps {
  view: AppView;
  onChange: (next: AppView) => void;
}

export function ViewSwitch({ view, onChange }: ViewSwitchProps): ReactElement {
  const legacy = view === "legacy";
  const toggle = (
    <button
      type="button"
      className={s.button.quiet}
      aria-pressed={legacy}
      onClick={() => onChange(legacy ? "studio" : "legacy")}
    >
      <Icon name={legacy ? "movie" : "history"} />
      {legacy ? "Back to LTX-2.5 studio" : "Legacy LTX-2.3"}
    </button>
  );
  if (!legacy) return toggle;
  return (
    <nav className={h.viewSwitch} aria-label="Generator view">
      <span className={s.eyebrow}>legacy ltx-2.3 form</span>
      {toggle}
    </nav>
  );
}
