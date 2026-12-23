import { useEffect } from "react";
import { toast } from "sonner";
import type { RecipeDraftHandle } from "./use_recipe_draft";

const RESTORED_TOAST_ID = "recipe-draft-restored";
const SAVE_TOAST_ID = "recipe-draft-save";

function failureDetail(isKeptLocally: boolean): string {
  if (isKeptLocally) {
    return "Your edits are kept in this browser.";
  }
  return "This browser could not store them either. Keep this page open.";
}

/** Shows save trouble until it is resolved, and a short cue after a recovery. */
export function useDraftNotices(draft: RecipeDraftHandle, wasRestored: boolean): void {
  const { status, isKeptLocally, retry, loadServerVersion, keepThisVersion } = draft;

  useEffect(() => {
    if (wasRestored) {
      toast("Unsaved edits restored", { id: RESTORED_TOAST_ID });
    }
  }, [wasRestored]);

  useEffect(() => {
    if (status === "failed") {
      toast.warning("Changes are not saved", {
        id: SAVE_TOAST_ID,
        description: failureDetail(isKeptLocally),
        duration: Number.POSITIVE_INFINITY,
        action: { label: "Retry", onClick: retry },
      });
      return;
    }
    if (status === "conflict") {
      toast.warning("A newer version was saved in another tab or browser", {
        id: SAVE_TOAST_ID,
        description: "Saving is paused until you choose which one to keep.",
        duration: Number.POSITIVE_INFINITY,
        action: { label: "Load newer", onClick: loadServerVersion },
        cancel: { label: "Keep mine", onClick: () => void keepThisVersion() },
      });
      return;
    }
    toast.dismiss(SAVE_TOAST_ID);
  }, [status, isKeptLocally, retry, loadServerVersion, keepThisVersion]);

  useEffect(() => {
    return () => {
      toast.dismiss(SAVE_TOAST_ID);
    };
  }, []);
}
