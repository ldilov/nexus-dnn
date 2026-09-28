import {
  type CSSProperties,
  type DragEvent,
  type ReactElement,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { INPUT_IMAGE_ACCEPTED_MIMES, INPUT_IMAGE_MAX_BYTES, inputImageUrl, ltxApi } from "../../api";
import { type CoverCrop, type FrameDims, type ResolvedFrame, coverCrop } from "../domain";
import * as s from "../studio.css";
import { Banner, Icon, Section } from "./primitives";
import * as css from "./source.css";
import { cropNote, pasteTargetsTextField, placeholderTitle, validate, viewfinderStyle } from "./source_model";
import { type SourcePreview, makeThumbnail, readCachedPreview, writeCachedPreview } from "./source_image_cache";

const NOTABLE_CROP_PERCENT = 5;

interface SourceImageCardProps {
  artifactId: string | null;
  frame: ResolvedFrame;
  onChange: (next: string | null, dims: FrameDims | null) => void;
  onDims?: (dims: FrameDims) => void;
  children?: ReactNode;
}

interface RemoteImage {
  artifactId: string;
  dims: FrameDims | null;
  failed: boolean;
}

export function SourceImageCard({ artifactId, frame, onChange, onDims, children }: SourceImageCardProps): ReactElement {
  const inputId = useId();
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [preview, setPreview] = useState<SourcePreview | null>(() => readCachedPreview(artifactId));
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [remote, setRemote] = useState<RemoteImage | null>(null);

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
        onChange(uploaded.artifact_id, { width: thumb.width, height: thumb.height });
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
      if (uploading || pasteTargetsTextField(event)) return;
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
  const remoteHere = remote?.artifactId === artifactId ? remote : null;
  const remoteUrl = artifactId && !shown && !remoteHere?.failed ? inputImageUrl(artifactId) : null;
  const shownDims = shown ?? remoteHere?.dims ?? null;
  const crop = shownDims ? coverCrop(frame, shownDims) : null;

  return (
    <Section
      index="01"
      title="Source frame"
      aside={<span className={`${s.mono} ${css.frameSpec}`}>{`${frame.width}×${frame.height}`}</span>}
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
        style={viewfinderStyle(frame, shown === null && remoteUrl === null)}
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
        ) : remoteUrl && artifactId ? (
          <img
            className={css.image}
            src={remoteUrl}
            alt="Source frame from the loaded render"
            onLoad={(e) => {
              const dims = { width: e.currentTarget.naturalWidth, height: e.currentTarget.naturalHeight };
              setRemote({ artifactId, dims, failed: false });
              onDims?.(dims);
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
        <span className={css.frameGuide} aria-hidden="true" />
      </button>
      {artifactId ? (
        <div className={css.metaRow}>
          <span className={`${s.mono} ${css.metaText}`}>
            {shown ? `${shown.fileName} · ${shown.width}×${shown.height}` : artifactId}
            {!shown && remoteHere?.dims ? ` · ${remoteHere.dims.width}×${remoteHere.dims.height}` : ""}
          </span>
          {crop ? <CropChip crop={crop} /> : null}
          <button type="button" className={s.button.quiet} onClick={() => onChange(null, null)}>
            <Icon name="close" />
            Remove
          </button>
        </div>
      ) : null}
      {crop?.axis ? <p className={s.hint}>{cropNote(crop, frame)}</p> : null}
      {children}
      {error ? <Banner tone="error">{error}</Banner> : null}
    </Section>
  );
}

function CropChip({ crop }: { crop: CoverCrop }): ReactElement {
  const notable = crop.percent > NOTABLE_CROP_PERCENT;
  return (
    <span className={s.chip}>
      <span className={s.dot[notable ? "warn" : "ok"]} aria-hidden="true" />
      {crop.axis ? `crops ${crop.percent}%` : "fills frame"}
    </span>
  );
}
