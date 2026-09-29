import { type ReactElement, useCallback, useMemo, useRef } from "react";
import {
  type DeliveredChoice,
  type FrameDims,
  NAMED_TARGETS,
  type OutputSpec,
  type ResolvedFrame,
  type StudioState,
  activeTarget,
  aspectPatch,
  coverCrop,
  deliveredChoice,
  deliveredPatch,
  exactPatch,
  ratioPatch,
  targetPatch,
  toggleCostMinutes,
  validateDelivered,
  validateRatio,
} from "../domain";
import * as s from "../studio.css";
import { formatCost } from "./eta";
import * as css from "./frame.css";
import { aspectOptions, fitNotice, resultChips, resultSentence, scaleNote, sizeText, tierOptions } from "./frame_model";
import { Section, Segmented } from "./primitives";
import { SizeField } from "./SizeField";
import { Viewfinder } from "./Viewfinder";

export type FrameFields = Pick<
  StudioState,
  | "aspect"
  | "customRatio"
  | "tier"
  | "upscale"
  | "upscaleTarget"
  | "deliveredExact"
  | "exactWidth"
  | "exactHeight"
  | "fitMode"
  | "rife"
  | "outputFps"
>;

interface FrameSectionProps {
  value: FrameFields;
  frame: ResolvedFrame;
  spec: OutputSpec;
  source: FrameDims | null;
  imageUrl: string | null;
  segmentCount: number;
  onChange: (patch: Partial<StudioState>) => void;
  onInvalid: (message: string | null) => void;
}

const DELIVERED_OPTIONS: readonly { value: DeliveredChoice; label: string }[] = [
  { value: "native", label: "Native" },
  { value: "1080p", label: "1080p" },
  { value: "1440p", label: "1440p" },
  { value: "exact", label: "Exact" },
];
const FIT_OPTIONS = [
  { value: "trim", label: "Trim edges" },
  { value: "pad", label: "Pad" },
] as const;
const TARGET_OPTIONS = NAMED_TARGETS.map((t) => ({ value: t.id, label: `${t.label} · ${sizeText(t.size)}` }));

function useFieldErrors(onInvalid: (message: string | null) => void) {
  const errors = useRef<Record<string, string | null>>({});
  const report = useCallback(
    (key: string) => (message: string | null) => {
      errors.current = { ...errors.current, [key]: message };
      onInvalid(Object.values(errors.current).find((m) => m) ?? null);
    },
    [onInvalid],
  );
  return {
    ratioW: useMemo(() => report("ratio-w"), [report]),
    ratioH: useMemo(() => report("ratio-h"), [report]),
    width: useMemo(() => report("width"), [report]),
    height: useMemo(() => report("height"), [report]),
  };
}

