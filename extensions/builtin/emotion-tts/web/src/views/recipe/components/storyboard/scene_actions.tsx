import { useState } from "react";
import { toast } from "sonner";
import { Button } from "../../../../components/button";
import { NarrationHandoffButton } from "../../../../components/narration_handoff_button";
import { downloadExportBlob } from "../../../../services/exports_client";
import { narrationTitle } from "../../../../services/narration_handoff";
import { createSceneExport, type Take } from "../../../../services/takes_client";
import type { LineTakes } from "../../lib/line_takes";
import * as css from "./storyboard.css";

const SCENE_FILE_NAME = "scene.zip";

interface SceneActionsProps {
  deploymentId: string;
  described: readonly LineTakes[];
}

interface FinishedExport {
  /** The takes it holds. Reloaded takes are new objects, since their audio may
   * have been edited meanwhile. */
  takes: readonly Take[];
  exportId: string;
}

function holdsScene(finished: FinishedExport | null, chosen: readonly Take[]): boolean {
  if (!finished || finished.takes.length !== chosen.length) {
    return false;
  }
  return chosen.every((take, index) => take === finished.takes[index]);
}

function lineCount(count: number): string {
  if (count === 1) {
    return "1 line";
  }
  return `${count} lines`;
}

function sceneNotice(missing: number, outdated: number): string {
  if (missing > 0) {
    return `${lineCount(missing)} without audio yet`;
  }
  if (outdated > 0) {
    return `${lineCount(outdated)} still on older audio`;
  }
  return "";
}

/** Exports the chosen take of every line, in script order, as one scene. */
export function SceneActions({ deploymentId, described }: SceneActionsProps): JSX.Element | null {
  const [finished, setFinished] = useState<FinishedExport | null>(null);
  const [isBusy, setBusy] = useState(false);
  const chosen = described.map((entry) => entry.chosen).filter((take) => take !== null);
  if (chosen.length === 0) {
    return null;
  }
  const missing = described.length - chosen.length;
  const outdated = described.filter((entry) => entry.state === "changed" && entry.chosen).length;
  let exportId: string | null = null;
  if (finished && holdsScene(finished, chosen)) {
    exportId = finished.exportId;
  }

  const prepare = async (): Promise<string> => {
    if (exportId) {
      return exportId;
    }
    setBusy(true);
    try {
      const takeIds = chosen.map((take) => take.utteranceId);
      const created = await createSceneExport(deploymentId, takeIds);
      setFinished({ takes: chosen, exportId: created.exportId });
      return created.exportId;
    } finally {
      setBusy(false);
    }
  };
  const reportFailure = (error: unknown): void => {
    let message = "Could not export the scene";
    if (error instanceof Error) {
      message = `${message}: ${error.message}`;
    }
    toast.error(message);
  };
  const download = async (): Promise<void> => {
    try {
      await downloadExportBlob(await prepare(), SCENE_FILE_NAME);
    } catch (error: unknown) {
      reportFailure(error);
    }
  };

  return (
    <div className={css.sceneActions}>
      <Button
        variant="secondary"
        size="sm"
        disabled={missing > 0}
        loading={isBusy}
        onClick={() => void download()}
      >
        Download scene
      </Button>
      <NarrationHandoffButton
        exportId={exportId}
        title={narrationTitle(chosen)}
        size="sm"
        disabled={missing > 0 || isBusy}
        onPrepare={prepare}
        onPrepareFailed={reportFailure}
      />
      <span className={css.sceneNotice} role="status">
        {sceneNotice(missing, outdated)}
      </span>
    </div>
  );
}
