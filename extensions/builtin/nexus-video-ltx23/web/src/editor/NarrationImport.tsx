import { useCallback, useEffect, useState } from "react";
import { Action, Field } from "./controls";
import * as s from "./editor.css";
import { NARRATION_HANDOFF_KEY, type NarrationHandoff, clearHandoff, readHandoff } from "./handoff";

/** Follows the shared handoff record while the editor is open. */
export function useNarrationHandoff(active: boolean) {
  const [handoff, setHandoff] = useState<NarrationHandoff | null>(readHandoff);
  useEffect(() => {
    if (!active) return;
    const refresh = () => {
      setHandoff((previous) => {
        const next = readHandoff();
        if (previous?.raw === next?.raw) return previous;
        return next;
      });
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === null || event.key === NARRATION_HANDOFF_KEY) refresh();
    };
    refresh();
    window.addEventListener("storage", onStorage);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("focus", refresh);
    };
  }, [active]);
  const clear = useCallback((raw: string) => {
    clearHandoff(raw);
    setHandoff(readHandoff());
  }, []);
  return { handoff, clear };
}
export function NarrationReady({
  handoff,
  preparing,
  disabled,
  onImport,
  onDismiss,
}: {
  handoff: NarrationHandoff;
  preparing: boolean;
  disabled: boolean;
  onImport: () => void;
  onDismiss: () => void;
}) {
  return (
    <output className={s.notice}>
      <div className={s.row}>
        <span>
          Narration ready: <strong>{handoff.title}</strong>
        </span>
        <Action icon="download" primary disabled={disabled || preparing} onClick={onImport}>
          {preparing ? "Preparing narration" : "Import"}
        </Action>
        <Action disabled={preparing} onClick={onDismiss}>
          Dismiss
        </Action>
      </div>
      <span className={s.small}>
        Import adds the narration sound and its captions to this project. Undo removes both.
      </span>
    </output>
  );
}
export function NarrationFile({
  disabled,
  onFile,
}: {
  disabled: boolean;
  onFile: (file: File) => void;
}) {
  return (
    <Field label="Import narration bundle (.zip)">
      <input
        className={s.input}
        type="file"
        accept=".zip,application/zip"
        disabled={disabled}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) onFile(file);
          event.target.value = "";
        }}
      />
    </Field>
  );
}
