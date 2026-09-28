import { type ReactElement, useId, useState } from "react";
import {
  DEFAULT_STUDIO_STATE,
  type Ltx25Knobs,
  PROFILE_D_ID,
  PROFILE_D_KNOBS,
  type Sampler,
  type SeamMode,
  type StudioState,
} from "../domain";
import * as s from "../studio.css";
import * as css from "./advanced.css";
import { KnobSlider } from "./KnobSlider";
import { Icon, Segmented, Toggle } from "./primitives";

type AdvancedFields = Pick<StudioState, "presetId" | "seed" | "negativePrompt" | "seamMode" | "colorLock" | "knobs">;

interface AdvancedSectionProps {
  value: AdvancedFields;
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

const MAX_SEED = 2 ** 31 - 1;
const two = (v: number): string => v.toFixed(2);
const blocks = (v: number): string => (v < 0 ? "all" : String(v));

export function isProfileD(v: AdvancedFields): boolean {
  const knobKeys = Object.keys(PROFILE_D_KNOBS) as (keyof Ltx25Knobs)[];
  return (
    v.presetId === PROFILE_D_ID &&
    v.seamMode === DEFAULT_STUDIO_STATE.seamMode &&
    v.colorLock === DEFAULT_STUDIO_STATE.colorLock &&
    knobKeys.every((k) => v.knobs[k] === PROFILE_D_KNOBS[k])
  );
}

export function AdvancedSection({ value, onChange }: AdvancedSectionProps): ReactElement {
  const regionId = useId();
  const seedId = useId();
  const negId = useId();
  const [open, setOpen] = useState(false);
  const pristine = isProfileD(value);
  const knob = <K extends keyof Ltx25Knobs>(key: K, next: Ltx25Knobs[K]): void =>
    onChange({ knobs: { ...value.knobs, [key]: next } });

  return (
    <section className={css.shell} aria-label="Advanced settings">
      <button
        type="button"
        className={css.head}
        aria-expanded={open}
        aria-controls={regionId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={s.stepIndex} aria-hidden="true">
          05
        </span>
        <span className={css.headTitle}>Advanced</span>
        <span className={s.chip}>
          <span className={s.dot[pristine ? "ok" : "warn"]} aria-hidden="true" />
          {pristine ? "profile D" : "modified"}
        </span>
        <Icon name={open ? "expand_less" : "expand_more"} />
      </button>
      <div id={regionId} className={css.body} hidden={!open}>
        <div className={css.presetRow}>
          <div className={s.field}>
            <span className={s.label}>Preset</span>
            <span className={`${s.mono} ${css.preset}`}>
              <Icon name="lock" />
              {PROFILE_D_ID}
            </span>
          </div>
          <div className={s.field}>
            <label className={s.label} htmlFor={seedId}>
              Seed
            </label>
            <div className={s.row}>
              <input
                id={seedId}
                className={`${s.monoInput} ${css.seed}`}
                type="number"
                min={0}
                max={MAX_SEED}
                value={value.seed}
                onChange={(e) => {
                  const next = Math.trunc(Number(e.target.value));
                  if (e.target.value !== "" && Number.isFinite(next) && next >= 0 && next <= MAX_SEED) onChange({ seed: next });
                }}
              />
              <button
                type="button"
                className={s.button.icon}
                aria-label="Randomize seed"
                onClick={() => onChange({ seed: Math.floor(Math.random() * MAX_SEED) })}
              >
                <Icon name="casino" />
              </button>
            </div>
          </div>
        </div>
        <div className={s.field}>
          <label className={s.label} htmlFor={negId}>
            Negative prompt
          </label>
          <input
            id={negId}
            className={s.input}
            value={value.negativePrompt}
            placeholder="Profile D runs at guidance 1.0 with no negative prompt"
            onChange={(e) => onChange({ negativePrompt: e.target.value })}
          />
        </div>
        <div className={css.pair}>
          <div className={s.field}>
            <span className={s.label}>Segment seam</span>
            <Segmented label="Segment seam" options={SEAMS} value={value.seamMode} onChange={(seamMode) => onChange({ seamMode })} />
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
          <KnobSlider label="Keyframe strength" value={value.knobs.keyframeStrength} min={0} max={1} step={0.05} profileValue={PROFILE_D_KNOBS.keyframeStrength} format={two} onChange={(v) => knob("keyframeStrength", v)} />
          <KnobSlider label="Reference strength" value={value.knobs.referenceStrength} min={0} max={1} step={0.05} profileValue={PROFILE_D_KNOBS.referenceStrength} format={two} onChange={(v) => knob("referenceStrength", v)} />
          <KnobSlider label="Still span frames" value={value.knobs.stillSpanFrames} min={0} max={16} step={1} profileValue={PROFILE_D_KNOBS.stillSpanFrames} onChange={(v) => knob("stillSpanFrames", v)} />
          <KnobSlider label="Eta" value={value.knobs.eta} min={0} max={2} step={0.05} profileValue={PROFILE_D_KNOBS.eta} format={two} onChange={(v) => knob("eta", v)} />
          <KnobSlider label="Noise scale" value={value.knobs.sNoise} min={0} max={2} step={0.05} profileValue={PROFILE_D_KNOBS.sNoise} format={two} onChange={(v) => knob("sNoise", v)} />
          <KnobSlider label="Resident blocks" value={value.knobs.keepResidentBlocks} min={-1} max={48} step={1} profileValue={PROFILE_D_KNOBS.keepResidentBlocks} format={blocks} onChange={(v) => knob("keepResidentBlocks", v)} />
        </div>
        <div className={css.foot}>
          <p className={s.hint}>Resident blocks change VRAM placement only; output stays byte-identical.</p>
          <button
            type="button"
            className={s.button.ghost}
            disabled={pristine && value.seed === DEFAULT_STUDIO_STATE.seed}
            onClick={() =>
              onChange({
                presetId: PROFILE_D_ID,
                knobs: PROFILE_D_KNOBS,
                seed: DEFAULT_STUDIO_STATE.seed,
                seamMode: DEFAULT_STUDIO_STATE.seamMode,
                colorLock: DEFAULT_STUDIO_STATE.colorLock,
              })
            }
          >
            <Icon name="restart_alt" />
            Reset to profile D
          </button>
        </div>
      </div>
    </section>
  );
}
