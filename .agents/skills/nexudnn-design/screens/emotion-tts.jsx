/* eslint-disable no-undef */
/* Emotion TTS — Dialogue Batch
   ─────────────────────────────────────────────────────────────────────
   Composed from app primitives (PageHero, Section, .input-recess, .seg,
   .module-icon, .preview-card, .bar, .tool-pill, .diag-block, .pill).
   Screen-specific atoms (.etts-*) cover the radar chart, character
   mapping editor, dialogue parser, and waveform. */

const { useState: eUseState, useRef: eUseRef, useCallback: eUseCallback,
        useMemo: eUseMemo, useEffect: eUseEffect } = React;

// ── deterministic pseudo-random ─────────────────────────────────────
function ettsBars(seed, n, intensity) {
  const out = new Array(n);
  let x = seed;
  for (let i = 0; i < n; i++) {
    x = (x * 9301 + 49297) % 233280;
    const r = x / 233280;
    const env = Math.min(1, i / 10, (n - i) / 10);
    out[i] = Math.max(0.06, env * (0.22 + r * 0.78) * intensity);
  }
  return out;
}

// ── 8-axis emotion vector ───────────────────────────────────────────
const ETTS_AXES = [
  // ordered clockwise from top
  { key: "happy",       label: "happy",       angle: -90 },
  { key: "angry",       label: "angry",       angle: -45 },
  { key: "sad",         label: "sad",         angle:   0 },
  { key: "afraid",      label: "afraid",      angle:  45 },
  { key: "disgusted",   label: "disgusted",   angle:  90 },
  { key: "melancholic", label: "melancholic", angle: 135 },
  { key: "surprised",   label: "surprised",   angle: 180 },
  { key: "calm",        label: "calm",        angle: -135 },
];
const ZERO_VEC = ETTS_AXES.reduce((a, x) => (a[x.key] = 0, a), {});

// ── built-in + sample-saved emotion presets ─────────────────────────
const ETTS_PRESETS = [
  // built-in
  { id: "p-neutral",   name: "Neutral",        kind: "builtin",
    vec: { ...ZERO_VEC, calm: 0.30 } },
  { id: "p-warm",      name: "Warm Narrative", kind: "builtin",
    vec: { ...ZERO_VEC, happy: 0.45, calm: 0.55 } },
  { id: "p-thriller",  name: "Thriller",       kind: "builtin",
    vec: { ...ZERO_VEC, afraid: 0.62, surprised: 0.38, angry: 0.22 } },
  { id: "p-grief",     name: "Grief",          kind: "builtin",
    vec: { ...ZERO_VEC, sad: 0.78, melancholic: 0.62 } },
  // user-saved
  { id: "p-friendly",  name: "Friendly Teen",  kind: "custom",  author: "you",  ago: "2h",
    vec: { ...ZERO_VEC, happy: 0.72, surprised: 0.32, calm: 0.18 } },
  { id: "p-villain",   name: "Soft Villain",   kind: "custom",  author: "you",  ago: "yesterday",
    vec: { ...ZERO_VEC, angry: 0.55, disgusted: 0.42, calm: 0.30 } },
  { id: "p-bittersweet",name:"Bittersweet",    kind: "custom",  author: "you",  ago: "3d",
    vec: { ...ZERO_VEC, happy: 0.38, melancholic: 0.58, sad: 0.22 } },
];

// ── character library: speaker → reference audio ────────────────────
const ETTS_REF_LIB = [
  { id: "ref-elena",    name: "elena_session_03.wav",  meta: "0:42 · 48 kHz · stereo", seed: 421, hue: "secondary" },
  { id: "ref-graphite", name: "graphite_take_a.flac",  meta: "1:12 · 44.1 kHz · mono", seed: 117, hue: "primary"   },
  { id: "ref-koto",     name: "koto_jp_master.wav",    meta: "0:54 · 48 kHz · stereo", seed: 803, hue: "primary"   },
  { id: "ref-narrator", name: "narrator_low_pass.mp3", meta: "1:34 · 44.1 kHz · mono", seed: 219, hue: "tertiary"  },
];

// preset built-in voices (no reference audio needed)
const ETTS_PRESET_VOICES = [
  { id: "preset-aurora",   name: "Aurora",   sub: "EN · F · warm" },
  { id: "preset-graphite", name: "Graphite", sub: "EN · M · gravelly" },
  { id: "preset-meridian", name: "Meridian", sub: "EN · NB · airy" },
];

// ── sample dialogue script ──────────────────────────────────────────
const SAMPLE_SCRIPT = `[Bob] Hey there. Did you see what landed on staging last night?
[Alice] Hello — yeah, I saw it just before I logged off.
[Bob|emotion_vector:happy=0.72,surprised=0.32] Honestly, I'm impressed it shipped at all.
[Alice|qwen:Friendly teen, slightly skeptical] I mean... it's nice, but did anyone actually test the rollback?
[Narrator|preset:Bittersweet] Two hours later, the dashboard turned red.
[Bob] We never test the rollback.`;

// ── dialogue parser: script -> structured lines ────────────────────
function parseDialogue(text) {
  const lines = [];
  // split on newlines, but allow blank lines between blocks
  const raw = text.split(/\n/);
  let idx = 0;
  for (const r of raw) {
    const m = r.match(/^\s*\[([^\]|]+)(?:\|([^\]]+))?\]\s*(.*)$/);
    if (!m) {
      if (r.trim() === "") continue;
      lines.push({ idx: ++idx, character: null, override: null, text: r.trim() });
      continue;
    }
    lines.push({
      idx: ++idx,
      character: m[1].trim(),
      override: m[2] ? m[2].trim() : null,
      text: m[3].trim(),
    });
  }
  return lines;
}

// derive unique characters from parsed lines
function uniqueCharacters(lines) {
  const seen = new Map();
  for (const l of lines) {
    if (!l.character) continue;
    if (!seen.has(l.character)) {
      seen.set(l.character, { name: l.character, count: 0 });
    }
    seen.get(l.character).count += 1;
  }
  return [...seen.values()];
}

// classify the override snippet
function overrideKind(s) {
  if (!s) return null;
  if (s.startsWith("emotion_vector:")) return { kind: "vector", label: "VECTOR" };
  if (s.startsWith("qwen:"))           return { kind: "qwen",   label: "QWEN" };
  if (s.startsWith("preset:"))         return { kind: "preset", label: "PRESET" };
  if (s.startsWith("audio:"))          return { kind: "audio",  label: "AUDIO" };
  return { kind: "raw", label: "OVERRIDE" };
}

