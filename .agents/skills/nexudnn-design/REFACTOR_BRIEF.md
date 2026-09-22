# NexuDNN — Refactor Brief for Engineering Agents

> **Audience:** AI engineering agent (or human dev) integrating the *Spectral Graphite* design pass into the production NexuDNN codebase.
> **Scope:** Six priority screens. Visuals + structure only — graph editor and live data are out of scope here.
> **Source of truth for this pass:** `Prototype.html` (clickable) + `Design Canvas.html` (overview).
> **Design language:** see `uploads/design.txt` ("Kinetic Observatory · Spectral Graphite") and `styles/tokens.css`.

---

## 0. Read these first

Before writing any code, the agent **must** read in this order:

1. `uploads/design.txt` — design north star (palette duties, "no-line" rule, glassmorphism rules, type pairing).
2. `styles/tokens.css` — every color, spacing, type, and shadow value lives here as a CSS variable. **No hex codes, no magic numbers in screen code.**
3. `styles/shell.css` — sidebar / topbar / page-shell behavior.
4. `styles/screens.css` — section, hero, card, chip, pill primitives reused by every screen.
5. `screens/shell.jsx` — `<Shell>`, `<Sidebar>`, `<TopBar>`.
6. `screens/screens.jsx` — the six screen components (1 file, sections marked with `═══` banners — each section is one screen).

If a value the agent wants is not in `tokens.css`, **add it to `tokens.css` first**, then use the variable. Do not inline.

---

## 1. Global rules (apply to every refactored screen)

These are non-negotiable. Most existing screen code in production likely violates several.

| # | Rule | Why |
|---|---|---|
| G1 | **No 1px solid borders for sectioning.** Separate regions using `--surface-container-low` against `--surface` (tonal shift). 1px hairlines are allowed only inside a card/list to divide rows. | "No-Line" rule from design.txt §2 |
| G2 | **All accent color must come through `--accent` / `--accent-glow`.** The body element carries `data-accent="primary|secondary|tertiary"` and `tokens.css` resolves the variable. Never hard-code `#ba9eff`. | Tweakable accent + dark/light future-proofing |
| G3 | **Spacing uses `--d-*` density tokens** (`--d-1` … `--d-9`). They retune themselves under `data-density="compact|cozy|spacious"`. Never `padding: 24px`. | Density tweak |
| G4 | **Cards respond to `data-card="flat|glass|elevated"`** on `<body>`. Use the `.card` class — do not invent new card styles. | Card-style tweak |
| G5 | **Type uses `--font-ui` (Inter), `--font-mono` (JetBrains Mono), `--font-symbols` (Material Symbols Outlined).** Numeric IDs, hashes, counts, code, and tabular data go in `.mono`. Headlines and prose in default. | Editorial tech-stack |
| G6 | **Material Symbols are word-ligature glyphs**, not SVGs. `<span class="material-symbols-outlined">rocket_launch</span>`. The CSS rule already enables `font-feature-settings: "liga"` — do not remove it; if you do, every icon will render as raw text. | Glyph rendering |
| G7 | **Asymmetry is intentional.** Sidebar starts ~24px below the top of the viewport. Inspectors float and overlap the canvas. Cards align off-grid. Do not "tidy up" by snapping these into a clean column. | Editorial energy |
| G8 | **Glass surfaces** = `background: rgba(--surface-container-high-rgb, 0.8); backdrop-filter: blur(20px) saturate(1.2);` Use only on floating-over-content elements (inspectors, command palette, dropdowns). Not on full-bleed page chrome. | design.txt §2 |
| G9 | **AI / LLM affordances always use `--secondary` (indigo).** User-controlled inputs use `--tertiary` (magma orange). Selection / focus uses `--primary` (violet). Never mix. | Spectral palette duty |
| G10 | **Status colors** — `live/healthy` = `--acid-green`; `error/alert` = `--error`. Never decorate a card edge or background with these — they're for chips, dots, and small accents only. | Avoid SaaS-blue stoplight noise |

---

## 2. Screen-by-screen refactor instructions

