import { useId, useState } from "react";
import type { CachePolicy, OutputFormat } from "../../../services/types";
import { isValidTemperature } from "../../../services/generation_validation";
import * as css from "./generation_settings_panel.css";

interface Props {
  outputFormat: OutputFormat;
  onOutputFormatChange: (next: OutputFormat) => void;
  speedFactor: number;
  onSpeedFactorChange: (next: number) => void;
  cachePolicy: CachePolicy;
  onCachePolicyChange: (next: CachePolicy) => void;
  generation: Record<string, unknown>;
  onGenerationChange: (next: Record<string, unknown>) => void;
  experimentalModel?: boolean;
  phraseRendering?: boolean;
  /** Storyboard lines carry their own seeds, so this one does not apply to them. */
  hasLineSeeds?: boolean;
}

const CACHE_POLICIES: readonly { id: CachePolicy; label: string; help: string }[] = [
  {
    id: "use_cache",
    label: "Use cache",
    help: "Read hits, write misses. Fastest on re-runs.",
  },
  {
    id: "force_regenerate",
    label: "Force regenerate",
    help: "Always synthesize; still writes to cache.",
  },
  {
    id: "read_only_cache",
    label: "Read-only cache",
    help: "Read hits, synthesize misses without writing back.",
  },
];

const FORMATS: readonly OutputFormat[] = ["mp3", "wav", "flac"];

const SPEED_MIN = 0.5;
const SPEED_MAX = 2.0;
const SPEED_STEP = 0.05;

const TEMPERATURE_DEFAULT = 0.8;
const TOP_P_DEFAULT = 0.8;
const SEED_DEFAULT = 42;

const CHUNK_TOKENS_DEFAULT = 80;
const CHUNK_TOKENS_STEP = 1;
const CHUNK_TOKENS_HELP =
  "Text token budget per phrase (40–120). Shorter phrases reduce peak memory; " +
  "the complete Storyboard segment remains one audio clip.";

const CHANNELS_HELP =
  "The voice is mono. Stereo writes a dual-mono file (identical L/R) — twice " +
  "the size, no extra audio — only for tools that reject mono input.";

