import { useState } from "react";
import type { EditorApi } from "./api";
import { Action, Field } from "./controls";
import * as s from "./editor.css";
import { applyTranscript, clipEnd } from "./model";
import { compare, secondsLabel } from "./time";
import type { Asset, EditorDocument, Job, Project } from "./types";

export function Jobs({
  jobs,
  api,
  project,
  document: doc,
  assets,
  edit,
  refresh,
  fail,
}: {
  jobs: Job[];
  api: EditorApi;
  project: Project | null;
  document: EditorDocument;
  assets: Asset[];
  edit: (change: (doc: EditorDocument) => EditorDocument) => void;
  refresh: () => void;
  fail: (error: unknown) => void;
}) {
  const [review, setReview] = useState<Job | null>(null);
  const [destination, setDestination] = useState("");
  const [replace, setReplace] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<{ video: string; captions?: string } | null>(null);
  const transcript = review?.transcript;
  const candidates = transcript
    ? doc.clips.filter(
        (clip) =>
          clip.asset_id === transcript.target.asset_id &&
          compare(clip.source_start, transcript.target.source_end) < 0 &&
          compare(clipEnd(clip, doc.canvas.fps), transcript.target.source_start) > 0,
      )
    : [];
  const different =
    transcript &&
    (project?.id !== review?.project_id ||
      project?.revision !== transcript.target.project_revision);
  function apply() {
    if (!transcript) return;
    try {
      if (project?.id !== review?.project_id)
        throw new Error("Open the transcript's original project before applying its captions.");
      const asset = assets.find((value) => value.id === transcript.target.asset_id);
      if (!asset) throw new Error("The original source is unavailable in this deployment.");
      const next = applyTranscript(doc, transcript, asset, destination, replace);
      edit(() => next);
      setReview(null);
    } catch (error) {
      fail(error);
    }
  }
  return (
    <section className={`${s.card} ${s.stack}`} aria-label="Media jobs">
      <div className={s.row}>
        <h2 className={s.heading}>Media jobs</h2>
        <span className={s.small}>Server jobs continue while you edit or change tabs.</span>
      </div>
      {!jobs.length && (
        <p className={s.small}>Imports, transcription, preview renders and exports appear here.</p>
      )}
      {jobs.slice(0, 12).map((job) => (
        <div className={s.job} key={job.id}>
          <div className={s.row}>
            <span className={s.heading}>{job.kind}</span>
            <span className={s.mono}>
              {job.status} · {job.phase}
            </span>
            {(["queued", "running"] as Job["status"][]).includes(job.status) && (
              <Action
                icon="cancel"
                onClick={() => {
                  void api.cancel(job.id).then(refresh).catch(fail);
                }}
              >
                Cancel
              </Action>
            )}
            {job.status === "completed" && job.transcript && (
              <Action
                icon="subtitles"
                onClick={() => {
                  setReview(job);
                  setDestination("");
                  setReplace(false);
                }}
              >
                Review transcript
              </Action>
            )}
          </div>
          {(["queued", "running", "cancelling"] as Job["status"][]).includes(job.status) && (
            <progress
              className={s.progress}
              aria-label={`${job.kind} progress`}
              value={job.progress}
              max={1}
            />
          )}
          {job.error && (
            <p className={s.small} role="alert">
              {job.error}
            </p>
          )}
          {job.status === "completed" && (
            <div className={s.row}>
              {job.outputs.map((output) => {
                let url: string;
                try {
                  url = api.url(
                    `/jobs/${encodeURIComponent(job.id)}/outputs/${encodeURIComponent(output.id)}`,
                  );
                } catch {
                  return null;
                }
                return (
                  <div className={s.row} key={output.id}>
                    {output.mime.startsWith("video/") && (
                      <Action
                        icon="play_circle"
                        onClick={() => {
                          const sidecar = job.outputs.find(
                            (item) => item.mime === "text/vtt" || item.name.endsWith(".vtt"),
                          );
                          setPreviewUrl({
                            video: url,
                            ...(sidecar
                              ? {
                                  captions: api.url(
                                    `/jobs/${encodeURIComponent(job.id)}/outputs/${encodeURIComponent(sidecar.id)}`,
                                  ),
                                }
                              : {}),
                          });
                        }}
                      >
                        Watch {job.kind}
                      </Action>
                    )}
                    <a className={s.button} href={url} download={output.name}>
                      {output.name}
                    </a>
                  </div>
                );
              })}
            </div>
          )}
          <span className={s.mono}>
            {job.revision === null ? "Ingest" : `Saved revision ${job.revision}`} ·{" "}
            {job.id.slice(0, 12)}
          </span>
        </div>
      ))}
      {previewUrl && (
        <div className={s.stack}>
          <div className={s.row}>
            <h3 className={s.heading}>Rendered result</h3>
            <Action
              icon="close"
              title="Close rendered result"
              onClick={() => setPreviewUrl(null)}
            />
          </div>
          <video
            controls
            playsInline
            src={previewUrl.video}
            style={{ width: "100%", maxHeight: 420, background: "#000", borderRadius: 10 }}
          >
            <track
              kind="captions"
              src={previewUrl.captions}
              srcLang="und"
              label="Exported captions"
            />
          </video>
        </div>
      )}
      {transcript && (
        <div className={s.notice}>
          <h3 className={s.heading}>Review before applying</h3>
          <p className={s.small}>
            {transcript.model} · {transcript.language} · revision{" "}
            {transcript.target.project_revision}. Raw transcript stays on the server; applying makes
            an editable copy.
          </p>
          {different && (
            <p className={s.small}>
              The project or saved revision changed. Review the surviving source interval and choose
              an explicit destination.
            </p>
          )}
          <Field label="Destination clip">
            <select
              className={s.input}
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
            >
              <option value="">Choose original or surviving clip</option>
              {candidates.map((clip) => (
                <option key={clip.id} value={clip.id}>
                  {clip.id.slice(0, 8)} · {secondsLabel(clip.source_start)}–
                  {secondsLabel(clipEnd(clip, doc.canvas.fps))} s
                </option>
              ))}
            </select>
          </Field>
          <label className={s.small}>
            <input
              type="checkbox"
              className={s.checkbox}
              checked={replace}
              onChange={(event) => setReplace(event.target.checked)}
            />{" "}
            Replace existing captions in the transcribed interval
          </label>
          <div className={s.stack}>
            {transcript.segments.map((segment, index) => (
              <p className={s.small} key={`${segment.start.n}:${index}`}>
                <span className={s.mono}>
                  {secondsLabel(segment.start)}–{secondsLabel(segment.end)}
                </span>{" "}
                {segment.text}
              </p>
            ))}
          </div>
          <div className={s.row}>
            <Action
              primary
              disabled={!destination || project?.id !== review?.project_id}
              onClick={apply}
            >
              Apply transcript
            </Action>
            <Action onClick={() => setReview(null)}>Keep draft unchanged</Action>
          </div>
        </div>
      )}
    </section>
  );
}