Each section below describes:
- **Intent** — what the screen is for (in one line)
- **Source artifact** — where in the prototype to find the reference
- **Refactor in production** — the concrete changes the agent must make
- **Acceptance criteria** — what "done" looks like

### 2.1 Module Blueprint (read-only)

- **Intent:** A read-only "x-ray" of how a module's recipe is wired — steps, ops, inputs, edges. Authoring lives in Draft.
- **Source artifact:** `Prototype.html` → tab **Blueprint**. Code in `screens/screens.jsx` § `ScreenBlueprint`.
- **Refactor in production:**
  1. Replace the existing module-detail "graph tab" with the new layout: hero strip → recipe pills → 7-step rail → side inspector.
  2. Recipe pills are mutually exclusive radio segments, not tabs. Use the `.pill-row` / `.pill` styles.
  3. Steps are a vertical timeline. Each step is a `.step-row` with: index pill (mono), title, op-id (mono, dimmed), stage chip, and an inputs sub-list. Steps marked `ai: true` get a `--secondary` glow on the index pill.
  4. **Remove** any "edit step" affordance — this is read-only. Edits happen in Draft.
  5. Header actions: Dry Run (secondary), Export .nx (secondary), Clone to Deployment (primary, magma accent for write-action).
- **Acceptance criteria:**
  - Zero edit affordances visible.
  - Switching recipe pills swaps step list with no layout shift.
  - All numbers (step count, node count, edge count) render in mono.
  - "extension active" chip uses `--acid-green` dot.

### 2.2 Module Draft / Editor

- **Intent:** Author + iterate on a recipe. Live preview pane on the right, code/blueprint tree on the left, AI suggestions inline.
- **Source artifact:** `Prototype.html` → **Draft**. Code in `ScreenDraft`.
- **Refactor in production:**
  1. Convert the current 3-pane layout to a **2-pane split** (left: tree + step editor stack; right: live preview / output). The third pane (file tree) collapses into a 240px rail flush with the sidebar.
  2. Inline AI suggestions are pill-shaped, indigo (`--secondary`), and float **next to** the line of code that triggered them — never in a separate sidebar.
  3. Manual inputs (sliders, text fields the user types in) take magma (`--tertiary`) focus rings. Make sure form components support `data-role="manual"` on the wrapper, which switches the focus ring color.
  4. The "Run" button in the top-right of the editor is `btn-primary` and uses the `play_arrow` glyph.
  5. Drop any modal-based "settings" — settings live as a floating glass inspector on the right edge. See `.floating-inspector` in `screens.css`.
- **Acceptance criteria:**
  - AI suggestions are visually distinct (indigo) from manual inputs (magma) — no overlap.
  - Floating inspector overlaps the preview pane by ~80px on the left edge (asymmetry rule).
  - File tree rail does NOT have a 1px border — its `--surface-container-low` background does the work.

### 2.3 Deployments — Index

- **Intent:** Browse all deployments. Filter by status, owner, runtime. Click into one.
- **Source artifact:** `Prototype.html` → **Deployments**. Code in `ScreenDeployments`.
- **Refactor in production:**
  1. Replace the current data-table with a **card grid** (3 columns at ≥1280px, 2 at ≥960px, 1 below). Each card uses `.card` and renders: status chip → title → module + recipe meta → 3 micro-metrics row (req/s, p95, error %) → owner avatar stack.
  2. Filters live in a **sticky sub-header** below the page hero — pill-style, multi-select. No "Apply" button; filters apply on click.
  3. Search field is in the top bar (already part of `<Shell>` topbar) — do **not** add a second search field on the page.
  4. Empty state: large mono "0" + one-line copy + primary CTA. No illustrations.
- **Acceptance criteria:**
  - Cards re-flow at the breakpoints listed.
  - Status chips use only the four canonical kinds: `live`, `paused`, `failed`, `draft` (defined in `screens.css`).
  - Numeric metrics use `.mono` and tabular figures (`font-variant-numeric: tabular-nums`).

