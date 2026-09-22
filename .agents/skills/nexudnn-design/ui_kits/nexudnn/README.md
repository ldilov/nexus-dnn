# NexuDNN UI kit

Full-screen recreation of the NexuDNN desktop app (Tauri + React), recreated from the production codebase (`web/`) and live screenshots, using the Spectral Graphite token + component layer.

Open `index.html` for the interactive click-through. The sidebar navigates between all eight surfaces; the screen persists across reloads.

| Screen | File | Notes |
|---|---|---|
| Home | `screens-a.jsx` → `ScreenHome` | Welcome hero, stat row, featured recipes grouped by extension |
| Modules | `screens-a.jsx` → `ScreenModules` | Catalog: extension modules + blank user module. "View Blueprint" → Blueprint |
| Deployments | `screens-a.jsx` → `ScreenDeployments` | Saved working states; "User modules only" shows the empty state |
| Backends | `screens-b.jsx` → `ScreenBackends` | llama.cpp (READY) + TensorRT-LLM (unavailable) |
| Model Foundry | `screens-b.jsx` → `ScreenFoundry` | Registry: mono searches, filter pill rows, model cards with file lists + amber Download |
| Blueprint | `screens-b.jsx` → `ScreenBlueprint` | Read-only x-ray; Recipe / Workflow graph views |
| **Extensions (reworked)** | `extensions.jsx` → `ScreenExtensions` | Spec-035 gallery: one chip per card, mono capability line, one orange signal ("Set up · N missing") |
| **Dependencies (reworked)** | `extensions.jsx` → `ScreenDeps` | Spec-035 installer with a state switcher covering all four cases: Installing / Failed / Paused / All set |

Support files: `shell.jsx` (sidebar + top bar), `kit.css` (screen compositions on top of `../../styles.css`).

The Extensions and Dependencies screens are the **canonical reworked versions** — they supersede the older toggle-card gallery shown in early app builds.
