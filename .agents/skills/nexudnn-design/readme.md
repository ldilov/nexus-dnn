# NexuDNN — Spectral Graphite Design System

> Ported 2026-06-10 from the `NexuDNN (1)/` export, then extended with 7 new specimen cards (size scale, weights, interaction states, elevation/z-index, easing curves, voice & copy, logomark). Compiler-validated: 33 components, 30 specimen cards, 208 tokens, 3 webfonts (Inter, JetBrains Mono, Material Symbols Outlined).

**NexuDNN** is a local-first AI runtime for Windows desktops: users install *extensions* (Local LLM Chat & RAG, EmotionTTS, LTX/SVI video generators), browse and deploy *modules*, save *deployments* (working states), manage inference *backends* (llama.cpp, TensorRT-LLM), and pull weights from the *Model Foundry* registry. The product is a Tauri + React desktop app.

This design system — **Spectral Graphite** — is the single source of truth for its visual language: a near-black graphite stage, one violet accent doing all the talking, mono-faced machine text, and oversized editorial page titles.

## Sources

- **Imported export:** local mounted folder `NexuDNN (1)/` (File System Access) — a complete prior export of this design system; this project is a 1:1 port of it (tokens, components, guidelines, UI kit, prototypes).
- **Production codebase:** local folder `web/` (Vite + React + vanilla-extract). Canonical tokens live in `web/src/tokens/primitives.ts` and `web/src/theme/dark.css.ts`; this system mirrors them 1:1. (Not attached to this project — re-attach via the Import menu if values need re-verification.)
- **Design prototype:** `Prototype.html`, `Design Canvas.html`, `Installer & Extensions Rework.html` in this project (the reworked Extensions surfaces are the canonical ones).
- **Refactor brief:** `REFACTOR_BRIEF.md` — binding rules G1–G10 for engineers.
- **Design north star:** `uploads/design.txt` ("Kinetic Observatory · Spectral Graphite").

## Content fundamentals

- **Tone:** terse, operator-grade, confident. Sentences are short and load-bearing: *"Install, validate, and configure local inference runtimes."* No marketing fluff, no exclamation marks, no emoji — ever.
- **Casing:** Sentence case for prose and buttons ("Deploy Instance" is the one title-case exception class: primary CTAs may title-case). Page titles are single nouns: **Modules**, **Backends**, **Deployments**, **Extensions**, **Model Foundry**.
- **Eyebrows** name the surface in mono micro caps: `OPERATOR SURFACE · CAPABILITY REGISTRY`, `AUTHORING SURFACE · MODULE CATALOG`. The `·` separator is a house signature.
- **Machine text is sacred:** IDs (`nexus.video.ltx23`), versions (`v0.2.0`), hashes, counts, timestamps, file names always render in JetBrains Mono. Numbers use tabular figures.
- **Voice:** the app addresses the user as "you" and refers to itself by surface, never "we". Empty values render as an em-dash `—`, never "N/A".
- **Capability strings** are uppercase dotted mono: `FILESYSTEM.READ`, `GPU.COMPUTE`, `PROCESS.SPAWN`.

## Visual foundations

