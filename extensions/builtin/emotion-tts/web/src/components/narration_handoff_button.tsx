import { useCallback, useEffect, useState } from "react";
import { isNarrationOffered, offerNarration } from "../services/narration_handoff";
import { Button, type ButtonSize } from "./button";
import * as css from "./narration_handoff_button.css";

export interface NarrationHandoffButtonProps {
  /** The finished export. Without one, `onPrepare` has to make it. */
  exportId: string | null | undefined;
  /** Makes the export when the button is pressed and returns its id. */
  onPrepare?: () => Promise<string>;
  onPrepareFailed?: (error: unknown) => void;
  /** Name shown to the user when the narration is imported. */
  title: string;
  /** Set while the export is stale or being rebuilt. */
  disabled?: boolean;
  size?: ButtonSize;
}

function useIsOffered(exportId: string | null | undefined): [boolean, () => void] {
  const [isOffered, setIsOffered] = useState(false);
  const refresh = useCallback(() => {
    setIsOffered(Boolean(exportId) && isNarrationOffered(exportId ?? ""));
  }, [exportId]);
  useEffect(() => {
    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [refresh]);
  return [isOffered, refresh];
}

export function NarrationHandoffButton({
  exportId,
  onPrepare,
  onPrepareFailed,
  title,
  disabled = false,
  size = "md",
}: NarrationHandoffButtonProps): JSX.Element | null {
  const [isOffered, refresh] = useIsOffered(exportId);
  const [hasFailed, setHasFailed] = useState(false);
  if (!exportId && !onPrepare) return null;

  const offerExport = (readyExportId: string): void => {
    try {
      offerNarration(readyExportId, title);
      setHasFailed(false);
    } catch {
      setHasFailed(true);
    }
    refresh();
  };
  const prepareAndOffer = async (): Promise<void> => {
    try {
      const preparedId = await onPrepare?.();
      if (preparedId) {
        offerExport(preparedId);
      }
    } catch (error: unknown) {
      onPrepareFailed?.(error);
    }
  };
  const offer = (): void => {
    if (exportId) {
      offerExport(exportId);
      return;
    }
    void prepareAndOffer();
  };

  let messageStyle = css.hint;
  if (hasFailed) {
    messageStyle = css.failure;
  }

  return (
    <div className={css.root}>
      <Button variant="secondary" size={size} disabled={disabled} onClick={offer}>
        Use as video narration
      </Button>
      <output className={messageStyle}>
        {hasFailed && "Browser storage is full or blocked. Download the ZIP and import it instead."}
        {isOffered && !hasFailed && "Ready. Open the video editor and choose Import."}
      </output>
    </div>
  );
}
