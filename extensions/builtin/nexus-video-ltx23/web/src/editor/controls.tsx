import {
  Children,
  type ReactElement,
  type ReactNode,
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useState,
} from "react";
import * as s from "./editor.css";
import { SHORTCUTS, type EditorCommand } from "./shortcuts";

export function Icon({ name }: { name: string }) {
  return (
    <span className={s.icon} aria-hidden="true">
      {name}
    </span>
  );
}
export function Action({
  children,
  icon,
  onClick,
  disabled = false,
  primary = false,
  title,
  shortcut,
}: {
  children?: ReactNode;
  icon?: string;
  onClick: () => void;
  disabled?: boolean;
  primary?: boolean;
  title?: string;
  shortcut?: EditorCommand;
}) {
  const binding = SHORTCUTS.find((entry) => entry.command === shortcut);
  const tooltip = binding ? `${title ?? binding.label} (${binding.keys})` : title;
  return (
    <button
      type="button"
      className={primary ? s.primary : s.button}
      onClick={onClick}
      disabled={disabled}
      title={tooltip}
      aria-label={title}
      aria-keyshortcuts={binding?.ariaKeys}
    >
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}
export function Field({ label, children }: { label: string; children: ReactNode }) {
  const id = useId();
  const control = Children.only(children);
  return (
    <div className={s.field}>
      <label htmlFor={id}>{label}</label>
      {isValidElement(control)
        ? cloneElement(control as ReactElement<{ id: string }>, { id })
        : children}
    </div>
  );
}
export function Numeric({
  label,
  value,
  onCommit,
  min,
  max,
  step = 1,
}: {
  label: string;
  value: number | string;
  onCommit: (value: string) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => {
    setDraft(String(value));
  }, [value]);
  function commit() {
    if (draft !== String(value)) onCommit(draft);
  }
  return (
    <Field label={label}>
      <input
        className={`${s.input} ${s.mono}`}
        value={draft}
        type={typeof value === "number" ? "number" : "text"}
        min={min}
        max={max}
        step={step}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.currentTarget.blur();
          }
          if (event.key === "Escape") {
            setDraft(String(value));
          }
        }}
      />
    </Field>
  );
}
export function downloadText(text: string, name: string, mime: string) {
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