### 2.4 Deployments — Detail

- **Intent:** Single deployment. Live metrics + run history + the deployment's chat/extension surface (this is where the built-in extension UI surfaces inside a deployment).
- **Source artifact:** `Prototype.html` → **Deployment**. Code in `ScreenDeploymentDetail`.
- **Refactor in production:**
  1. Top: a **wide hero** with the deployment title, status chip, runtime ("GPU · A100 · 40GB"), and a row of three primary actions: Open Chat (primary, magma — write action), Pause (secondary), Logs (secondary).
  2. Body is a 2-column grid: left = run history list (ordered, latest on top, mono timestamps); right = the chat/extension surface (full-height, glass card if `data-card="glass"`).
  3. **Run history rows** are clickable — clicking pins that run's metrics into the chat surface header. Implement as a controlled selection in component state; pinned run is highlighted with a `--primary` left-edge gradient (3px wide, no border).
  4. The chat surface uses the same primitives as the Local LLM extension layout (§2.5) — extract them to a shared `<ChatSurface>` component during this refactor.
- **Acceptance criteria:**
  - Pinning a run does not scroll the page.
  - Chat surface is reused 1:1 with the Local LLM extension — same component, different props.
  - All timestamps mono + tabular.

### 2.5 Built-in Extension UI — Local LLM Chat

- **Intent:** First-party extension that ships with NexuDNN. Chat with a locally-loaded model. Reference for how 3rd-party extensions should be laid out.
- **Source artifact:** `Prototype.html` → **Local LLM**. Code in `ScreenExtensionLayout`.
- **Refactor in production:**
  1. Extract the chat layout into `<ChatSurface model="..." onSend={...} messages={...} />` and place it in a new `components/chat-surface.jsx`. **Both** §2.4 and §2.5 import from this single source.
  2. Message bubbles: user = right-aligned, `--surface-container-high` background; assistant = left-aligned, no background (just text + indigo "AI" eyebrow). No avatars.
  3. Code blocks inside assistant messages render in JetBrains Mono with a subtle indigo gutter on the left (3px gradient).
  4. Composer at the bottom is a single textarea with auto-grow up to 6 rows. The send button is icon-only, `arrow_upward` glyph, magma background — it lights up only when the field is non-empty.
  5. Model picker sits in the top-right of the surface, not in a settings modal. Click → glass dropdown.
- **Acceptance criteria:**
  - Same `<ChatSurface>` instance renders identically in §2.4 and §2.5.
  - Composer auto-grows but caps at 6 rows; overflow scrolls inside the textarea.
  - No avatars, no timestamps on individual messages.

### 2.6 Recipes — Catalog

- **Intent:** Browse all recipes (templates) the team has. Group by domain, filter by tag, click to start a new module from a recipe.
- **Source artifact:** `Prototype.html` → **Recipes**. Code in `ScreenRecipes`.
- **Refactor in production:**
  1. Replace any flat list with a **grouped grid**: each group is a `<Section>` with a number eyebrow (mono `01`, `02`, `03`) and a 2- or 3-column card grid inside.
  2. Each recipe card: glyph (Material Symbols, hued per `ModuleIcon` rules) → title → 1-line description → tag row → "Start module" hover-only secondary button at bottom-right.
  3. Tag row uses `.chip` styling but with `--surface-container-high` background (not the colored status variants).
  4. Add a **dense overview row** at the top: 4 stat tiles (total recipes, contributors, avg steps, last published). Numbers in oversized mono, label below in micro caps.
- **Acceptance criteria:**
  - At least 3 groups visible by default.
  - Card hover reveals the "Start module" button — it's not visible at rest. (Don't use `display: none`; use opacity transition so layout doesn't jump.)
  - Stat tiles' numbers wrap onto multiple lines correctly when the layout narrows.

---

## 3. Component-level changes outside the screens

These touch shared chrome and will affect every page in production.

### 3.1 `<Sidebar>` (`screens/shell.jsx`)

