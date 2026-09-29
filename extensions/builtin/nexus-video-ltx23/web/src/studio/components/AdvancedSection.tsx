import { type ReactElement, useId, useState } from "react";
import {
  CONTEXT_FRAMES_STEP,
  DEFAULT_STUDIO_STATE,
  type Ltx25Knobs,
  MAX_CONTEXT_FRAMES,
  MIN_CONTEXT_FRAMES,
  PROFILE_D_ID,
  PROFILE_D_KNOBS,
  type Sampler,
  type SeamMode,
  type StudioState,
  effectiveSeamMode,
} from "../domain";
import * as s from "../studio.css";
import * as css from "./advanced.css";
import { KnobSlider } from "./KnobSlider";
import { Icon, Segmented, Toggle } from "./primitives";

type AdvancedFields = Pick<
  StudioState,
  "presetId" | "negativePrompt" | "seamMode" | "colorLock" | "extendContextFrames" | "knobs"
>;

interface AdvancedSectionProps {
  value: AdvancedFields & Pick<StudioState, "joinMode">;
  onChange: (patch: Partial<AdvancedFields>) => void;
}

const SAMPLERS: readonly { value: Sampler; label: string }[] = [
  { value: "euler", label: "euler" },
  { value: "euler_ancestral", label: "euler_a" },
];

const SEAMS: readonly { value: SeamMode; label: string }[] = [
  { value: "cut", label: "Cut" },
  { value: "rife_bridge", label: "RIFE bridge" },
];

const RECIPE_RESET: AdvancedFields = {
  presetId: PROFILE_D_ID,
  negativePrompt: DEFAULT_STUDIO_STATE.negativePrompt,
  seamMode: DEFAULT_STUDIO_STATE.seamMode,
  colorLock: DEFAULT_STUDIO_STATE.colorLock,
  extendContextFrames: DEFAULT_STUDIO_STATE.extendContextFrames,
  knobs: PROFILE_D_KNOBS,
};

const two = (v: number): string => v.toFixed(2);
const blocks = (v: number): string => (v < 0 ? "all" : String(v));

/** Every field Advanced owns still matches the recommended recipe (the inert negative prompt excluded). */
export function isRecommendedRecipe(v: AdvancedFields): boolean {
  const knobKeys = Object.keys(PROFILE_D_KNOBS) as (keyof Ltx25Knobs)[];
  return (
    v.presetId === PROFILE_D_ID &&
    v.seamMode === DEFAULT_STUDIO_STATE.seamMode &&
    v.colorLock === DEFAULT_STUDIO_STATE.colorLock &&
    v.extendContextFrames === DEFAULT_STUDIO_STATE.extendContextFrames &&
    knobKeys.every((k) => v.knobs[k] === PROFILE_D_KNOBS[k])
  );
}

