---
title: 'Content-versioned extension UI freshness'
type: 'bugfix'
created: '2026-10-13'
status: 'done'
route: 'oneshot'
review_loop_iteration: 1
context: []
---

<frozen-after-approval reason="user explicitly requested cache busting for updated extension UI">

## Intent

**Problem:** Rebuilt extension bundles, including the Sol update, retain fixed import URLs. The shell caches the catalog and custom-element registrations for the page lifetime, so HTTP cache headers alone do not refresh an already evaluated module.

**Approach:** Give each extension asset set a deterministic content revision in its URL directory, preserving that revision for sibling CSS and chunks. Fetch current catalog metadata without HTTP caching and check loaded extensions on focus, visibility and a bounded interval; reload the document once when their module or registration entry changes. Preserve saved choices, generic host boundaries, legacy asset URLs and recoverable offline behavior.

</frozen-after-approval>

## Implementation Notes

- Authorization: continue the existing approved dirty checkout and preserve Sol/default work plus unrelated FaceAvatar changes. No inference, user-data migration, push, deployment or forced host restart. The change is a scoped generic cache-freshness fix with no unresolved product choices or irreversible side effects; use the compact workflow route.
- Contract: catalog schema remains `1`, adds optional `asset_revision`, and emits `/api/v1/extensions/<id>/ui/_rev/<sha256>/<module>`. Hash sorted logical file paths plus bytes in the validated assets root, including CSS/chunks. Catalog is `no-store`; assets retain revalidation behavior, including legacy URLs. Version prefix validation must retain traversal and symlink containment. Do not label mutable historical revision routes immutable.
- Ownership DAG: frozen contract precedes independent Rust and TypeScript lanes. Rust owns `handlers/extension_ui.rs`, revision helper/DTO and asset-contract tests. TypeScript owns generic `services/extension_ui.ts`, catalog type and service tests. Root owns integration, shell build, checkpoint and rebuilt-host handoff. No overlapping writes; reviews follow handoff, final builds follow source freeze.
- Frontend keeps a short-lived catalog and coalesces in-flight requests. Successful registration records module URL and entry; focus/visible/poll refresh only reloads when a loaded registration changes, once per document. Initial catalogs, unloaded tags, unchanged bytes and network failures must not reload. Listener/timer cleanup is explicit for tests; fetch failures remain retryable.
- Given unchanged bytes, repeated catalog reads and host restarts must return the same revision. Given same-length JS or CSS-only changes, the revision and entry URL must change. Given versioned module URLs, sibling CSS/chunks remain in that revision namespace and legacy URLs still serve. Invalid prefixes and escaped symlinks are rejected.
- Given concurrent catalog/registration calls, requests/imports are coalesced. Given a changed loaded module/entry, focus/visible/poll refresh reloads once. Given initial/unloaded/unchanged/error states, it does not reload; offline checks retry later. Saved Native/Sage/Sol choices are untouched.
- Validation: scoped Rust HTTP contracts, service/component TypeScript tests, tsc and Biome; build shell and refresh prepared host. Existing service-worker precache includes index.html, so a shell build with changed hashed main entry changes worker bytes and bootstraps previously open production tabs; later extension-only updates are detected by catalog refresh.
- Implemented: deterministic streamed SHA256 over sorted asset paths and content, versioned directory routing with unchanged containment checks, optional revision metadata, uncached catalog and logged retryable failures. Content-derived weak asset ETags remain valid across the host's gzip/Brotli compression.
- Frontend verification: 20 service/component tests passed, owning TypeScript and scoped Biome passed, independent TypeScript review approved. Catalog expires after 30 seconds; loaded registrations check on focus/visibility and every 45 seconds while visible. New catalog/import races and reset cleanup are covered.
- Backend verification: 24 asset HTTP contracts plus 3 catalog contracts passed, including same-length JS/CSS changes, compression validators and real Windows escaping/cyclic junctions. Scoped rustfmt and diff checks passed. Strict Clippy remains blocked by preexisting warnings outside changed files; no warnings reference the new backend changes.
- Browser proof: three fresh Chromium contexts imported the production service with synthetic API fixtures. Each retained localStorage, loaded matching revised JS/CSS with exactly one reload, avoided registration/reload loops and retried after a failed refresh. Report: `scratch/cache-busting-20261013/output/browser-proof.json`. No inference or live-host changes.
- Shell build and CDN scan passed. Prior/new index SHA256: `a3cda996249d1bc650e58d126ba720a01f0a6e6bab5353aa26bc38247fe0e416` / `9757fec3b10b17255a128013739ab5318663cfccaea02e6a337abd336a2156dbd`. Prior/new service-worker SHA256: `ca41a1ffd161672535bd5e2c902553ff5a32241005a211a5ab61e550ae83ec3c` / `b989d3e9f917c745cb41424b100ac96aa2a3aa8edab1a00eb5483bbe4406d1ae`. Unchanged deployment build ID `dev`; changed index metadata alone produces the updated worker bytes.
- Final review fixes: bounded catalog fetch/body deadline at 15 seconds; removed loaded tags invalidate; a cancelable pre-reload event protects dirty workflow drafts until saved/reset or unmounted. Safe contained file/directory aliases remain supported with canonical containment and ancestry cycle checks; legacy `_rev/` files remain accessible. Frontend final 29 focused tests, TypeScript and scoped Biome passed; backend final 26 asset HTTP contracts passed plus earlier 3 catalog contracts. Unix-only file-symlink tests were not run on Windows.
- Independent final TypeScript and generic source/harness reviewers approved. Rust specialist's check passed, but its stop-on-failed-lint policy prevented source approval; generic reviewer supplied the final Rust source inspection. Strict Clippy baseline remains unchanged and failing outside these files.
- Final browser report uses source SHA256 `41d60331123abdfd21cd30cb0afbbd538861310c0f6c19a60f649b014006a8aa`; three contexts passed with one reload each and no errors. Mocked API routes disable browser HTTP caching, so this proves production-loader ESM/reload/CSS/settings behavior alongside actual backend HTTP contract tests, not a live deployment.
- Final locked release host build passed. Prepared host/helper refreshed at `scratch/ltx25/refine-check-20261012/`, 70,281,728 bytes, SHA256 `18392db007845ddc9af04661e628e6b57d5158f1fd13d73b238a150775da4810`; helper read-only validation passed and still requires closing the running target host. Final index SHA256 `84d13dedcef1ef5f29b6e0c0d32081c8a6b1b04d529aee4c2e2c9c4ba82cb1ba`; final worker SHA256 `1fea02c342f7b27eb35b9abe74a88cb022ad97fdf176dc0409e92b8fe4dd0036`. No inference, host replacement/restart, data migration, push or deployment performed.

