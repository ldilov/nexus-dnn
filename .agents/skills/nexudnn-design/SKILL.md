---
name: nexudnn-design
description: Use this skill to generate well-branded interfaces and assets for NexuDNN (local-first AI runtime, "Spectral Graphite" dark design language), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

Key entry points:
- `readme.md` — product context, content fundamentals, visual foundations, iconography, hard rules G1–G10.
- `styles.css` — global CSS entry (imports all tokens + component classes). **Also link `tokens/fonts.css` directly** in any HTML page so the local webfonts resolve in all preview environments.
- `components/` — React primitives (Button, chips, forms, navigation shell, composite cards) with `.d.ts` contracts and `.prompt.md` usage notes.
- `ui_kits/nexudnn/` — full click-through recreation of the app (Home, Modules, Deployments, Backends, Model Foundry, the reworked Extensions gallery + Dependencies installer, Blueprint).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Non-negotiables when designing for NexuDNN: dark only; tonal surfaces instead of borders; all accent through `var(--accent)`; indigo = AI, magma = user write-actions, violet = selection; status colors on chips/dots only; machine text in JetBrains Mono; Material Symbols Outlined ligature icons only; spacing through `--d-*` density tokens.