// ═══════════════════════════════════════════════════════════════════
//  RADAR CHART — interactive 8-axis emotion editor
// ═══════════════════════════════════════════════════════════════════
function EttsRadar({ vec, onChange, size = 280 }) {
  const ref = eUseRef(null);
  const cx = size / 2, cy = size / 2;
  const rMax = (size / 2) - 36;  // leave room for labels
  const rings = 4;

  const axisPoint = (axis, v) => {
    const rad = (axis.angle * Math.PI) / 180;
    return [cx + Math.cos(rad) * rMax * v, cy + Math.sin(rad) * rMax * v];
  };
  const labelPoint = (axis) => {
    const rad = (axis.angle * Math.PI) / 180;
    const r = rMax + 18;
    return [cx + Math.cos(rad) * r, cy + Math.sin(rad) * r];
  };

  // polygon for current vector
  const polyPoints = ETTS_AXES.map(a => axisPoint(a, vec[a.key] ?? 0).join(",")).join(" ");

  // drag handler — find nearest axis, project onto it
  const setFromEvent = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * size;
    const py = ((e.clientY - rect.top) / rect.height) * size;
    const dx = px - cx, dy = py - cy;
    const distFromCenter = Math.sqrt(dx * dx + dy * dy);
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

    // find closest axis by angular distance
    let best = ETTS_AXES[0], bestDelta = 999;
    for (const a of ETTS_AXES) {
      const d = Math.abs(((a.angle - angleDeg + 540) % 360) - 180);
      if (d < bestDelta) { bestDelta = d; best = a; }
    }
    if (bestDelta > 22) return;  // outside influence cone of any axis
    const next = Math.max(0, Math.min(1, distFromCenter / rMax));
    onChange({ ...vec, [best.key]: parseFloat(next.toFixed(2)) });
  };

  const onDown = (e) => {
    setFromEvent(e);
    const move = (ev) => setFromEvent(ev);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <svg className="etts-radar" ref={ref}
         width={size} height={size}
         viewBox={`0 0 ${size} ${size}`}
         onPointerDown={onDown}>
      {/* concentric polygons (web rings) */}
      {Array.from({ length: rings }).map((_, i) => {
        const t = (i + 1) / rings;
        const pts = ETTS_AXES.map(a => axisPoint(a, t).join(",")).join(" ");
        return <polygon key={i} className="etts-radar__ring" points={pts} />;
      })}
      {/* spokes */}
      {ETTS_AXES.map((a, i) => {
        const [x, y] = axisPoint(a, 1);
        return <line key={i} className="etts-radar__spoke"
                     x1={cx} y1={cy} x2={x} y2={y} />;
      })}
      {/* filled vector polygon */}
      <polygon className="etts-radar__poly" points={polyPoints} />
      {/* axis dots (handles) */}
      {ETTS_AXES.map((a, i) => {
        const v = vec[a.key] ?? 0;
        const [x, y] = axisPoint(a, v);
        return (
          <g key={i} className={`etts-radar__node ${v > 0.05 ? "is-on" : ""}`}>
            <circle cx={x} cy={y} r={5} />
          </g>
        );
      })}
      {/* axis labels */}
      {ETTS_AXES.map((a, i) => {
        const [x, y] = labelPoint(a);
        const v = vec[a.key] ?? 0;
        let anchor = "middle";
        if (a.angle > -80 && a.angle < 80) anchor = "start";
        if (a.angle > 100 || a.angle < -100) anchor = "end";
        return (
          <text key={i} x={x} y={y}
                className={`etts-radar__label ${v > 0.05 ? "is-on" : ""}`}
                textAnchor={anchor}
                dominantBaseline="middle">
            {a.label}
          </text>
        );
      })}
    </svg>
  );
}

