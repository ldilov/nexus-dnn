import { Icon } from "./controls";
import * as s from "./editor.css";
import { SHORTCUTS } from "./shortcuts";

export function ShortcutHelp() {
  return (
    <details className={s.shortcutHelp}>
      <summary className={s.shortcutSummary}>
        <Icon name="keyboard" />
        Shortcuts
      </summary>
      <div className={s.shortcutContent}>
        <p className={s.small}>
          Focus the timeline, ruler, preview, or a timeline clip to use these commands. Space keeps
          native activation on clip buttons and other buttons.
        </p>
        <dl className={s.shortcutList}>
          {SHORTCUTS.map(({ command, label, keys }) => (
            <div className={s.shortcutRow} key={command}>
              <dt>{label}</dt>
              <dd className={s.shortcutKeys}>
                <kbd>{keys}</kbd>
              </dd>
            </div>
          ))}
        </dl>
        <p className={s.small}>
          Fields and native controls keep their usual keys. Ctrl/Cmd+S saves the committed document;
          field edits apply normally.
        </p>
      </div>
    </details>
  );
}
