# nexus-dnn — agent guide

<!-- bmad:context -->
<!-- Verified 2026-09-02 against f665167a. Managed by bmad-project-context; edits inside
     this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

Local-first AI runtime: Rust host crates plus a Tauri/React shell (`apps/web`). Capabilities ship as
extensions under `extensions/builtin/<ext>/` — `manifest.yaml` plus optional `rust/`, `web/`, and a
Python `worker/`; not every extension has all three. Dark "Spectral Graphite" design language
(`/nexudnn-design` skill). The live host runs as the `nexusdnn` container on the DGX Spark (GB10 aarch64).

## Policy

- Branch off `develop`: `feature/<slug>` and `bugfix/<slug>` from `develop`, `hotfix/<slug>` from `main`.
  Never commit feature work directly to `main` or `develop`. `develop` does not exist yet — create it
  from `main`. (`dgx` is the legacy integration branch `just dgx-deploy` builds from.)
- Conventional commit subjects (`feat(scope):`, `fix:`). Never add AI attribution — no `Co-Authored-By`,
  no "Generated with", no tool names. Neither rule is enforced; there is no commitlint or commit-msg hook.
- Never hand-edit `apps/web/src/api/generated/` — 85 ts-rs outputs. Change the Rust `#[derive(TS)]`
  type and run `cargo test -p nexus-api`.
- No extension-specific logic, types, routes, or table names in host paths (`crates/nexus-*`, `apps/web/`
  outside the generic extension renderer, root `migrations/`). Sole sanctioned bridge:
  `crates/nexus-builtins`. Extension tables are `ext_<ext_id_slug>__<table>`.
- Do not extend: `crates/nexus-local-llm-worker/` (grandfathered host-path anomaly),
  `extensions/builtin/nexus-video-longcat/` (slated for removal), `extensions/builtin/faceavatar/` (dormant).

## Where things are

- Host↔extension boundary, in full: `.claude/rules/host-extension-boundary.md`. Enforced on every PR by
  `.github/workflows/boundary-audit.yml`.
- Active plans: `docs/superpowers/plans/`. Contracts: `schemas/`. Governance: `.specify/memory/constitution.md`.
- Exclude from code search: `target/`, `graphify-out/`, `.agents/` (a duplicate of `.claude/skills/`),
  `docs/research/*-upstream/` (vendored third-party).

## Running and verifying

- `default-members = ["apps/web/src-tauri"]`, so a bare `cargo build|test|check` at root touches **one**
  crate of 34 — the Tauri shim — and proves nothing. Always pass `-p <crate>` or `--workspace`.
- Prefer `-p <crate>`: `--workspace` pulls in `nexus-core`, whose `build.rs` runs `npm install && npm run
  build` on `apps/web`, so even `cargo check --workspace` is a frontend build.
- Extension crate names differ from their directories: `-p svi2-pro-extension`, `-p emotion-tts-extension`,
  `-p nexus-local-llm-chat-history`.
- Adding `migrations/NNN_*.sql` is a two-file change — register it in
  `crates/nexus-storage/src/sqlite/migrations.rs` or it is silently never applied. Verify with
  `cargo test -p nexus-storage`.
- Web: `just web-verify <dir>`. Direct equivalents — `node node_modules/typescript/bin/tsc --noEmit`,
  `node node_modules/@biomejs/biome/bin/biome lint src`, `node node_modules/vitest/vitest.mjs run`.
  Not `node_modules/.bin/biome`; that is a shell script and `node` chokes on it.
- Use `biome lint`, not `biome check` — `check` adds ~200 formatter findings against the CRLF worktree.
  Lint is not clean either (emotion-tts carries 110 pre-existing errors); work from that baseline.
- `apps/web` has no linter configured, so `just web-verify apps/web` silently runs tsc and vitest only.
- Never run `pytest` from the repo root — there is no root config, three worker `tests/` packages collide
  on `import file mismatch`, and collection walks into `.nexus-data/`. Run
  `cd extensions/builtin/<ext>/worker && PYTHONPATH=src python -m pytest tests/ -q`, or `just ext-verify
  <ext>` for worker plus web. Add `-m "not smoke"` to skip GPU tests.
- svi2-pro worker: run `.venv/Scripts/python.exe -m pytest -q` (`.venv/bin/python` on Linux).
  `uv run pytest` re-syncs to base deps and strips torch.
- Python suites soft-skip on missing torch/ffmpeg/PIL instead of failing — green does not mean covered.
- A fresh clone has no `node_modules` in any web surface; install before `web-verify`, `ext-build`, or
  `dist-check`.
- Local run: `just install` (OS-aware; `just install-plan` shows which path). Frontend alone:
  `cd apps/web && pnpm dev` — :5173, proxying `/api` to :3000 — against `cargo host`.
- CI runs no typecheck, lint, formatter, coverage, or dependency audit. Merge-blocking is
  `boundary-audit.yml` and `audit-redesign.yml --only=boundary`; `just dist-check`, `just ext-verify`, and
  `cargo clippy` are manual only.
- Deploy: `just dgx-deploy [tag] [branch]` fetches, checks out `origin/<branch>`, builds the aarch64 image,
  and swaps the `nexusdnn` container only on success — the old one serves until then. Keeps the name and
  port 3000 so the cloudflared tunnel survives. `just dgx-tag` reports the live tag. SSH key defaults to
  `~/.ssh/.dgx_session_key`; `DGX_KEY`/`DGX_HOST`/`DGX_USER` override. `just --list` for the rest.

## Conventions that differ from defaults

- Extension UI is served from the manifest's `assets.root` (`web/dist`) at
  `/api/v1/extensions/<id>/ui/<file>`, and `web/dist/` is committed. The Dockerfile rebuilds it from
  source so prod reflects source; refresh the committed copy with `just ext-build <ext>` to keep local dev
  and the diff honest.
- New extension web dir? Add `web/pnpm-workspace.yaml` declaring every build-script dep under
  `allowBuilds:` (`esbuild: true`, plus `'@biomejs/biome': false`). pnpm aborts the in-image install on an
  undeclared one and the build falls back to stale committed dist.
- vanilla-extract class names are path-derived, so an `@media`-only change alters `dist/*.css` but leaves
  `dist/*.js` byte-identical.

## Known pitfalls

- Keep `just dgx-ssh` commands free of `$` and backticks — they expand in the local shell before the ssh
  hop. For anything with `$()` use `just dgx-api`, `just dgx-probe`, or `_dgx-exec`, which base64 the
  payload across.
- `dgx-deploy` prints `DEPLOY_OK` even when the health loop never returns 200. Read the health lines.
- The aarch64 build is long. Background it: `nohup bash -c 'just dgx-deploy' > deploy.log 2>&1 &`.
- The `git-lfs` post-checkout hook exits non-zero over non-login ssh though the checkout succeeds; the
  deploy recipe bypasses hooks and validates `HEAD == origin/<branch>` instead.
- `ext-build` silently skips an extension with no `node_modules`, and `dist-check` then reports OK.
- The worktree is CRLF via global `core.autocrlf`, so files show modified in `git status` with zero-line
  diffs. Trust `git diff`.
- `just ext-verify local-llm` fails — its tests are at `extensions/builtin/local-llm/tests/`, not under
  `worker/`. Run those from the repo root with `--asyncio-mode=auto`.

<!-- /bmad:context -->