- Add support for **three variants** via prop: `expanded` (default), `rail` (icon-only, ~64px), `float` (detached pill, 16px from edges, glass).
- Active item indicator is a `--primary` gradient pill behind the row — **not** a left-edge bar.
- The sidebar must **not** start at `top: 0`. Leave a 24px gap from the top of the viewport. Per G7.
- Section headers inside the sidebar are micro caps (10px, `--on-surface-variant`, letter-spacing 0.08em).

### 3.2 `<TopBar>` (`screens/shell.jsx`)

- Breadcrumbs use `›` separators, not `/`. Last crumb is `--on-surface`; earlier crumbs are `--on-surface-variant`.
- Right side: search (cmd-K hint visible), notifications, profile. **No application logo** — the logo lives in the sidebar only.
- Topbar sits flush with the sidebar's top — they share a visual baseline.

### 3.3 Tokens (`styles/tokens.css`)

- The `--accent` variable swaps based on `data-accent` on `<body>`. Engineering must thread this attribute through their root layout.
- If a new color is needed, add it as a `--name` variable in `:root` first, then use it. Document the semantic duty in a comment above the variable.
- `--accent-glow` is `color-mix(in oklch, var(--accent) 28%, transparent)` — never set glows manually.

### 3.4 Density tokens

The full density scale is `--d-1` (4px at cozy) through `--d-9` (96px at cozy). Under `data-density="compact"` the scale shrinks ~75%; under `data-density="spacious"` it grows ~125%. Production must:
1. Replace every hard-coded `padding`, `margin`, `gap` with the appropriate `--d-*` token.
2. Default the body to `data-density="cozy"` (not `spacious`, which is a tweakable preview default).

---

## 4. Quality gates (run these before opening a PR)

1. **Token audit:** grep the production codebase for `#[0-9a-f]{3,6}` and `(\d+)px` outside `tokens.css`. The only surviving hex codes should be in `tokens.css` itself; the only surviving raw px values should be `1px` (hairlines) and the literal sidebar-rail width `64px`.
2. **Border audit:** grep for `border:` outside `tokens.css` and the explicitly-allowed list (focus rings, list-row dividers, input fields). Every other border is a violation of G1.
3. **Icon audit:** every Material Symbol must be inside `<span class="material-symbols-outlined">`. No SVG icon swaps without sign-off.
4. **Accent audit:** any usage of `var(--primary)`, `var(--secondary)`, `var(--tertiary)` directly in screen code (not via `--accent`) must match the duty rules in G9. `--secondary` only on AI affordances, `--tertiary` only on manual inputs.
5. **Tweak round-trip:** flip the body's `data-accent`, `data-density`, `data-card`, and `data-sidebar` attributes to all combinations. Layout must never break, and no element should "lose" its visual hierarchy in any combination.

---

## 5. What is NOT in scope

- The graph editor canvas itself (drag, zoom, node-creation interactions). Read-only blueprint only.
- Real-time data feeds, websockets, telemetry. Wire static fixtures into the new layouts.
- Mobile breakpoints below 960px. The existing prototype targets 1280–1920.
- Light theme. Spectral Graphite is dark-only by design.
- New iconography (custom SVGs). Use Material Symbols Outlined exclusively.

---

## 6. Recommended PR sequencing

To keep PRs reviewable, ship in this order — each is independently mergeable:

1. **Tokens + Shell** — port `tokens.css`, `shell.css`, `<Sidebar>`, `<TopBar>`. No screen changes yet.
2. **Module Blueprint** — smallest screen, exercises hero + section + chip primitives.
3. **Recipes** — exercises the section + card grid pattern.
4. **Deployments index** — exercises card grid + filters.
5. **Extract `<ChatSurface>`** — refactor only, no visual change.
6. **Deployments detail** — uses `<ChatSurface>` + run history.
7. **Local LLM extension** — uses `<ChatSurface>`, adds model picker.
8. **Module Draft** — biggest, leave for last; pulls everything together.

---

*Questions / decisions still open: ask the design owner before deviating. Do not invent new patterns to fill ambiguity — the design system is opinionated; that is the feature.*
