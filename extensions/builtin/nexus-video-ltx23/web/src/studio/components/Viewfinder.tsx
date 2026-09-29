import { type CSSProperties, type ReactElement, useState } from "react";
import {
  type CoverCrop,
  type FitMismatch,
  type FitMode,
  type FrameDims,
  type OutputSpec,
  type ResolvedFrame,
  fitEdges,
} from "../domain";
import * as s from "../studio.css";
import * as css from "./frame.css";
import { cropNote } from "./source_model";

const NOTABLE_CROP_PERCENT = 5;
const PERCENT = 100;

interface ViewfinderProps {
  frame: ResolvedFrame;
  spec: OutputSpec;
  fitMode: FitMode;
  imageUrl: string | null;
  crop: CoverCrop | null;
  source: FrameDims | null;
}

type Axis = "sides" | "top-bottom";

function boxStyle(width: number, height: number): CSSProperties {
  return { aspectRatio: `${width} / ${height}`, width: `min(100%, calc(${css.maxHeight} * ${width / height}))` };
}

function edgeInsets(axis: Axis, fraction: number): CSSProperties {
  const inset = `${(fraction / 2) * PERCENT}%`;
  return axis === "sides" ? { top: 0, bottom: 0, left: inset, right: inset } : { left: 0, right: 0, top: inset, bottom: inset };
}

function Bars({ axis, fraction, className, extra }: { axis: Axis; fraction: number; className: string; extra: [string, string] }): ReactElement {
  const size = `${(fraction / 2) * PERCENT}%`;
  const sides = axis === "sides";
  return (
    <>
      <span className={`${className} ${extra[0]}`} style={sides ? { width: size } : { height: size }} />
      <span className={`${className} ${extra[1]}`} style={sides ? { width: size } : { height: size }} />
    </>
  );
}

function Strips({ axis, fraction }: { axis: Axis; fraction: number }): ReactElement {
  const sides = axis === "sides";
  const extra: [string, string] = sides ? [css.stripLeft, css.stripRight] : [css.stripTop, css.stripBottom];
  return <Bars axis={axis} fraction={fraction} className={css.strip} extra={extra} />;
}

function PadBars({ axis, fraction }: { axis: Axis; fraction: number }): ReactElement {
  const extra: [string, string] = axis === "sides" ? [css.stripLeft, css.stripRight] : [css.stripTop, css.stripBottom];
  return <Bars axis={axis} fraction={fraction} className={css.padBar} extra={extra} />;
}

function sourceCrop(frame: FrameDims, source: FrameDims, axis: Axis): number {
  const src = source.width / source.height;
  const dst = frame.width / frame.height;
  return axis === "sides" ? 1 - dst / src : 1 - src / dst;
}

/** Live preview: the full source with the discarded area dimmed, then trim strips or pad bars inside the kept frame. */
export function Viewfinder({ frame, spec, fitMode, imageUrl, crop, source }: ViewfinderProps): ReactElement {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const shown = imageUrl !== null && imageUrl !== failedUrl ? imageUrl : null;
  const cropped = shown !== null && source !== null && crop?.axis ? { axis: crop.axis, source } : null;
  const padded = spec.fit !== null && fitMode === "pad";
  const box = cropped ? cropped.source : padded ? spec : frame;
  const label = `Viewfinder ${frame.width}×${frame.height}${spec.fit ? (padded ? ", bars added" : ", trimmed edges shaded") : ""}`;
  const fit: FitMismatch | null = spec.fit;
  const fitLayer = fit ? (padded ? <PadBars axis={fitEdges(fit, "pad")} fraction={fit.fraction} /> : <Strips axis={fitEdges(fit, "trim")} fraction={fit.fraction} />) : null;

  return (
    <div className={css.vfWrap}>
      <div
        className={`${css.vf} ${shown ? "" : css.vfEmpty} ${padded && !cropped ? css.vfPad : ""}`}
        style={boxStyle(box.width, box.height)}
        role="img"
        aria-label={label}
      >
        <div
          className={`${css.vfContent} ${padded && !cropped ? css.vfContentPad : ""}`}
          style={padded && !cropped && fit ? edgeInsets(fitEdges(fit, "pad"), fit.fraction) : undefined}
        >
          {shown ? (
            <img className={cropped ? css.vfContain : css.vfImage} src={shown} alt="" onError={() => setFailedUrl(shown)} />
          ) : (
            <span className={css.vfPlaceholder}>
              <strong>Add a source image in 01</strong>
              <span className={css.vfPlaceholderHint}>the frame shows here</span>
            </span>
          )}
        </div>
        {cropped ? (
          <>
            <Strips axis={cropped.axis} fraction={sourceCrop(frame, cropped.source, cropped.axis)} />
            <div className={css.kept} style={edgeInsets(cropped.axis, sourceCrop(frame, cropped.source, cropped.axis))}>
              {fitLayer}
            </div>
          </>
        ) : (
          fitLayer && !padded && fitLayer
        )}
        <span className={css.vfGuide} aria-hidden="true" />
      </div>
      {crop?.axis ? (
        <div className={css.vfMeta}>
          <span className={s.chip}>
            <span className={s.dot[crop.percent > NOTABLE_CROP_PERCENT ? "warn" : "ok"]} aria-hidden="true" />
            {`crops ${crop.percent}%`}
          </span>
          <p className={s.hint}>{cropNote(crop, frame)}</p>
        </div>
      ) : null}
    </div>
  );
}