export function AdvancedSection({ value, onChange }: AdvancedSectionProps): ReactElement {
  const regionId = useId();
  const negId = useId();
  const negHintId = useId();
  const [open, setOpen] = useState(false);
  const pristine = isRecommendedRecipe(value);
  const extend = value.joinMode === "extend";
  const knob = <K extends keyof Ltx25Knobs>(key: K, next: Ltx25Knobs[K]): void =>
    onChange({ knobs: { ...value.knobs, [key]: next } });

  return (
    <section className={css.shell} aria-labelledby={`${regionId}-h`}>
      <h2 className={s.headingReset} id={`${regionId}-h`}>
        <button type="button" className={css.head} aria-expanded={open} aria-controls={regionId} onClick={() => setOpen((v) => !v)}>
          <span className={s.stepIndex} aria-hidden="true">
            05
          </span>
          <span className={css.headTitle}>Advanced</span>
          <span className={s.chip} title={`Preset ${PROFILE_D_ID} (profile D)`}>
            <span className={s.dot[pristine ? "ok" : "idle"]} aria-hidden="true" />
            {pristine ? "Recommended recipe" : "Custom"}
          </span>
          <Icon name={open ? "expand_less" : "expand_more"} />
        </button>
      </h2>
      <div id={regionId} className={css.body} hidden={!open}>
        <p className={s.hint}>
          The recommended recipe (profile D, preset <span className={s.mono}>{PROFILE_D_ID}</span>) is validated for
          smooth long shots on RTX 50. Changing these knobs can cause drift or visible seams.
        </p>
        <div className={s.field}>
          <label className={s.label} htmlFor={negId}>
            Negative prompt
          </label>
          <input
            id={negId}
            className={s.input}
            value=""
            disabled
            placeholder="Off for this recipe"
            aria-describedby={negHintId}
            readOnly
          />
          <p className={s.hint} id={negHintId}>
            Not used: the recipe renders at guidance 1.0, where a negative prompt has no effect.
          </p>
        </div>
        <div className={css.pair}>
          <div className={s.field}>
            <span className={s.label}>Segment seam</span>
            <Segmented
              label="Segment seam"
              options={SEAMS}
              value={effectiveSeamMode(value)}
              disabled={extend}
              onChange={(seamMode) => onChange({ seamMode })}
            />
            {extend ? (
              <p className={s.hint}>
                Extend joins always cut: the next segment already continues the motion. RIFE bridge applies to Last frame joins.
              </p>
            ) : null}
          </div>
          <Toggle
            label="Color lock"
            description="Match each segment's color to the first frame."
            checked={value.colorLock}
            onChange={(colorLock) => onChange({ colorLock })}
          />
        </div>
        <div className={css.pair}>
          <div className={s.field}>
            <span className={s.label}>Stage 1 sampler</span>
            <Segmented label="Stage 1 sampler" options={SAMPLERS} value={value.knobs.sampler} onChange={(v) => knob("sampler", v)} />
          </div>
          <div className={s.field}>
            <span className={s.label}>Stage 2 sampler</span>
            <Segmented label="Stage 2 sampler" options={SAMPLERS} value={value.knobs.stage2Sampler} onChange={(v) => knob("stage2Sampler", v)} />
          </div>
        </div>
        <div className={css.knobs}>
          {extend ? (
            <KnobSlider label="Extend context frames" hint="Frames of the previous segment each join continues from. More context = steadier look, slower." value={value.extendContextFrames} min={MIN_CONTEXT_FRAMES} max={MAX_CONTEXT_FRAMES} step={CONTEXT_FRAMES_STEP} profileValue={DEFAULT_STUDIO_STATE.extendContextFrames} onChange={(extendContextFrames) => onChange({ extendContextFrames })} />
          ) : null}
          <KnobSlider label="Keyframe strength" hint="How firmly frame 0 holds the seed image. Lower lets the start drift." value={value.knobs.keyframeStrength} min={0} max={1} step={0.05} profileValue={PROFILE_D_KNOBS.keyframeStrength} format={two} onChange={(v) => knob("keyframeStrength", v)} />
          <KnobSlider label="Reference strength" hint="Extra pull toward the seed image across the clip. Higher = steadier look, less motion." value={value.knobs.referenceStrength} min={0} max={1} step={0.05} profileValue={PROFILE_D_KNOBS.referenceStrength} format={two} onChange={(v) => knob("referenceStrength", v)} />
          <KnobSlider label="Still span frames" hint="Leading frames conditioned toward a still. Higher = slower take-off." value={value.knobs.stillSpanFrames} min={0} max={16} step={1} profileValue={PROFILE_D_KNOBS.stillSpanFrames} onChange={(v) => knob("stillSpanFrames", v)} />
          <KnobSlider label="Eta" hint="Fresh noise per ancestral step. Higher = livelier motion, more drift." value={value.knobs.eta} min={0} max={2} step={0.05} profileValue={PROFILE_D_KNOBS.eta} format={two} onChange={(v) => knob("eta", v)} />
          <KnobSlider label="Noise scale" hint="Size of that injected noise. Above 1 adds grain and drift." value={value.knobs.sNoise} min={0} max={2} step={0.05} profileValue={PROFILE_D_KNOBS.sNoise} format={two} onChange={(v) => knob("sNoise", v)} />
          <KnobSlider label="Resident blocks" hint="VRAM placement only; the output stays byte-identical." value={value.knobs.keepResidentBlocks} min={-1} max={48} step={1} profileValue={PROFILE_D_KNOBS.keepResidentBlocks} format={blocks} onChange={(v) => knob("keepResidentBlocks", v)} />
          <KnobSlider label="GPU blocks · refine pass" hint="Fewer = less VRAM in the 1536×896 pass, slightly slower. -1 = same as above." value={value.knobs.keepResidentBlocksStage2} min={-1} max={48} step={1} profileValue={PROFILE_D_KNOBS.keepResidentBlocksStage2} format={blocks} onChange={(v) => knob("keepResidentBlocksStage2", v)} />
        </div>
        <div className={css.foot}>
          <p className={s.hint}>Reset restores every setting in this panel. Seed lives under Length and seed.</p>
          <button type="button" className={s.button.ghost} aria-disabled={pristine} onClick={pristine ? undefined : () => onChange(RECIPE_RESET)}>
            <Icon name="restart_alt" />
            Reset to recommended
          </button>
        </div>
      </div>
    </section>
  );
}