## Review Triage Log

- 1 — high, patch: automatic refresh could discard an in-memory workflow draft. Dirty editor state now cancels the pre-reload event, with successful-save/reset/unmount and service retry coverage; final reviewer checked the save caller clears dirty state only after success.
- 2 — medium, patch: a stalled shared request could block every later check and registration. The 15-second AbortController remains active through body parsing and clears in finally; timeout, cleanup and retry tests passed.
- 3 — low, defer: historical revision paths intentionally serve the current tree with revalidation. Mixed lazy chunk generations during in-place replacement were already possible with stable legacy URLs; retaining immutable asset snapshots requires a separate deployment/storage lifecycle. Recorded in deferred work; no immutable caching claim is made.
- 4 — low, reject: every catalog read hashes each unique asset root, so concurrent clients can repeat IO. Current local asset sizes and bounded visible polling do not demonstrate a material bottleneck; cross-request invalidation/cache ownership adds complexity and can miss same-length edits. Keep deterministic streaming content checks and defer optimization until measured need.
- 5 — medium, patch: rejecting all symlinks broke previously valid contained assets. Canonical target containment and per-recursion ancestry checks now permit safe aliases while rejecting escape/cycle cases; real Windows junction regressions passed.
- 6 — medium, patch: disappearance of a loaded registration retained obsolete code forever. Missing loaded tags now request refresh; initial/unloaded omissions remain harmless. Removal and guard retry tests passed.
- 7 — low, patch: `_rev/` was not reserved and valid legacy assets could fail. Existing raw files take precedence, followed by the shared canonical containment guards; both legacy and outer-versioned forms passed HTTP regression coverage.