/** 03 Frame & size: viewfinder, targets, aspect, render tier, delivered size, fit and the result summary. */
export function FrameSection(props: FrameSectionProps): ReactElement {
  const { value, frame, spec, source, imageUrl, segmentCount, onChange, onInvalid } = props;
  const report = useFieldErrors(onInvalid);
  const choice = deliveredChoice(value);
  const target = activeTarget(value);
  const crop = source ? coverCrop(frame, source) : null;
  const upscaleCost = spec.upscaled
    ? formatCost(toggleCostMinutes(segmentCount, "upscale", {
        frame,
        delivered: spec,
        outputFps: value.outputFps,
        rife: value.rife,
        upscaleTarget: value.upscaleTarget,
      }))
    : null;
  const note = value.upscale ? scaleNote(spec) : null;

  return (
    <Section index="03" title="Frame & size">
      <div className={css.body}>
      <Viewfinder frame={frame} spec={spec} fitMode={value.fitMode} imageUrl={imageUrl} crop={crop} source={source} />

      <div className={css.group}>
        <span className={s.label}>Named targets</span>
        <Segmented
          label="Named targets"
          options={TARGET_OPTIONS}
          value={target}
          onChange={(id) => {
            const t = NAMED_TARGETS.find((n) => n.id === id);
            if (t) onChange(targetPatch(t));
          }}
        />
      </div>

      <div className={css.group}>
        <span className={s.label}>Aspect</span>
        <Segmented
          label="Aspect"
          options={aspectOptions(source)}
          value={value.aspect}
          onChange={(aspect) => onChange(aspectPatch(value, aspect, frame, source))}
        />
        {value.aspect === "auto" && !source ? <p className={s.hint}>Match source uses 16:9 until you add an image.</p> : null}
        {value.aspect === "custom" ? (
          <div className={css.nested}>
            <div className={css.fieldPair}>
              <SizeField
                label="Ratio width"
                value={value.customRatio.w}
                validate={(w) => validateRatio(w, value.customRatio.h)}
                onCommit={(w) => onChange(ratioPatch(value, { w, h: value.customRatio.h }))}
                onError={report.ratioW}
              />
              <span className={css.pairSep} aria-hidden="true">
                :
              </span>
              <SizeField
                label="Ratio height"
                value={value.customRatio.h}
                validate={(h) => validateRatio(value.customRatio.w, h)}
                onCommit={(h) => onChange(ratioPatch(value, { w: value.customRatio.w, h }))}
                onError={report.ratioH}
              />
            </div>
          </div>
        ) : null}
      </div>

      <div className={css.group}>
        <span className={s.label}>Render size</span>
        <Segmented
          label="Render size"
          options={tierOptions(value, source)}
          value={value.tier}
          onChange={(tier) => onChange({ tier })}
        />
      </div>

      <div className={css.subpanel}>
        <span className={s.label}>Delivered size</span>
        <div className={css.inlineRow}>
          <Segmented
            label="Delivered size"
            options={DELIVERED_OPTIONS}
            value={choice}
            onChange={(next) => onChange(deliveredPatch(next, spec))}
          />
          {upscaleCost ? (
            <span className={css.cost}>
              {upscaleCost}
              <span className={s.srOnly}> of render time</span>
            </span>
          ) : null}
        </div>
        {choice === "exact" ? (
          <div className={css.fieldPair}>
            <SizeField
              label="Width"
              value={value.exactWidth}
              validate={(w) => validateDelivered(w, value.exactHeight)}
              onCommit={(w) => onChange(exactPatch(w, value.exactHeight))}
              onError={report.width}
            />
            <span className={css.pairSep} aria-hidden="true">
              ×
            </span>
            <SizeField
              label="Height"
              value={value.exactHeight}
              validate={(h) => validateDelivered(value.exactWidth, h)}
              onCommit={(h) => onChange(exactPatch(value.exactWidth, h))}
              onError={report.height}
            />
          </div>
        ) : null}
        {note ? <p className={s.hint}>{note}</p> : null}
      </div>

      {spec.fit ? <FitNotice spec={spec} mode={value.fitMode} informational={target !== null} onChange={onChange} /> : null}
      <ResultSummary spec={spec} mode={value.fitMode} />
      </div>
    </Section>
  );
}

interface FitNoticeProps {
  spec: OutputSpec;
  mode: StudioState["fitMode"];
  informational: boolean;
  onChange: (patch: Partial<StudioState>) => void;
}

function FitNotice({ spec, mode, informational, onChange }: FitNoticeProps): ReactElement | null {
  if (!spec.fit) return null;
  const warn = mode === "trim" && !informational;
  return (
    <div className={css.notice}>
      <p className={`${css.noticeText} ${warn ? css.noticeWarn : css.noticeInfo}`}>
        {warn ? <span className={s.dot.warn} aria-hidden="true" /> : null}
        {fitNotice(spec.fit, mode)}
      </p>
      <Segmented label="Fit" options={FIT_OPTIONS} value={mode} onChange={(fitMode) => onChange({ fitMode })} />
    </div>
  );
}

function ResultSummary({ spec, mode }: { spec: OutputSpec; mode: StudioState["fitMode"] }): ReactElement {
  const chips = resultChips(spec, mode);
  return (
    <div className={css.subpanel} aria-live="polite">
      <p className={css.sentence}>{resultSentence(spec)}</p>
      {chips.length > 0 ? (
        <div className={css.chips}>
          {chips.map((chip) => (
            <span key={chip.label} className={s.chip}>
              {chip.dot ? <span className={s.dot[chip.dot]} aria-hidden="true" /> : null}
              {chip.label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
