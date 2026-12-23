import { type DragEvent, type ReactElement, useCallback, useEffect, useId, useRef, useState } from "react";
import { INPUT_IMAGE_ACCEPTED_MIMES, inputImageUrl, ltxApi } from "../../api";
import type { FrameDims } from "../domain";
import * as s from "../studio.css";
import { Banner, Icon, Section } from "./primitives";
import * as css from "./source.css";
import { isInHiddenPanel, pasteTargetsTextField, placeholderTitle, validate } from "./source_model";
import { type SourcePreview, makeThumbnail, readCachedPreview, writeCachedPreview } from "./source_image_cache";

interface SourceImageCardProps {
  artifactId: string | null;
  onChange: (next: string | null, dims: FrameDims | null) => void;
  onDims?: (dims: FrameDims) => void;
  onUploadingChange?: (pending: boolean) => void;
}

interface RemoteImage {
  artifactId: string;
  dims: FrameDims | null;
  failed: boolean;
}

/** 01 Source: pick or replace the image; only a small thumbnail lives here, the viewfinder is in 03. */
export function SourceImageCard({ artifactId, onChange, onDims, onUploadingChange }: SourceImageCardProps): ReactElement {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<SourcePreview | null>(() => readCachedPreview(artifactId));
  const [uploading, setUploading] = useState(false);
  const uploadLock = useRef(false);
  const activeUpload = useRef(0);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [remote, setRemote] = useState<RemoteImage | null>(null);

  const consume = useCallback(
    async (file: File) => {
      if (uploadLock.current) return;
      const invalid = validate(file);
      if (invalid !== null) {
        setError(invalid);
        return;
      }
      uploadLock.current = true;
      const uploadId = ++activeUpload.current;
      setUploading(true);
      onUploadingChange?.(true);
      setError(null);
      try {
        const thumb = await makeThumbnail(file);
        if (uploadId !== activeUpload.current) return;
        const uploaded = await ltxApi.uploadInputImage(file);
        if (uploadId !== activeUpload.current) return;
        const next = { ...thumb, artifactId: uploaded.artifact_id, fileName: file.name };
        writeCachedPreview(next);
        setPreview(next);
        onChange(uploaded.artifact_id, { width: thumb.width, height: thumb.height });
      } catch (e) {
        if (uploadId === activeUpload.current) setError(e instanceof Error ? e.message : String(e));
      } finally {
        if (uploadId === activeUpload.current) {
          uploadLock.current = false;
          setUploading(false);
          onUploadingChange?.(false);
        }
      }
    },
    [onChange, onUploadingChange],
  );

  useEffect(() => () => { activeUpload.current += 1; }, []);

  useEffect(() => {
    if (!uploading) return;
    const warn = (event: BeforeUnloadEvent): void => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [uploading]);

  useEffect(() => {
    const onPaste = (event: ClipboardEvent): void => {
      if (uploadLock.current || pasteTargetsTextField(event) || isInHiddenPanel(fileRef.current)) return;
      const item = [...(event.clipboardData?.items ?? [])].find(
        (i) => i.kind === "file" && i.type.startsWith("image/"),
      );
      const file = item?.getAsFile();
      if (file) {
        event.preventDefault();
        void consume(file);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [consume]);

  const onDrop = (event: DragEvent<HTMLElement>): void => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void consume(file);
  };

  const shown = preview !== null && preview.artifactId === artifactId ? preview : null;
  useEffect(() => {
    if (shown) onDims?.({ width: shown.width, height: shown.height });
  }, [shown, onDims]);
  const remoteHere = remote?.artifactId === artifactId ? remote : null;
  const remoteUrl = artifactId && !shown && !remoteHere?.failed ? inputImageUrl(artifactId) : null;
  const thumbUrl = shown?.dataUrl ?? remoteUrl;
  const dims = shown ?? remoteHere?.dims ?? null;
  const pick = (): void => { if (!uploadLock.current) fileRef.current?.click(); };

  return (
    <Section index="01" title="Source">
      <input
        ref={fileRef}
        id={inputId}
        className={s.srOnly}
        type="file"
        tabIndex={-1}
        accept={INPUT_IMAGE_ACCEPTED_MIMES.join(",")}
        disabled={uploading}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void consume(file);
        }}
      />
      <div className={css.row}>
        <button
          type="button"
          className={`${css.thumb} ${thumbUrl ? "" : css.thumbEmpty} ${dragging ? css.thumbDragging : ""}`}
          onClick={pick}
          disabled={uploading}
          onDragOver={(e) => {
            e.preventDefault();
            if (!uploadLock.current) setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          aria-busy={uploading}
          aria-label={artifactId ? "Replace source image" : "Upload source image"}
        >
          {thumbUrl && artifactId ? (
            <img
              className={css.image}
              src={thumbUrl}
              alt=""
              onLoad={(e) => {
                if (shown) return;
                const loaded = { width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight };
                setRemote({ artifactId, dims: loaded, failed: false });
                onDims?.(loaded);
              }}
              onError={() => setRemote({ artifactId, dims: null, failed: true })}
            />
          ) : (
            <span className={css.placeholder}>
              <Icon name={artifactId ? "image" : "add_photo_alternate"} />
              <strong>{placeholderTitle(uploading, dragging, artifactId)}</strong>
              <span className={css.placeholderHint}>PNG · JPEG · WEBP · drop, paste or click</span>
            </span>
          )}
        </button>
        {artifactId ? (
          <div className={css.meta}>
            <span className={`${s.mono} ${css.metaText}`} title={shown ? shown.fileName : artifactId}>
              {shown ? shown.fileName : artifactId}
              {dims ? ` · ${dims.width}×${dims.height}` : ""}
            </span>
            <div className={css.actions}>
              <button type="button" className={s.button.ghost} onClick={pick} disabled={uploading}>
                <Icon name="image" />
                Replace image
              </button>
              <button type="button" className={s.button.quiet} disabled={uploading} onClick={() => {
                if (!uploadLock.current) onChange(null, null);
              }}>
                <Icon name="close" />
                Remove
              </button>
            </div>
          </div>
        ) : null}
      </div>
      {uploading ? <output className={s.hint}>Uploading image…</output> : null}
      {error ? <Banner tone="error">{error}</Banner> : null}
    </Section>
  );
}
