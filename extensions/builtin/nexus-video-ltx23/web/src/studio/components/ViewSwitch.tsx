import type { KeyboardEvent, ReactElement } from "react";
import { Icon } from "./primitives";
import * as css from "./workspace_tabs.css";
import type { AppView } from "./workspace_view";
export { loadView, saveView, type AppView } from "./workspace_view";

const VIEWS = [
  { id: "studio", label: "Generate", icon: "movie" },
  { id: "editor", label: "Edit", icon: "video_settings" },
  { id: "legacy", label: "Legacy", icon: "history" },
] as const;

interface ViewSwitchProps {
  view: AppView;
  onChange: (next: AppView) => void;
  idPrefix: string;
}

export function ViewSwitch({ view, onChange, idPrefix }: ViewSwitchProps): ReactElement {
  const move = (event: KeyboardEvent<HTMLButtonElement>, index: number): void => {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    const next = event.key === "Home" ? 0 : event.key === "End" ? VIEWS.length - 1
      : delta ? (index + delta + VIEWS.length) % VIEWS.length : null;
    if (next === null) return;
    event.preventDefault();
    const option = VIEWS[next];
    if (!option) return;
    onChange(option.id);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  };
  return (
    <div role="tablist" aria-label="LTX workspace" className={css.tabs}>
      {VIEWS.map((option, index) => (
        <button key={option.id} type="button" role="tab" id={`${idPrefix}-tab-${option.id}`}
          aria-controls={`${idPrefix}-panel-${option.id}`} aria-selected={view === option.id}
          tabIndex={view === option.id ? 0 : -1} className={css.tab}
          onClick={() => onChange(option.id)} onKeyDown={(event) => move(event, index)}>
          <Icon name={option.icon} />{option.label}
        </button>
      ))}
    </div>
  );
}