function readNumber(generation: Record<string, unknown>, key: string, fallback: number): number {
  const raw = generation[key];
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  if (typeof raw === "string") {
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

export function GenerationSettingsPanel({
  outputFormat,
  onOutputFormatChange,
  speedFactor,
  onSpeedFactorChange,
  cachePolicy,
  onCachePolicyChange,
  generation,
  onGenerationChange,
  experimentalModel = false,
  phraseRendering = generation.speech_render_policy === "phrases-v1",
  hasLineSeeds = false,
}: Props): JSX.Element {
  const formatId = useId();
  const speedId = useId();
  const tempId = useId();
  const topPId = useId();
  const seedId = useId();
  const chunkId = useId();
  const channelsId = useId();
  const beamsId = useId();
  const languageId = useId();
  const [beamsError, setBeamsError] = useState<string | null>(null);

  const update = (key: string, value: number): void => {
    onGenerationChange({ ...generation, [key]: value });
  };

  const seedMode: "fixed" | "random" =
    generation["seed"] === undefined || generation["seed"] === null ? "random" : "fixed";

  const setSeedMode = (mode: "fixed" | "random"): void => {
    if (mode === seedMode) return;
    if (mode === "random") {
      const next = { ...generation };
      delete next["seed"];
      onGenerationChange(next);
    } else {
      const lastFixed = readNumber(generation, "seed", SEED_DEFAULT);
      onGenerationChange({ ...generation, seed: lastFixed });
    }
  };

  const activePolicy =
    CACHE_POLICIES.find((p) => p.id === cachePolicy) ?? CACHE_POLICIES[0]!;
  const speedPct = ((speedFactor - SPEED_MIN) / (SPEED_MAX - SPEED_MIN)) * 100;
  const temperature = generation.temperature === undefined ? TEMPERATURE_DEFAULT : generation.temperature;
  const invalidTemperature = !isValidTemperature(temperature);
  const topP = readNumber(generation, "top_p", TOP_P_DEFAULT);
  const seed = readNumber(generation, "seed", SEED_DEFAULT);
  const chunkTokens = readNumber(
    generation,
    "max_text_tokens_per_segment",
    CHUNK_TOKENS_DEFAULT,
  );
  const isStereo = readNumber(generation, "output_channels", 1) >= 2;
  const beams = readNumber(generation, "num_beams", 10);
  const invalidBeams = (generation.num_beams !== undefined && typeof generation.num_beams !== "number")
    || !Number.isInteger(beams) || beams < 5 || beams > 10;
  const invalidChunk = phraseRendering && (
    (generation.max_text_tokens_per_segment !== undefined && typeof generation.max_text_tokens_per_segment !== "number")
    || !Number.isInteger(chunkTokens) || chunkTokens < 40 || chunkTokens > 120);
  const chunkMin = phraseRendering ? 40 : 1;
  const chunkMax = phraseRendering ? 120 : 800;
  const chunkHelp = phraseRendering ? CHUNK_TOKENS_HELP
    : "Max text tokens synthesized per chunk. Larger chunks mean fewer splits, but can hit the audio cap.";

  const setStereo = (stereo: boolean): void => {
    if (stereo === isStereo) return;
    if (stereo) {
      onGenerationChange({ ...generation, output_channels: 2 });
    } else {
      const next = { ...generation };
      delete next["output_channels"];
      onGenerationChange(next);
    }
  };

  return (
    <div className={css.root}>
      <div className={css.row}>
        <label htmlFor={beamsId} className={css.label}>Beams</label>
        <div className={css.control}>
          <select id={beamsId} className={css.select} value={invalidBeams ? "invalid" : beams}
            aria-invalid={invalidBeams}
            aria-describedby={beamsError ? `${beamsId}-error` : undefined}
            onChange={(event) => {
              const value = Number(event.currentTarget.value);
              if (!Number.isInteger(value) || value < 5 || value > 10) {
                setBeamsError("Choose a whole number from 5 to 10.");
                return;
              }
              setBeamsError(null);
              update("num_beams", value);
            }}>
            {invalidBeams && <option value="invalid" disabled>{String(generation.num_beams ?? beams)} (choose 5–10)</option>}
            {[5, 6, 7, 8, 9, 10].map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
          <span className={css.helpText}>More beams use more memory.</span>
        </div>
      </div>
      {beamsError && <p id={`${beamsId}-error`} role="alert">{beamsError}</p>}
      {(invalidBeams || invalidChunk) && <p role="alert">Update the saved settings before generating: beams must be 5–10{phraseRendering ? " and phrase chunk size must be 40–120" : ""}.</p>}
      {experimentalModel && <div className={css.row}>
        <label htmlFor={languageId} className={css.label}>Language</label>
        <select id={languageId} className={css.select} value={String(generation.lang ?? "EN")}
          onChange={(event) => onGenerationChange({ ...generation, lang: event.currentTarget.value })}>
          <option value="EN">English</option>
          <option value="ZH">Chinese</option>
          <option value="JA">Japanese</option>
          <option value="ES">Spanish</option>
        </select>
      </div>}
      <div className={css.row}>
        <label htmlFor={formatId} className={css.label}>
          Format
        </label>
        <div className={css.control}>
          <select
            id={formatId}
            className={css.select}
            value={outputFormat}
            onChange={(e) => onOutputFormatChange(e.currentTarget.value as OutputFormat)}
          >
            {FORMATS.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={css.row}>
        <label htmlFor={speedId} className={css.label}>
          Speed
        </label>
        <div className={`${css.control} ${css.speedRow}`}>
          <input
            id={speedId}
            type="range"
            className={css.range}
            min={SPEED_MIN}
            max={SPEED_MAX}
            step={SPEED_STEP}
            value={speedFactor}
            style={{ ["--range-pct" as string]: `${speedPct}%` }}
            onChange={(e) => onSpeedFactorChange(Number(e.currentTarget.value))}
            aria-valuemin={SPEED_MIN}
            aria-valuemax={SPEED_MAX}
            aria-valuenow={speedFactor}
          />
          <span className={css.speedValue}>{speedFactor.toFixed(2)}×</span>
        </div>
      </div>

      <div className={css.rowStacked} role="radiogroup" aria-label="Cache policy">
        <span className={css.label}>Cache</span>
        <div className={css.cacheRow}>
          {CACHE_POLICIES.map((p) => (
            <button
              key={p.id}
              type="button"
              role="radio"
              aria-checked={cachePolicy === p.id}
              className={css.cacheBtn}
              onClick={() => onCachePolicyChange(p.id)}
              title={p.help}
            >
              {p.label}
            </button>
          ))}
        </div>
        <p className={css.helpText} aria-live="polite">
          {activePolicy.help}
        </p>
      </div>

      <div className={css.divider} aria-hidden="true" />

      <div className={css.row}>
        <label htmlFor={tempId} className={css.label}>
          Temperature
        </label>
        <div className={css.control}>
          <input
            id={tempId}
            type="number"
            className={css.numberInput}
            min={0}
            step="any"
            value={typeof temperature === "string" || isValidTemperature(temperature) ? temperature
              : typeof temperature === "number" && Number.isFinite(temperature) ? temperature : ""}
            aria-invalid={invalidTemperature}
            aria-describedby={invalidTemperature ? `${tempId}-error` : undefined}
            onChange={(e) => {
              const raw = e.currentTarget.value;
              onGenerationChange({ ...generation, temperature: raw === "" ? "" : Number(raw) });
            }}
          />
          {invalidTemperature && <span id={`${tempId}-error`} className={css.helpText} role="alert">
            Enter a finite temperature greater than 0 before generating.
          </span>}
        </div>
      </div>

      <div className={css.row}>
        <label htmlFor={topPId} className={css.label}>
          Top-p
        </label>
        <div className={css.control}>
          <input
            id={topPId}
            type="number"
            className={css.numberInput}
            min={0}
            max={1}
            step={0.05}
            value={topP}
            onChange={(e) => update("top_p", Number(e.currentTarget.value))}
          />
        </div>
      </div>

      <div className={css.row}>
        <label htmlFor={chunkId} className={css.label} title={chunkHelp}>
          Chunk size
        </label>
        <div className={css.control}>
          <input
            id={chunkId}
            type="number"
            className={css.numberInput}
            min={chunkMin}
            max={chunkMax}
            step={CHUNK_TOKENS_STEP}
            value={chunkTokens}
            aria-invalid={invalidChunk}
            title={chunkHelp}
            onChange={(e) => {
              const raw = Number(e.currentTarget.value);
              if (!Number.isFinite(raw)) return;
              update(
                "max_text_tokens_per_segment",
                Math.min(chunkMax, Math.max(chunkMin, Math.trunc(raw))),
              );
            }}
          />
        </div>
      </div>

      <div className={css.row}>
        <span className={css.label} id={`${channelsId}-label`} title={CHANNELS_HELP}>
          Channels
        </span>
        <div
          className={`${css.control} ${css.seedRow}`}
          role="radiogroup"
          aria-labelledby={`${channelsId}-label`}
        >
          <button
            type="button"
            role="radio"
            aria-checked={!isStereo}
            className={`${css.seedModeBtn} ${!isStereo ? css.seedModeBtnActive : ""}`}
            onClick={() => setStereo(false)}
          >
            Mono
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={isStereo}
            className={`${css.seedModeBtn} ${isStereo ? css.seedModeBtnActive : ""}`}
            onClick={() => setStereo(true)}
            title={CHANNELS_HELP}
          >
            Stereo
          </button>
        </div>
      </div>

      <div className={css.row}>
        <span className={css.label} id={`${seedId}-label`}>
          Seed
        </span>
        <div
          className={`${css.control} ${css.seedRow}`}
          role="radiogroup"
          aria-labelledby={`${seedId}-label`}
        >
          <button
            type="button"
            role="radio"
            aria-checked={seedMode === "fixed"}
            className={`${css.seedModeBtn} ${
              seedMode === "fixed" ? css.seedModeBtnActive : ""
            }`}
            onClick={() => setSeedMode("fixed")}
          >
            Fixed
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={seedMode === "random"}
            className={`${css.seedModeBtn} ${
              seedMode === "random" ? css.seedModeBtnActive : ""
            }`}
            onClick={() => setSeedMode("random")}
            title="A fresh seed is rolled for every run — output varies"
          >
            Random
          </button>
          {seedMode === "fixed" ? (
            <input
              id={seedId}
              type="number"
              className={css.numberInput}
              step={1}
              value={seed}
              onChange={(e) => update("seed", Math.trunc(Number(e.currentTarget.value)))}
              aria-label="Fixed seed value"
            />
          ) : (
            <span className={css.seedRandomHint} aria-live="polite">
              auto · rolls each run
            </span>
          )}
          {hasLineSeeds && (
            <span className={css.seedRandomHint}>Storyboard lines keep their own seed</span>
          )}
        </div>
      </div>
    </div>
  );
}
