import { type DragEvent, type ReactElement, useCallback, useEffect, useId, useRef, useState } from "react";
import { INPUT_IMAGE_ACCEPTED_MIMES, INPUT_IMAGE_MAX_BYTES, ltxApi } from "../../api";
import * as s from "../studio.css";
import { Banner, Icon, Section } from "./primitives";
import * as css from "./source.css";
import {
  RENDER_HEIGHT,
  RENDER_WIDTH,
  type SourcePreview,
  compareAspect,
  makeThumbnail,
  readCachedPreview,
  writeCachedPreview,
} from "./source_image_cache";

interface SourceImageCardProps {
  artifactId: string | null;
  onChange: (next: string | null) => void;
}

function validate(file: File): string | null {
  if (!INPUT_IMAGE_ACCEPTED_MIMES.includes(file.type)) return "Use a PNG, JPEG or WEBP image.";
  if (file.size === 0) return "The selected file is empty.";
  if (file.size > INPUT_IMAGE_MAX_BYTES) {
    return `Image exceeds the ${INPUT_IMAGE_MAX_BYTES / (1024 * 1024)} MB upload limit.`;
  }
  return null;
}

export function SourceImageCard({ artifactId, onChange }: SourceImageCardProps): ReactElement {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<SourcePreview | null>(() => readCachedPreview(artifactId));
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const consume = useCallback(
    async (file: File) => {
      const invalid = validate(file);
      if (invalid !== null) {
        setError(invalid);
        return;
      }
      setUploading(true);
      setError(null);
      try {
        const [thumb, uploaded] = await Promise.all([makeThumbnail(file), ltxApi.uploadInputImage(file)]);
        const next = { ...thumb, artifactId: uploaded.artifact_id, fileName: file.name };
        writeCachedPreview(next);
        setPreview(next);
        onChange(uploaded.artifact_id);
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e));
      } finally {
        setUploading(false);
      }
    },
    [onChange],
  );

  useEffect(() => {
    const onPaste = (event: ClipboardEvent): void => {
      if (uploading) return;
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
  }, [consume, uploading]);

  const onDrop = (event: DragEvent<HTMLElement>): void => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) void consume(file);
  };

  const shown = preview !== null && preview.artifactId === artifactId ? preview : null;
  const aspect = shown ? compareAspect(shown.width, shown.height) : null;

  return (
    <Section
      index="01"
      title="Source frame"
      aside={<span className={`${s.mono} ${css.frameSpec}`}>{`${RENDER_WIDTH}×${RENDER_HEIGHT}`}</span>}
    >
      <input
        ref={fileRef}
        id={inputId}
        className={s.srOnly}
        type="file"
        tabIndex={-1}
        accept={INPUT_IMAGE_ACCEPTED_MIMES.join(",")}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) void consume(file);
        }}
      />
      <button
        type="button"
        className={`${css.stage} ${dragging ? css.stageDragging : ""}`}
        onClick={() => fileRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        aria-busy={uploading}
        aria-label={artifactId ? "Replace source image" : "Upload source image"}
      >
        {shown ? (
          <img className={css.image} src={shown.dataUrl} alt={`Source frame ${shown.fileName}`} />
        ) : (
          <span className={css.placeholder}>
            <Icon name={artifactId ? "image" : "add_photo_alternate"} />
            <strong>{placeholderTitle(uploading, dragging, artifactId)}</strong>
            <span className={css.placeholderHint}>PNG · JPEG · WEBP · drop, paste or click</span>
          </span>
        )}
        <span className={css.frameGuide} aria-hidden="true" />
      </button>
      {artifactId ? (
        <div className={css.metaRow}>
          <span className={`${s.mono} ${css.metaText}`}>
            {shown && aspect
              ? `${shown.fileName} · ${shown.width}×${shown.height} · ${aspect.ratioLabel}`
              : artifactId}
          </span>
          {aspect ? (
            <span className={s.chip}>
              <span className={s.dot[aspect.matches ? "ok" : "warn"]} aria-hidden="true" />
              {aspect.matches ? "aspect matches" : `aspect off by ${aspect.deviationPercent}%`}
            </span>
          ) : null}
          <button type="button" className={s.button.quiet} onClick={() => onChange(null)}>
            <Icon name="close" />
            Remove
          </button>
        </div>
      ) : null}
      {aspect && !aspect.matches ? (
        <p className={s.hint}>
          The render frame is 1536×896 (1.71:1). This image will be fitted to it, so expect cropping or
          padding at the edges. Match the aspect for the cleanest first frame.
        </p>
      ) : null}
      {error ? <Banner tone="error">{error}</Banner> : null}
    </Section>
  );
}

function placeholderTitle(uploading: boolean, dragging: boolean, artifactId: string | null): string {
  if (uploading) return "Uploading…";
  if (dragging) return "Drop to use as the first frame";
  return artifactId ? "Image attached · click to replace" : "Add the first frame";
}