- **Dark only.** Base `#0c0e10`, with five graphite tiers above it and pure-black `#000` "wells" for terminals and recessed inputs. Regions separate by *tonal shift*, not borders ("No-Line" rule). 1px hairlines `rgba(70,72,74,…)` are legal only as row dividers inside a card.
- **Spectral triad with strict duties:** violet `--primary #ba9eff` = selection/focus/navigation; indigo `--secondary #9093ff` = AI/LLM affordances *only*; magma `--tertiary #ff8439` = user write-actions and manual inputs *only*. Status: `--acid-green #22c55e` (live) and `--error #ff6e84` (failed) appear on chips and 6px dots only — never card edges or backgrounds.
- **Accent indirection:** screens consume `--accent` / `--accent-glow`, resolved by `data-accent` on `<body>`. Never hard-code `#ba9eff`.
- **Type pairing:** Inter (100–900 variable) for UI + hero titles (clamp 34→58px, weight 600, tracking −0.02em); JetBrains Mono for all machine text and micro-cap eyebrows (letter-spacing 0.18em).
- **Backgrounds & atmosphere:** a single fixed radial accent-glow blob blurred 60px in the upper-left corner ("powered-on" feel); optional aurora gradients only inside instrument surfaces (XY pads). No full-page gradients, no images, no textures.
- **Glass** (`rgba(29,32,35,0.62)` + `blur(20px) saturate(1.2)`) is reserved for elements floating *over* content: dropdowns, inspectors, toasts, command palette. Never page chrome.
- **Cards:** `--surface-low` fill, 14px radius, borderless by default (flat), with `glass` and `elevated` variants via `data-card`. Hover lifts −2px and warms the border to violet at 25% alpha.
- **Hover states:** background `rgba(255,255,255,0.03–0.04)` or border-color shift toward accent; press states darken to `--accent-dim`. Primary buttons glow (`0 0 16px var(--accent-glow)`) on hover.
- **Radii:** 4/6/10/14/20px + pill. Controls 6px, cards 10–14px, page containers 16–20px.
- **Shadows:** deep black ambient (`0 12px 32px rgba(0,0,0,0.4)`), used for true elevation only. Accent glow doubles as focus/selection lighting.
- **Motion:** 100–600ms, default ease `cubic-bezier(0.2,0,0,1)`, springy entrances `cubic-bezier(0.34,1.56,0.64,1)`. The only infinite animation is the 1.5s `pulseDot` on live/streaming dots.
- **Density:** every gap/padding flows through `--d-1…--d-9`, retuned by `data-density="compact|cozy|spacious"`. Default cozy.
- **Asymmetry is intentional:** sidebar floats 24–32px below the viewport top with a rounded right edge; inspectors overlap content; don't "tidy" these.
- **Layout:** 232px sidebar + fluid stage; content max-width is unconstrained but heroes cap prose at ~64ch. Card grids: `repeat(auto-fill, minmax(280px, 1fr))`.

## Iconography

- **Material Symbols Outlined exclusively**, as a ligature font (`assets/fonts/material-symbols-outlined.woff2`). Markup: `<span class="material-symbols-outlined">rocket_launch</span>`. The `font-feature-settings: "liga"` rule is load-bearing — removing it renders raw words.
- Default look: FILL 0, wght 400, opsz 24. Sizes 14/16/18/20px via the component classes.
- No SVG icons, no emoji, no unicode-glyph icons — with one exception: the installer's dependency tiles use single mono glyphs (`λ`, `▣`, `{}`, `✓`) as typographic identifiers, not icons.
- Logo/brand mark: `assets/favicon.svg`. Two-letter mono monograms (e.g. `LL`, `SP`) on `--surface-floor` tiles identify modules without artwork.

## Index

| Path | What |
|---|---|
| `styles.css` | Global CSS entry — imports everything below |
| `tokens/colors.css` | Palette, surfaces, status, modality hues, accent modes |
| `tokens/typography.css` · `tokens/spacing.css` · `tokens/radii-shadows.css` · `tokens/motion.css` | Scales |
| `tokens/fonts.css` | @font-face (Inter, JetBrains Mono, Material Symbols) |
| `tokens/base.css` | Body defaults, scrollbars, icon plumbing, text utilities |
| `components/components.css` | All component classes |
| `components/actions/` | Button, IconButton, SegmentedControl, ToggleSwitch |
| `components/forms/` | TextInput, SelectField, SliderField, Checkbox, SearchField |
| `components/display/` | StatusChip, FilterPill, CapabilityChip, CatBadge, StatTile, ModuleIcon, ProgressBar, KeyValueRow, Avatar, PlanStrip, DepStatus |
| `components/feedback/` | Banner, EmptyState, Menu, Toast |
| `components/navigation/` | Shell, Sidebar, TopBar |
| `components/composite/` | PageHero, Section, ModuleCard, ExtensionCard, RuntimeCard, DeploymentCard |
| `ui_kits/nexudnn/` | Full-screen recreations: Home, Modules, Deployments, Backends, Model Foundry, Extensions (reworked), Dependencies tab, Blueprint |
| `screens/` + `styles/` | Prototype source (used by `Prototype.html`, `Design Canvas.html`, `Installer & Extensions Rework.html`) — reference only; build new work from `components/` + `tokens/` |
| `guidelines/` | Foundation specimen cards (rendered in the Design System tab) |
| `assets/` | Fonts + favicon |
| `SKILL.md` | Agent skill entry point |

## Hard rules (G1–G10 digest)

1. No 1px borders for sectioning — tonal surfaces only.
2. Accent via `--accent`, never raw hex.
3. Spacing via `--d-*` density tokens.
4. Cards via `.surface-card` + `data-card` variants.
5. Machine text in `.mono`.
6. Icons are Material Symbol ligatures.
7. Keep the asymmetry.
8. Glass only floats over content.
9. Indigo = AI, magma = manual/write, violet = selection. Never mix.
10. Status colors on chips/dots only.