// ── Slider primitive (matches existing .slider) ────────────────────
function EttsSlider({ label, value, min = 0, max = 1, step = 0.01, format, manual, onChange }) {
  const ref = eUseRef(null);
  const drag = eUseRef(false);
  const setFromEvent = (e) => {
    const r = ref.current.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    const raw = min + t * (max - min);
    const snapped = Math.round(raw / step) * step;
    onChange(parseFloat(snapped.toFixed(3)));
  };
  const onDown = (e) => {
    drag.current = true;
    setFromEvent(e);
    const move = (ev) => { if (drag.current) setFromEvent(ev); };
    const up = () => {
      drag.current = false;
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="form-row">
      <label className="form-label">
        <span>{label}</span>
        <span className={`mono ${manual ? "" : "accent-text"}`}
              style={manual ? { color: "var(--tertiary)" } : null}>
          {format ? format(value) : value.toFixed(2)}
        </span>
      </label>
      <div className="slider" ref={ref} onPointerDown={onDown} style={{ cursor: "pointer" }}>
        <div className="slider__track">
          <div className="slider__fill"
               style={{ width: `${pct}%`,
                        background: manual ? "var(--tertiary)" : null }} />
        </div>
        <div className="slider__thumb"
             style={{ left: `${pct}%`,
                      boxShadow: manual ? "0 0 0 3px color-mix(in oklch, var(--tertiary) 30%, transparent)" : null }} />
      </div>
    </div>
  );
}

// ── Waveform ────────────────────────────────────────────────────────
function EttsWaveform({ seed, intensity, playing, onTogglePlay }) {
  const bars = eUseMemo(() => ettsBars(seed, 128, 0.5 + intensity * 0.6), [seed, intensity]);
  const [playhead, setPlayhead] = eUseState(0.42);
  const setFromEvent = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    setPlayhead(t);
  };
  const total = 3.4;
  const loopStart = 0.30, loopEnd = 0.74;
  const fmt = (s) => `0:0${Math.floor(s)}.${Math.floor((s * 10) % 10)}`;

  return (
    <div className="etts-wave">
      <div className="etts-wave__head">
        <span className="chip live"><span className="chip-dot pulse" />T-039</span>
        <span className="muted-mono">22.05 kHz · 16-bit</span>
        <span style={{ flex: 1 }} />
        <span className="muted-mono">{fmt(playhead * total)} / {fmt(total)}</span>
      </div>

      <div className="etts-wave__canvas" onPointerDown={setFromEvent}>
        <div className="etts-wave__loop"
             style={{ left: `${loopStart * 100}%`, right: `${(1 - loopEnd) * 100}%` }} />
        <div className="etts-wave__bars">
          {bars.map((b, i) => {
            const t = i / bars.length;
            const inLoop = t >= loopStart && t <= loopEnd;
            const past = t <= playhead;
            return (
              <span key={i}
                    className={`etts-wave__bar ${inLoop ? "loop" : ""} ${past ? "past" : ""}`}
                    style={{ height: `${Math.max(8, b * 100)}%` }} />
            );
          })}
        </div>
        <div className="etts-wave__playhead" style={{ left: `${playhead * 100}%` }} />
        <div className="etts-wave__ruler">
          {[0, 1, 2, 3].map(s => (
            <span key={s} className="etts-wave__tick" style={{ left: `${(s / total) * 100}%` }}>
              <i /><b className="mono">{s}s</b>
            </span>
          ))}
        </div>
      </div>

      <div className="etts-wave__transport">
        <button className="icon-btn" title="Previous"><span className="material-symbols-outlined">skip_previous</span></button>
        <button className="icon-btn" title="Rewind"><span className="material-symbols-outlined">replay_10</span></button>
        <button className="etts-wave__play" onClick={onTogglePlay} title={playing ? "Pause" : "Play"}>
          <span className="material-symbols-outlined">{playing ? "pause" : "play_arrow"}</span>
        </button>
        <button className="icon-btn" title="Loop"><span className="material-symbols-outlined">repeat</span></button>
        <button className="icon-btn" title="Next"><span className="material-symbols-outlined">skip_next</span></button>
        <span style={{ flex: 1 }} />
        <span className="muted-mono">loop <span className="accent-text">{((loopEnd - loopStart) * total).toFixed(1)}s</span></span>
        <button className="btn btn-secondary" style={{ height: 32 }}>
          <span className="material-symbols-outlined">file_download</span>WAV
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  Highlighted dialogue script editor
// ═══════════════════════════════════════════════════════════════════
function EttsScriptEditor({ value, onChange, characterColors }) {
  // Build a syntax-highlighted overlay that mirrors the textarea
  // (read-only ghost layer behind the textarea).
  const highlighted = eUseMemo(() => {
    const out = [];
    const lines = value.split("\n");
    lines.forEach((line, li) => {
      const m = line.match(/^(\s*)\[([^\]|]+)(\|[^\]]+)?\](.*)$/);
      if (!m) {
        out.push(<span key={li}>{line}{"\n"}</span>);
        return;
      }
      const [, lead, char, ovr, rest] = m;
      const color = characterColors[char.trim()] || "var(--on-surface-variant)";
      out.push(
        <span key={li}>
          {lead}
          <span className="etts-tok etts-tok--bracket">[</span>
          <span className="etts-tok etts-tok--char" style={{ color, borderColor: color }}>{char}</span>
          {ovr && <span className="etts-tok etts-tok--ovr">{ovr}</span>}
          <span className="etts-tok etts-tok--bracket">]</span>
          <span className="etts-tok etts-tok--text">{rest}</span>
          {"\n"}
        </span>
      );
    });
    return out;
  }, [value, characterColors]);

  return (
    <div className="etts-script">
      <pre className="etts-script__ghost" aria-hidden="true">{highlighted}</pre>
      <textarea className="etts-script__input"
                spellCheck={false}
                value={value}
                onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
//  EMOTION TTS SCREEN
// ═══════════════════════════════════════════════════════════════════
function ScreenEmotionTTS({ bare = false } = {}) {
  const [script, setScript]       = eUseState(SAMPLE_SCRIPT);
  const [mode, setMode]           = eUseState("vector"); // none | audio | vector | qwen
  const [vec, setVec]             = eUseState({ ...ZERO_VEC, happy: 0.62, surprised: 0.34, calm: 0.18 });
  const [alpha, setAlpha]         = eUseState(1.0);
  const [qwenPrompt, setQwenPrompt] = eUseState("");
  const [activePreset, setActivePreset] = eUseState(null);
  const [presets, setPresets]     = eUseState(ETTS_PRESETS);
  const [newPresetName, setNewPresetName] = eUseState("");
  const [intensity, setIntensity] = eUseState(0.74);
  const [speed, setSpeed]         = eUseState(1.00);
  const [pitch, setPitch]         = eUseState(0);
  const [seed, setSeed]           = eUseState(8137);
  const [playing, setPlaying]     = eUseState(false);

  // unified voice library — uploaded refs + presets, edited/managed in Section 02
  const [voiceLib, setVoiceLib] = eUseState(() => [
    ...ETTS_REF_LIB.map(v => ({ ...v, kind: "ref",    uploadedAt: "today" })),
    ...ETTS_PRESET_VOICES.map(v => ({ ...v, kind: "preset", uploadedAt: "built-in" })),
  ]);
  const [voicePlayingId, setVoicePlayingId] = eUseState(null);
  const [voiceFilter, setVoiceFilter]       = eUseState("all"); // all | ref | preset
  const [voiceQuery, setVoiceQuery]         = eUseState("");
  const [renamingId, setRenamingId]         = eUseState(null);
  const [renameDraft, setRenameDraft]       = eUseState("");
  const [globalVoiceMenuOpen, setGlobalVoiceMenuOpen] = eUseState(false);
  const [dragOver, setDragOver]             = eUseState(false);

  // quick mode — bypass character mapping, use one voice for the whole text
  const [quickMode, setQuickMode]           = eUseState(false);
  const [quickVoiceId, setQuickVoiceId]     = eUseState("ref-graphite");
  const [quickPickerOpen, setQuickPickerOpen] = eUseState(false);
  const [quickText, setQuickText]           = eUseState(
    "Welcome back. Today's brief is short — three updates, one risk, and a request for your sign-off before five o'clock."
  );

  // dialogue parsing
  const lines = eUseMemo(() => parseDialogue(script), [script]);
  const characters = eUseMemo(() => uniqueCharacters(lines), [lines]);

  // character → reference-audio mapping
  const [charMap, setCharMap] = eUseState({
    Bob:      { kind: "ref",    refId: "ref-graphite" },
    Alice:    { kind: "ref",    refId: "ref-elena" },
    Narrator: { kind: "preset", voiceId: "preset-meridian" },
  });
  const [activeCharId, setActiveCharId] = eUseState("Bob");

  // assign deterministic colors to characters
  const characterColors = eUseMemo(() => {
    const palette = ["#ba9eff", "#9093ff", "#ff8439", "#22c55e", "#ffd34a", "#ff7aa8"];
    const out = {};
    characters.forEach((c, i) => { out[c.name] = palette[i % palette.length]; });
    return out;
  }, [characters]);

  // applying a preset to the radar
  const applyPreset = (p) => {
    setVec({ ...p.vec });
    setActivePreset(p.id);
    setMode("vector");
  };
  const onRadarChange = (next) => {
    setVec(next);
    setActivePreset(null);
  };
  // Top axes (>= 0.05), sorted high → low
  const topAxes = ETTS_AXES
    .map(a => ({ ...a, v: vec[a.key] ?? 0 }))
    .filter(a => a.v >= 0.05)
    .sort((a, b) => b.v - a.v);
  // Auto-suggested preset name from top 1–2 axes
  const suggestedName = topAxes.length === 0
    ? ""
    : topAxes.length === 1
      ? topAxes[0].label.charAt(0).toUpperCase() + topAxes[0].label.slice(1)
      : `${topAxes[0].label.charAt(0).toUpperCase()}${topAxes[0].label.slice(1)} + ${topAxes[1].label}`;
  const effectiveName = newPresetName.trim() || suggestedName;
  const canSavePreset = effectiveName.length > 0 && topAxes.length > 0;

  const savePreset = () => {
    if (!canSavePreset) return;
    const id = `p-u-${Date.now()}`;
    const p = { id, name: effectiveName, kind: "custom", author: "you", ago: "just now", vec: { ...vec } };
    setPresets([...presets, p]);
    setActivePreset(id);
    setNewPresetName("");
  };
  const deletePreset = (id) => {
    setPresets(presets.filter(p => p.id !== id));
    if (activePreset === id) setActivePreset(null);
  };

  const totalChars = script.length;
  const lineCount = lines.length;
  const dialogueLines = lines.filter(l => l.character).length;
  const wordCount = script.replace(/\[[^\]]+\]/g, "").trim().split(/\s+/).filter(Boolean).length;
  const estDuration = (wordCount / (2.6 * speed)).toFixed(1);

  const dominantAxis = ETTS_AXES.reduce((best, a) =>
    (vec[a.key] ?? 0) > (vec[best.key] ?? 0) ? a : best, ETTS_AXES[0]);
  const vecMagnitude = Math.sqrt(ETTS_AXES.reduce((s, a) => s + Math.pow(vec[a.key] ?? 0, 2), 0));

  // Map override character names to mapping status
  const unmappedCount = characters.filter(c => !charMap[c.name]).length;

  return (
    <div className="screen etts">
      {/* Status banner */}
      {!bare && <div className="draft-banner etts-banner">
        <span className="material-symbols-outlined">graphic_eq</span>
        <span>
          INDEXTTS · <span className="mono">cuda:0</span> · <span className="mono accent-text">{dialogueLines}</span> dialogue lines
          {" · "}<span className="mono accent-text">{characters.length}</span> characters
          {unmappedCount > 0 && <> · <span className="mono" style={{ color: "var(--tertiary)" }}>{unmappedCount} unmapped</span></>}
        </span>
        <span className="draft-banner__sep" />
        <button className="btn btn-ghost" style={{ height: 28 }}>
          <span className="material-symbols-outlined">history</span>History
        </button>
        <button className="btn btn-primary" style={{ height: 28 }}>
          <span className="material-symbols-outlined">graphic_eq</span>Generate + Export ZIP
        </button>
      </div>}

      {!bare && <PageHero
        eyebrow={<span>EXTENSION · <span className="mono">nexus.emotion-tts</span></span>}
        accent="secondary"
        title={<>Emotion TTS <span className="hero__accent">— Dialogue Batch</span></>}
        meta={<>
          <span className="chip live"><span className="chip-dot pulse" />ready</span>
          <span className="meta-sep">·</span>
          <span><span className="mono">indextts-1.5b</span> · <span className="mono">22.05</span> kHz</span>
          <span className="meta-sep">·</span>
          <span><span className="mono accent-text">{lineCount}</span> lines</span>
          <span className="meta-sep">·</span>
          <span>~ <span className="mono accent-text">{estDuration}s</span> @ <span className="mono">{speed.toFixed(2)}×</span></span>
        </>}
        actions={<>
          <button className="btn btn-secondary"><span className="material-symbols-outlined">file_open</span>Import script</button>
          <button className="btn btn-primary"><span className="material-symbols-outlined">graphic_eq</span>Generate</button>
        </>}
      />}

      {/* Recipe-mode mini-banner — diagnostics inline */}
      {bare && <div className="dep-recipe-banner">
        <span className="material-symbols-outlined">graphic_eq</span>
        <span><span className="mono">indextts-1.5b</span> · <span className="mono">cuda:0</span> · <span className="mono">22.05</span> kHz</span>
        <span className="meta-sep">·</span>
        <span><span className="mono accent-text">{dialogueLines}</span> lines</span>
        <span className="meta-sep">·</span>
        <span><span className="mono accent-text">{characters.length}</span> chars</span>
        {unmappedCount > 0 && <>
          <span className="meta-sep">·</span>
          <span className="mono" style={{ color: "var(--tertiary)" }}>{unmappedCount} unmapped</span>
        </>}
        <span style={{ flex: 1 }} />
        <span className="muted-mono">~<span className="mono accent-text">{estDuration}s</span> @ <span className="mono">{speed.toFixed(2)}×</span></span>
      </div>}

      {/* Vertical stack — each section breathes full-width */}
      <div className="etts-stack">

        {/* ───────────── 01 Script ───────────── */}
        <Section number="01" title="Script"
                   right={
                     <div className="etts-script-meta-r">
                       {quickMode ? (
                         <span className="muted-mono">
                           <span className="mono accent-text">{quickText.length.toString().padStart(3, "0")}</span> chars
                           <span className="meta-sep" style={{ margin: "0 8px" }}>·</span>
                           <span className="mono accent-text">{quickText.split(/\n/).filter(Boolean).length.toString().padStart(2, "0")}</span> lines
                           <span className="meta-sep" style={{ margin: "0 8px" }}>·</span>
                           <span className="mono">{quickText.trim().split(/\s+/).filter(Boolean).length.toString().padStart(3, "0")}</span> words
                         </span>
                       ) : (
                         <span className="muted-mono"><span className="mono accent-text">{characters.length}</span> chars · <span className="mono accent-text">{dialogueLines}</span> lines · <span className="mono">{wordCount}</span> words</span>
                       )}
                       <button className="btn btn-ghost" style={{ height: 28 }}>
                         <span className="material-symbols-outlined">help</span>Syntax
                       </button>
                     </div>
                   }>

            {/* Quick-mode toolbar — checkbox + voice picker (always visible above editor) */}
            <div className={`etts-quick-bar ${quickMode ? "is-on" : ""}`}>
              <label className="etts-quick-check">
                <input type="checkbox"
                       checked={quickMode}
                       onChange={(e) => setQuickMode(e.target.checked)} />
                <span className="etts-quick-check__box">
                  <span className="material-symbols-outlined">check</span>
                </span>
                <span className="etts-quick-check__label">
                  <span className="etts-quick-check__title">Quick mode</span>
                  <span className="muted-mono">single voice · plain prose · no character syntax</span>
                </span>
              </label>

              {quickMode && (() => {
                const v = voiceLib.find(x => x.id === quickVoiceId) || voiceLib[0];
                const bars = ettsBars((v && v.seed) || 7, 16, 0.7);
                return (
                  <div className="etts-quick-picker">
                    <button className={`etts-quick-voice ${quickPickerOpen ? "is-open" : ""}`}
                            onClick={() => setQuickPickerOpen(!quickPickerOpen)}>
                      <span className={`etts-vcard__icon etts-vcard__icon--${v ? v.kind : "ref"}`}
                            style={{ width: 28, height: 28 }}>
                        <span className="material-symbols-outlined">
                          {v && v.kind === "preset" ? "stars" : "graphic_eq"}
                        </span>
                      </span>
                      <span className="etts-quick-voice__body">
                        <span className="etts-quick-voice__name">{v ? v.name : "Pick a voice"}</span>
                        <span className="muted-mono">{v ? (v.kind === "ref" ? v.meta : v.sub) : "library has " + voiceLib.length + " voices"}</span>
                      </span>
                      <span className="etts-quick-voice__wave">
                        {bars.map((b, i) => <i key={i} style={{ height: `${b * 100}%` }} />)}
                      </span>
                      <span className="material-symbols-outlined etts-quick-voice__caret">
                        {quickPickerOpen ? "expand_less" : "expand_more"}
                      </span>
                    </button>

                    {quickPickerOpen && (
                      <div className="etts-quick-menu">
                        <div className="etts-quick-menu__head">
                          <span className="eyebrow-mini">SELECT VOICE</span>
                          <button className="link-btn"
                                  onClick={() => { setQuickPickerOpen(false); /* could scroll to library */ }}>
                            manage library →
                          </button>
                        </div>

                        <div className="etts-quick-menu__group">
                          <div className="muted-mono etts-quick-menu__group-label">UPLOADED</div>
                          {voiceLib.filter(x => x.kind === "ref").map(opt => {
                            const sel = quickVoiceId === opt.id;
                            return (
                              <button key={opt.id}
                                      className={`etts-quick-menu__item ${sel ? "is-selected" : ""}`}
                                      onClick={() => { setQuickVoiceId(opt.id); setQuickPickerOpen(false); }}>
                                <span className="etts-vlib__apply-dot etts-vlib__apply-dot--ref" />
                                <span className="etts-quick-menu__item-name">{opt.name}</span>
                                <span className="muted-mono">{opt.meta}</span>
                                {sel && <span className="material-symbols-outlined">check</span>}
                              </button>
                            );
                          })}
                        </div>

                        <div className="etts-quick-menu__group">
                          <div className="muted-mono etts-quick-menu__group-label">BUILT-IN</div>
                          {voiceLib.filter(x => x.kind === "preset").map(opt => {
                            const sel = quickVoiceId === opt.id;
                            return (
                              <button key={opt.id}
                                      className={`etts-quick-menu__item ${sel ? "is-selected" : ""}`}
                                      onClick={() => { setQuickVoiceId(opt.id); setQuickPickerOpen(false); }}>
                                <span className="etts-vlib__apply-dot etts-vlib__apply-dot--preset" />
                                <span className="etts-quick-menu__item-name">{opt.name}</span>
                                <span className="muted-mono">{opt.sub}</span>
                                {sel && <span className="material-symbols-outlined">check</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

            {quickMode ? (
              <div className="etts-quick-editor">
                <textarea className="etts-quick-textarea"
                          value={quickText}
                          onChange={(e) => setQuickText(e.target.value)}
                          placeholder="Type or paste plain text. The selected voice will read every word."
                          spellCheck="false" />
                <div className="etts-quick-editor__foot">
                  <span className="muted-mono">
                    Quick mode bypasses <span className="mono">[Char]</span> tags, cast mapping, and per-line overrides — your global emotion + performance settings still apply.
                  </span>
                  <span className="muted-mono">
                    ~<span className="mono accent-text">
                      {(quickText.trim().split(/\s+/).filter(Boolean).length / (2.6 * speed)).toFixed(1)}s
                    </span> @ <span className="mono">{speed.toFixed(2)}×</span>
                  </span>
                </div>
              </div>
            ) : (
              <>
                <EttsScriptEditor value={script} onChange={setScript} characterColors={characterColors} />

                {/* Syntax legend */}
                <div className="etts-legend">
                  <span className="muted-mono">syntax:</span>
                  <code className="etts-legend__code"><span style={{ color: "var(--secondary)" }}>[Char]</span> text</code>
                  <code className="etts-legend__code"><span style={{ color: "var(--secondary)" }}>[Char</span>|<span style={{ color: "var(--accent)" }}>emotion_vector:happy=0.7</span><span style={{ color: "var(--secondary)" }}>]</span></code>
                  <code className="etts-legend__code"><span style={{ color: "var(--secondary)" }}>[Char</span>|<span style={{ color: "var(--accent)" }}>qwen:Friendly teen</span><span style={{ color: "var(--secondary)" }}>]</span></code>
                  <code className="etts-legend__code"><span style={{ color: "var(--secondary)" }}>[Char</span>|<span style={{ color: "var(--accent)" }}>preset:Bittersweet</span><span style={{ color: "var(--secondary)" }}>]</span></code>
                </div>
              </>
            )}
          </Section>

          {/* ───────────── 02 Voice library — uploads + browse + apply-to-all ───────────── */}
          <Section number="02" title="Voice library"
                   right={
                     <span className="muted-mono">
                       <span className="mono accent-text">{voiceLib.length}</span> voices
                       <span className="meta-sep" style={{ margin: "0 8px" }}>·</span>
                       <span className="mono">{voiceLib.filter(v => v.kind === "ref").length}</span> uploaded
                     </span>
                   }>
            <div className="etts-vlib">
              {/* upload zone */}
              <div className={`etts-vlib__drop ${dragOver ? "is-over" : ""}`}
                   onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                   onDragLeave={() => setDragOver(false)}
                   onDrop={(e) => {
                     e.preventDefault();
                     setDragOver(false);
                     const files = [...(e.dataTransfer?.files || [])];
                     if (files.length === 0) return;
                     const newVoices = files.slice(0, 6).map((f, i) => ({
                       id: `ref-up-${Date.now()}-${i}`,
                       kind: "ref",
                       name: f.name,
                       meta: `${(f.size / 1024 / 1024).toFixed(1)} MB · pending`,
                       seed: Math.floor(Math.random() * 999),
                       hue: ["primary", "secondary", "tertiary"][i % 3],
                       uploadedAt: "now",
                     }));
                     setVoiceLib([...newVoices, ...voiceLib]);
                   }}>
                <div className="etts-vlib__drop-icon">
                  <span className="material-symbols-outlined">cloud_upload</span>
                </div>
                <div className="etts-vlib__drop-body">
                  <div className="etts-vlib__drop-title">
                    Drop reference audio to add a voice
                    <span className="muted-mono" style={{ marginLeft: 12 }}>
                      .wav · .mp3 · .flac · .ogg · 4–30s recommended
                    </span>
                  </div>
                  <div className="muted-mono">
                    or <button className="link-btn" type="button">browse files</button>
                    <span className="meta-sep" style={{ margin: "0 8px" }}>·</span>
                    <button className="link-btn" type="button">paste URL</button>
                    <span className="meta-sep" style={{ margin: "0 8px" }}>·</span>
                    <button className="link-btn" type="button">record from mic</button>
                  </div>
                </div>
                <button className="btn btn-secondary etts-vlib__drop-cta">
                  <span className="material-symbols-outlined">add</span>Upload
                </button>
              </div>

              {/* toolbar — search + filter + apply-to-all */}
              <div className="etts-vlib__toolbar">
                <div className="input-recess etts-vlib__search">
                  <span className="material-symbols-outlined">search</span>
                  <input value={voiceQuery}
                         onChange={(e) => setVoiceQuery(e.target.value)}
                         placeholder="Search voices…" />
                </div>

                <div className="seg seg--mini etts-vlib__filter">
                  {[
                    ["all",    "ALL",        "graphic_eq"],
                    ["ref",    "UPLOADED",   "upload_file"],
                    ["preset", "BUILT-IN",   "stars"],
                  ].map(([k, label, glyph]) => (
                    <button key={k}
                            className={`seg__btn ${voiceFilter === k ? "is-active" : ""}`}
                            onClick={() => setVoiceFilter(k)}>
                      <span className="material-symbols-outlined">{glyph}</span>{label}
                    </button>
                  ))}
                </div>

                {/* apply-to-all dropdown */}
                <div className="etts-vlib__apply">
                  <button className="btn btn-secondary etts-vlib__apply-btn"
                          onClick={() => setGlobalVoiceMenuOpen(!globalVoiceMenuOpen)}>
                    <span className="material-symbols-outlined">flash_on</span>
                    Apply to all
                    <span className="material-symbols-outlined" style={{ fontSize: 14, marginLeft: 4 }}>
                      {globalVoiceMenuOpen ? "expand_less" : "expand_more"}
                    </span>
                  </button>
                  {globalVoiceMenuOpen && (
                    <div className="etts-vlib__apply-menu">
                      <div className="etts-vlib__apply-head">
                        <span className="eyebrow-mini">SET ALL CHARACTERS TO</span>
                      </div>
                      {voiceLib.slice(0, 6).map(v => (
                        <button key={v.id}
                                className="etts-vlib__apply-item"
                                onClick={() => {
                                  const next = {};
                                  characters.forEach(c => {
                                    next[c.name] = v.kind === "ref"
                                      ? { kind: "ref",    refId: v.id }
                                      : { kind: "preset", voiceId: v.id };
                                  });
                                  setCharMap(next);
                                  setGlobalVoiceMenuOpen(false);
                                }}>
                          <span className={`etts-vlib__apply-dot etts-vlib__apply-dot--${v.kind}`} />
                          <span className="etts-vlib__apply-name">{v.name}</span>
                          <span className="muted-mono">{v.kind === "ref" ? "uploaded" : "preset"}</span>
                        </button>
                      ))}
                      <div className="etts-vlib__apply-foot muted-mono">
                        Will overwrite the {characters.length} character mapping{characters.length === 1 ? "" : "s"} below.
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* library grid */}
              <div className="etts-vlib__grid">
                {voiceLib
                  .filter(v => voiceFilter === "all" ? true : v.kind === voiceFilter)
                  .filter(v => voiceQuery.trim() === ""
                    ? true
                    : (v.name + (v.sub || "")).toLowerCase().includes(voiceQuery.toLowerCase()))
                  .map(v => {
                    const isPlaying = voicePlayingId === v.id;
                    const bars = Array.from({ length: 28 }, (_, i) =>
                      0.18 + 0.82 * Math.abs(Math.sin((i + (v.seed || 0)) * 0.7)) * (1 - i / 60));
                    const isRenaming = renamingId === v.id;
                    const usedBy = Object.entries(charMap)
                      .filter(([_, m]) => (m.kind === "ref" && m.refId === v.id) || (m.kind === "preset" && m.voiceId === v.id))
                      .map(([c]) => c);
                    return (
                      <div key={v.id} className={`etts-vcard ${isPlaying ? "is-playing" : ""}`}>
                        <div className="etts-vcard__head">
                          <div className={`etts-vcard__icon etts-vcard__icon--${v.kind}`}>
                            <span className="material-symbols-outlined">
                              {v.kind === "ref" ? "graphic_eq" : "stars"}
                            </span>
                          </div>
                          <div className="etts-vcard__title-block">
                            {isRenaming ? (
                              <input className="etts-vcard__rename input-recess"
                                     autoFocus
                                     value={renameDraft}
                                     onChange={(e) => setRenameDraft(e.target.value)}
                                     onBlur={() => {
                                       if (renameDraft.trim()) {
                                         setVoiceLib(voiceLib.map(x => x.id === v.id ? { ...x, name: renameDraft.trim() } : x));
                                       }
                                       setRenamingId(null);
                                     }}
                                     onKeyDown={(e) => { if (e.key === "Enter") e.target.blur(); }} />
                            ) : (
                              <button className="etts-vcard__title"
                                      onDoubleClick={() => { setRenamingId(v.id); setRenameDraft(v.name); }}>
                                {v.name}
                              </button>
                            )}
                            <div className="muted-mono">
                              {v.kind === "ref" ? v.meta : v.sub}
                              <span className="meta-sep" style={{ margin: "0 6px" }}>·</span>
                              {v.kind === "ref" ? v.uploadedAt : "built-in"}
                            </div>
                          </div>
                          <span className={`etts-vcard__chip etts-vcard__chip--${v.kind}`}>
                            {v.kind === "ref" ? "UPLOADED" : "PRESET"}
                          </span>
                        </div>

                        <button className="etts-vcard__wave"
                                onClick={() => setVoicePlayingId(isPlaying ? null : v.id)}>
                          <span className="etts-vcard__play material-symbols-outlined">
                            {isPlaying ? "pause" : "play_arrow"}
                          </span>
                          <div className="etts-vcard__wave-bars">
                            {bars.map((b, i) => <i key={i} style={{ height: `${b * 100}%` }} />)}
                          </div>
                        </button>

                        <div className="etts-vcard__foot">
                          {usedBy.length > 0 ? (
                            <div className="etts-vcard__used">
                              <span className="muted-mono">used by</span>
                              {usedBy.map(c => (
                                <span key={c}
                                      className="etts-vcard__used-chip"
                                      style={{ color: characterColors[c], borderColor: characterColors[c] }}>
                                  {c}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="muted-mono">unassigned</span>
                          )}
                          <div className="etts-vcard__actions">
                            <button className="icon-btn icon-btn--sm" title="Rename"
                                    onClick={() => { setRenamingId(v.id); setRenameDraft(v.name); }}>
                              <span className="material-symbols-outlined">edit</span>
                            </button>
                            <button className="icon-btn icon-btn--sm" title="Duplicate">
                              <span className="material-symbols-outlined">content_copy</span>
                            </button>
                            {v.kind === "ref" && (
                              <button className="icon-btn icon-btn--sm icon-btn--danger" title="Delete"
                                      onClick={() => setVoiceLib(voiceLib.filter(x => x.id !== v.id))}>
                                <span className="material-symbols-outlined">delete</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </Section>

          {!quickMode && (<>
          {/* Parsed line breakdown */}
          <Section number="03" title="Parsed dialogue"
                   right={<span className="muted-mono"><span className="mono accent-text">{dialogueLines}</span> / {lineCount}</span>}>
            <div className="etts-parsed">
              {lines.map(l => {
                const ovr = overrideKind(l.override);
                const color = l.character ? characterColors[l.character] : "var(--outline)";
                return (
                  <div key={l.idx} className="etts-parsed-row">
                    <span className="etts-parsed__idx mono">{l.idx.toString().padStart(2, "0")}</span>
                    {l.character ? (
                      <span className="etts-parsed__char" style={{ color, borderColor: color }}>
                        {l.character}
                      </span>
                    ) : (
                      <span className="etts-parsed__char etts-parsed__char--narration">narration</span>
                    )}
                    <span className="etts-parsed__text">{l.text}</span>
                    {ovr && (
                      <span className={`etts-parsed__ovr etts-parsed__ovr--${ovr.kind}`}>
                        {ovr.label}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </Section>

          {/* Character mapping editor */}
          <Section number="04" title="Cast — character mapping"
                   right={
                     <span className={`chip ${unmappedCount > 0 ? "" : "live"}`}>
                       <span className="chip-dot" />
                       {unmappedCount > 0 ? `${unmappedCount} unmapped` : "all mapped"}
                     </span>
                   }>
            <div className="etts-cast">
              {characters.map(c => {
                const m = charMap[c.name];
                const ref = m && m.kind === "ref" ? voiceLib.find(r => r.id === m.refId) : null;
                const preset = m && m.kind === "preset" ? voiceLib.find(v => v.id === m.voiceId) : null;
                const color = characterColors[c.name];
                const active = activeCharId === c.name;
                return (
                  <button key={c.name}
                          className={`etts-cast-row ${active ? "is-active" : ""}`}
                          onClick={() => setActiveCharId(c.name)}>
                    <span className="etts-cast__char" style={{ color, borderColor: color, backgroundColor: `${color}1a` }}>
                      {c.name[0]}
                    </span>
                    <div className="etts-cast__meta">
                      <div className="etts-cast__name">
                        <span style={{ color }}>{c.name}</span>
                        <span className="muted-mono">· <span className="mono">{c.count}</span> lines</span>
                      </div>
                      {m ? (
                        m.kind === "ref" ? (
                          <div className="etts-cast__assign">
                            <span className="material-symbols-outlined">graphic_eq</span>
                            <span className="mono">{ref ? ref.name : "—"}</span>
                            <span className="muted-mono">· {ref ? ref.meta : ""}</span>
                          </div>
                        ) : (
                          <div className="etts-cast__assign">
                            <span className="material-symbols-outlined">record_voice_over</span>
                            <span>{preset ? preset.name : "—"}</span>
                            <span className="muted-mono">· {preset ? preset.sub : ""}</span>
                          </div>
                        )
                      ) : (
                        <div className="etts-cast__assign etts-cast__assign--empty">
                          <span className="material-symbols-outlined">link_off</span>
                          <span>no voice mapped</span>
                        </div>
                      )}
                    </div>
                    <span className="etts-cast__action">
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active character — assignment surface */}
            {activeCharId && (() => {
              const m = charMap[activeCharId] || {};
              const color = characterColors[activeCharId];
              return (
                <div className="etts-cast-detail">
                  <div className="etts-cast-detail__head">
                    <span className="etts-cast__char" style={{ color, borderColor: color, backgroundColor: `${color}1a` }}>
                      {activeCharId[0]}
                    </span>
                    <div>
                      <div className="etts-cast-detail__title">
                        Assign voice for <span style={{ color }}>{activeCharId}</span>
                      </div>
                      <div className="muted-mono">paste reference audio, or pick a built-in preset</div>
                    </div>
                  </div>

                  <div className="seg seg--mini" style={{ alignSelf: "flex-start" }}>
                    <button className={`seg__btn ${m.kind === "ref" ? "is-active" : ""}`}
                            onClick={() => {
                              const firstRef = voiceLib.find(v => v.kind === "ref");
                              setCharMap({ ...charMap, [activeCharId]: { kind: "ref", refId: m.refId || (firstRef && firstRef.id) || ETTS_REF_LIB[0].id } });
                            }}>
                      <span className="material-symbols-outlined">graphic_eq</span>Reference
                    </button>
                    <button className={`seg__btn ${m.kind === "preset" ? "is-active" : ""}`}
                            onClick={() => {
                              const firstPreset = voiceLib.find(v => v.kind === "preset");
                              setCharMap({ ...charMap, [activeCharId]: { kind: "preset", voiceId: m.voiceId || (firstPreset && firstPreset.id) || ETTS_PRESET_VOICES[0].id } });
                            }}>
                      <span className="material-symbols-outlined">record_voice_over</span>Preset
                    </button>
                  </div>

                  {m.kind === "ref" ? (
                    <div className="etts-ref-grid">
                      {voiceLib.filter(v => v.kind === "ref").map(r => {
                        const bars = ettsBars(r.seed, 32, 0.85);
                        const sel = m.refId === r.id;
                        return (
                          <button key={r.id}
                                  className={`etts-ref-tile ${sel ? "is-selected" : ""}`}
                                  onClick={() => setCharMap({ ...charMap, [activeCharId]: { kind: "ref", refId: r.id } })}>
                            <div className="etts-ref-tile__wave">
                              {bars.map((b, i) => <i key={i} style={{ height: `${b * 100}%` }} />)}
                            </div>
                            <div className="etts-ref-tile__name">{r.name}</div>
                            <div className="muted-mono">{r.meta}</div>
                            {sel && <span className="etts-ref-tile__check material-symbols-outlined">check_circle</span>}
                          </button>
                        );
                      })}
                      <div className="etts-ref-tile etts-ref-tile--drop">
                        <span className="material-symbols-outlined">upload_file</span>
                        <div className="etts-ref-tile__name">Drop audio</div>
                        <div className="muted-mono">.wav · .mp3 · .flac</div>
                      </div>
                    </div>
                  ) : (
                    <div className="etts-preset-voices">
                      {voiceLib.filter(v => v.kind === "preset").map(v => {
                        const sel = m.voiceId === v.id;
                        return (
                          <button key={v.id}
                                  className={`etts-preset-voice ${sel ? "is-selected" : ""}`}
                                  onClick={() => setCharMap({ ...charMap, [activeCharId]: { kind: "preset", voiceId: v.id } })}>
                            <ModuleIcon glyph="record_voice_over" hue="primary" />
                            <div>
                              <div>{v.name}</div>
                              <div className="muted-mono">{v.sub}</div>
                            </div>
                            {sel && <span className="material-symbols-outlined" style={{ color: "var(--accent)", marginLeft: "auto" }}>check_circle</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}
          </Section>
          </>)}

        {/* ───────────── 05 Emotion (with active-line side panel) ───────────── */}
        <Section number="05" title="Emotion"
                   right={
                     <div className="seg seg--mini">
                       {[
                         ["none",   "NONE",      "circle"],
                         ["audio",  "AUDIO REF", "graphic_eq"],
                         ["vector", "VECTOR",    "radar"],
                         ["qwen",   "QWEN",      "auto_awesome"],
                       ].map(([k, label, glyph]) => (
                         <button key={k}
                                 className={`seg__btn ${mode === k ? "is-active" : ""}`}
                                 onClick={() => setMode(k)}>
                           <span className="material-symbols-outlined">{glyph}</span>{label}
                         </button>
                       ))}
                     </div>
                   }>

            {/* mode-specific content */}
            {mode === "none" && (
              <div className="etts-mode-empty">
                <span className="material-symbols-outlined">circle</span>
                <div>
                  <div className="etts-mode-empty__title">No emotion conditioning</div>
                  <div className="muted-mono">Voices speak in their reference register. Per-line <span className="mono">[Char|...]</span> overrides still apply.</div>
                </div>
              </div>
            )}

            {mode === "audio" && (
              <div className="etts-mode-empty">
                <span className="material-symbols-outlined">graphic_eq</span>
                <div>
                  <div className="etts-mode-empty__title">Emotion taken from per-character audio reference</div>
                  <div className="muted-mono">The mapping editor above wires references. The global panel only toggles the mode.</div>
                </div>
              </div>
            )}

            {mode === "vector" && (
              <>
                <div className="etts-radar-wrap">
                  <EttsRadar vec={vec} onChange={onRadarChange} size={360} />

                  <div className="etts-radar-side">
                    <div className="etts-radar-readout">
                      <div className="eyebrow-mini">DOMINANT</div>
                      <div className="etts-radar-readout__name accent-text">{dominantAxis.label}</div>
                      <div className="muted-mono">‖v‖ = <span className="mono">{vecMagnitude.toFixed(2)}</span></div>
                    </div>

                    <div className="etts-radar-axes">
                      {ETTS_AXES.map(a => {
                        const v = vec[a.key] ?? 0;
                        return (
                          <button key={a.key}
                                  className={`etts-axis-chip ${v > 0.05 ? "is-on" : ""}`}
                                  onClick={() => onRadarChange({ ...vec, [a.key]: v > 0.05 ? 0 : 0.5 })}>
                            <span className="etts-axis-chip__name">{a.label}</span>
                            <span className="etts-axis-chip__bar">
                              <i style={{ width: `${v * 100}%` }} />
                            </span>
                            <span className="mono etts-axis-chip__val">{v.toFixed(2)}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="etts-radar-actions">
                      <button className="btn btn-ghost" style={{ height: 30 }}
                              onClick={() => { setVec({ ...ZERO_VEC }); setActivePreset(null); }}>
                        <span className="material-symbols-outlined">restart_alt</span>Reset
                      </button>
                    </div>
                  </div>
                </div>

                {/* Save preset — always visible composer */}
                <div className={`etts-save-preset ${canSavePreset ? "" : "is-disabled"}`}>
                  <div className="etts-save-preset__head">
                    <span className="material-symbols-outlined">bookmark_add</span>
                    <span className="etts-save-preset__title">Save current as preset</span>
                    {topAxes.length === 0 && (
                      <span className="etts-save-preset__hint mono">adjust the radar to enable</span>
                    )}
                  </div>

                  <div className="etts-save-preset__body">
                    <div className="etts-save-preset__fp">
                      <EttsRadarMini vec={vec} size={44} />
                      <div className="etts-save-preset__chips">
                        {topAxes.length === 0 ? (
                          <span className="etts-save-preset__chip is-empty">no axes set</span>
                        ) : (
                          topAxes.slice(0, 3).map(a => (
                            <span key={a.key} className="etts-save-preset__chip">
                              {a.label}<b className="mono">{a.v.toFixed(2)}</b>
                            </span>
                          ))
                        )}
                        {topAxes.length > 3 && (
                          <span className="etts-save-preset__chip is-more mono">+{topAxes.length - 3}</span>
                        )}
                      </div>
                    </div>

                    <div className="etts-save-preset__form">
                      <input className="input-recess etts-save-preset__input"
                             placeholder={suggestedName || "name your preset…"}
                             value={newPresetName}
                             onChange={(e) => setNewPresetName(e.target.value)}
                             onKeyDown={(e) => { if (e.key === "Enter") savePreset(); }}
                             disabled={topAxes.length === 0} />
                      <button className="btn btn-primary etts-save-preset__btn"
                              onClick={savePreset}
                              disabled={!canSavePreset}>
                        <span className="material-symbols-outlined">add</span>
                        Save
                      </button>
                    </div>
                  </div>
                </div>

                {/* Preset library */}
                <div className="eyebrow-mini">PRESETS · BUILT-IN</div>
                <div className="etts-presets">
                  {presets.filter(p => p.kind === "builtin").map(p => (
                    <button key={p.id}
                            className={`etts-preset ${activePreset === p.id ? "is-active" : ""}`}
                            onClick={() => applyPreset(p)}>
                      <EttsRadarMini vec={p.vec} />
                      <span className="etts-preset__name">{p.name}</span>
                    </button>
                  ))}
                </div>

                {presets.some(p => p.kind === "custom") && (
                  <>
                    <div className="eyebrow-mini">PRESETS · CUSTOM</div>
                    <div className="etts-presets">
                      {presets.filter(p => p.kind === "custom").map(p => (
                        <div key={p.id}
                             className={`etts-preset etts-preset--custom ${activePreset === p.id ? "is-active" : ""}`}>
                          <button className="etts-preset__main" onClick={() => applyPreset(p)}>
                            <EttsRadarMini vec={p.vec} />
                            <span className="etts-preset__name">{p.name}</span>
                            <span className="muted-mono">{p.ago}</span>
                          </button>
                          <button className="etts-preset__del icon-btn"
                                  title="Delete preset"
                                  onClick={(e) => { e.stopPropagation(); deletePreset(p.id); }}>
                            <span className="material-symbols-outlined">close</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </>
            )}

            {mode === "qwen" && (
              <div className="etts-qwen">
                <div className="etts-qwen__icon">
                  <span className="material-symbols-outlined">auto_awesome</span>
                </div>
                <div className="etts-qwen__body">
                  <div className="etts-qwen__label">
                    <span>Qwen prompt</span>
                    <span className="chip ai"><span className="chip-dot" />qwen-2.5-7b</span>
                  </div>
                  <input className="input-recess etts-qwen__input"
                         placeholder="exhausted but trying to stay upbeat — brief warmth before the second sentence"
                         value={qwenPrompt}
                         onChange={(e) => setQwenPrompt(e.target.value)} />
                </div>
                <button className="btn btn-secondary" style={{ height: 36 }}>
                  <span className="material-symbols-outlined">graph_3</span>Map to vector
                </button>
              </div>
            )}

            {/* Alpha — global mix */}
            <div className="etts-alpha">
              <EttsSlider label="Alpha · global mix" value={alpha} onChange={setAlpha}
                          format={(v) => v.toFixed(2)} />
              <div className="muted-mono etts-alpha__hint">
                <span className="material-symbols-outlined">info</span>
                Per-line <span className="mono">[Char|...]</span> overrides bypass alpha
              </div>
            </div>
          </Section>

          <Section number="06" title="Performance">
            <div className="etts-perf">
              <EttsSlider label="Intensity" value={intensity} onChange={setIntensity}
                          format={(v) => `${(v * 100).toFixed(0)}%`} />
              <EttsSlider label="Pace" min={0.5} max={2.0} step={0.01}
                          value={speed} onChange={setSpeed} manual
                          format={(v) => `${v.toFixed(2)}×`} />
              <EttsSlider label="Pitch" min={-12} max={12} step={1}
                          value={pitch} onChange={setPitch} manual
                          format={(v) => `${v >= 0 ? "+" : ""}${v.toFixed(0)} st`} />
            </div>

            <div className="diag-block etts-diag">
              <div className="diag-block__head">
                <span className="material-symbols-outlined">checklist</span>
                <span>Pre-flight</span>
                <span style={{ flex: 1 }} />
                <span className="mono accent-text">
                  {3 + (unmappedCount === 0 ? 1 : 0)} / 4 OK
                </span>
              </div>
              <div className={`diag-row ${unmappedCount === 0 ? "diag-row--ok" : "diag-row--warn"}`}>
                <span className="material-symbols-outlined">{unmappedCount === 0 ? "check_circle" : "warning"}</span>
                {unmappedCount === 0
                  ? <>All <span className="mono accent-text">{characters.length}</span> characters mapped to a voice</>
                  : <><span className="mono">{unmappedCount}</span> character{unmappedCount > 1 ? "s" : ""} unmapped — assign in section 03</>}
              </div>
              <div className="diag-row diag-row--ok">
                <span className="material-symbols-outlined">check_circle</span>
                Mode <span className="mono accent-text">{mode.toUpperCase()}</span>{mode === "vector" && <> · dominant <span className="mono">{dominantAxis.label}</span></>}
              </div>
              <div className="diag-row diag-row--ok">
                <span className="material-symbols-outlined">check_circle</span>
                <span className="mono">{lineCount}</span> lines · ~<span className="mono accent-text">{estDuration}s</span> @ <span className="mono">{speed.toFixed(2)}×</span>
              </div>
              <div className="diag-row diag-row--info">
                <span className="material-symbols-outlined">info</span>
                Seed <span className="mono accent-text">{seed}</span> · deterministic across the batch
              </div>
            </div>
          </Section>

        {/* ───────────── 07 Recent generations ───────────── */}
        <Section number="07" title="Recent generations"
                 right={
                   <button className="btn btn-secondary" style={{ height: 30 }}>
                     <span className="material-symbols-outlined">queue_music</span>Open Queue
                   </button>
                 }>
          <div className="etts-recent-empty">
            <span className="material-symbols-outlined">graphic_eq</span>
            <div>
              <div className="etts-recent-empty__title">No generations yet</div>
              <div className="muted-mono">Hit <span className="mono accent-text">Generate</span> to enqueue a batch. Track progress and compare takes in the Queue.</div>
            </div>
          </div>
        </Section>

      </div>
    </div>
  );
}

// ── Mini radar (used in preset chips) ──────────────────────────────
function EttsRadarMini({ vec, size = 36 }) {
  const cx = size / 2, cy = size / 2, rMax = size / 2 - 2;
  const axisPoint = (axis, v) => {
    const rad = (axis.angle * Math.PI) / 180;
    return [cx + Math.cos(rad) * rMax * v, cy + Math.sin(rad) * rMax * v];
  };
  const ringPts = ETTS_AXES.map(a => axisPoint(a, 1).join(",")).join(" ");
  const polyPts = ETTS_AXES.map(a => axisPoint(a, vec[a.key] ?? 0).join(",")).join(" ");
  return (
    <svg className="etts-radar-mini" width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <polygon className="etts-radar-mini__ring" points={ringPts} />
      <polygon className="etts-radar-mini__poly" points={polyPts} />
    </svg>
  );
}

window.ScreenEmotionTTS = ScreenEmotionTTS;
