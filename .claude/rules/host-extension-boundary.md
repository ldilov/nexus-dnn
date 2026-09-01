# Host ↔ Extension Boundary (nexus-dnn — NON-NEGOTIABLE)

**Scope**: This rule applies **only to the `nexus-dnn` project**. It is project-local by explicit user direction (2026-04-21). Other projects have their own architectural constraints.

The host process is a generic runtime. Extensions are domain-specific consumers. The host MUST stay as decoupled as possible from any single extension.

## Core rule

**The host code base MUST NOT contain extension-specific logic, types, tables, routes, or file paths.** Extensions live outside the host's source tree and reach the host only through declared contracts (HTTP APIs, traits, manifest capabilities, storage-schema-contribute hooks).

If you are about to write an extension feature and your cursor is sitting inside a host file path — **stop**. The file is in the wrong place.

## What "host" means in this workspace

| Path | Audience | Extension-specific content allowed? |
|---|---|---|
| `crates/nexus-*/` (except extension-native Rust workers) | Host — shared infrastructure | **No.** No extension IDs, no extension-specific table names, no extension-shaped types. |
| `apps/web/` (entire tree outside `views/extensions/<generic>/`) | Host — generic UI shell | **No.** No hardcoded extension IDs in routes, views, or imports. |
| `apps/web/src/views/extensions/` (gallery + generic layout renderer only) | Host — generic extension rendering surface | **No.** Only framework code that can render ANY extension's declared UI. No per-extension subdirectories. |
| `extensions/builtin/<ext-id>/` | Extension — owned by that extension | **Yes.** Anything the extension needs. |
| `migrations/` (host SQLite migrations) | Host schema | **No.** No extension-specific tables here. |

### Pre-existing coupling in this repo (grandfathered, not acceptable in new code)

Audited 2026-04-21 — these files contain `local-llm`/`local_llm` string references that predate the formalised boundary rule. They are **technical debt**, not templates to follow:

- 13 host UI files under `apps/web/src/components/layout/` (chat_panel, model_picker, runtime_panel, thread_list, backend_selector, model_selector, generation_settings_form, etc.)
- 3 host services: `local_llm_chat.ts`, `local_llm_rpc.ts`, `event_streams.ts`
- 4 host crates: `nexus-api::handlers::ui_components`, `nexus-core::app`, `nexus-backend-runtimes::lib`, `nexus-backend-runtimes::llamacpp::installs_store`
- **`crates/nexus-local-llm-worker/` is an anomaly** — it's Rust code serving as the LLM extension's worker binary but physically lives in the host workspace. Treat it as grandfathered; do NOT add new LLM-specific logic into it. Future spec should migrate it out of `crates/` into an extension-native location.

Name-based heuristic: if a host-path file contains the string `"local-llm"`, `"rag"`, `"chat"`, `"my-extension"` — it is coupled. Even when it "works", that coupling is debt. Do not add more to it.

## What the host MAY expose (generic contracts only)

- `GET/POST /api/host/*` endpoints that serve **facts** (metadata, OS facts, capability snapshots) usable by any extension.
- **Traits** (Rust), **interfaces** (TS), **manifest schemas** that extensions implement.
- **Storage-schema-contribute** hooks: the host owns the storage engine but does not know what tables a given extension creates. Extensions declare schema in their manifest; the host runs their DDL under a namespaced prefix.
- **Generic routes** parameterised by extension id (e.g., `/extensions/:layoutId`) that render extension-declared UI without the host knowing which extension is rendering.

## The builtin composition bridge — `crates/nexus-builtins` (sole sanctioned coupling point)

Builtin (first-party) extensions are compiled into the single host binary. The startup-wiring seam that constructs their `RouterProvider`s (permitted by constitution XIII.3) lives in **exactly one crate: `crates/nexus-builtins`**. This is the ONLY host crate that may:

- declare `*-extension` path dependencies (the 4 builtin extension crates), or
- `use` extension construction types (provider resources, `EXTENSION_ID`, `host_contract` traits) — strictly for wiring, no business logic, no extension-id branching.

It exposes one generic entry point — `build_registry(BuiltinContext) -> SharedRegistry` — taking a struct of host-owned handles. No extension type appears in its public signature, so `nexus-core` and `nexus-api` stay extension-free. Spreading provider construction back into any other host crate is a merge blocker.

## What the host MUST NOT do

- Import an extension's types into host code. **Sole exemption:** `crates/nexus-builtins` (the composition bridge above), strictly for provider wiring.
- Create DB tables or columns named after a specific extension inside host migrations (`migrations/` folder).
- Register HTTP routes whose **path** hardcodes an extension id (e.g. `/api/v1/extensions/nexus.local-llm/threads` as a ROUTE DEFINED IN THE HOST — the host provides the `/api/v1/extensions/:ext-id/*` mount point; the extension owns everything after `:ext-id`).
- Reference an extension's sessionStorage/localStorage keys by literal.
- Compose UI views under `apps/web/src/views/` that only make sense for one extension.
- Create host crates named `nexus-<extension>-<something>` — that crate belongs in the extension's tree.

## Extension-owned storage — naming

When an extension declares tables via the storage-schema-contribute hook, every table MUST be prefixed with the extension id (safe-slug form):

```
ext_<extension_id_slug>__<table_name>
```

Examples:
- `ext_nexus_local_llm__chat_threads`
- `ext_nexus_local_llm__chat_messages`
- `ext_nexus_rag__document_index`

The host never writes to these tables, never migrates them, never knows their columns. Migration files for extension tables live in the extension's directory (`extensions/builtin/<ext-id>/storage/` or equivalent), not in the host's root `migrations/` folder.

## Extension-owned HTTP routes

Extensions expose their own HTTP surface. The host router mounts them under a generic prefix:

```
/api/v1/extensions/<ext-id>/...
```

The host provides the mount point and the ext-id routing. The extension owns everything after the ext-id segment. The host code never constructs or parses those sub-paths.

### Host-owned overlay under `/api/v1/extensions/{id}/*` (precedent)

A small number of host-owned routes ALSO live under the `:ext-id` mount point because they configure a *host*-managed resource that is keyed by extension id but generic in shape:

- `POST /api/v1/extensions/{id}/install` — install lifecycle (Spec 035, host-owned)
- `PATCH /api/v1/extensions/{id}/settings/idle_timeout` — lease idle-reaper timeout (Spec 051 PR-3, host-owned)

Rules for adding more:

1. The handler MUST be generic by `:id` — no extension-id literals in the handler module, no per-extension business logic.
2. The handler MUST resolve the extension id into host-owned resources (catalog entries, install records) and operate on those — never on extension-private state.
3. The host must own the underlying state being mutated. If the state is extension-private, the route belongs in the extension's router, not the host.

## LaunchSpec / AcquireOptions — `idle_reapable` broker exemption flag (Spec 051 PR-3)

The host's `LeaseManager` runs an idle reaper that releases leases idle longer than the per-install `idle_timeout` (operator opt-in, default `0` = disabled). Two contract fields gate the reaper:

- `AcquireOptions.idle_reapable: bool` (default `true`) — callers acquiring long-lived operator-pinned leases that should NEVER be reaped set this to `false` at acquire time. Threaded into `RegisterMeta::idle_reapable` and stored on the `Entry`.
- Activity tracking (`LeaseManager::activity_start` / `activity_end`) — the broker bumps `in_flight_count` around every `complete()` call so the reaper cannot release a lease mid-prompt. Callers that hold a lease across multiple RPCs MUST bump activity at the outer call boundary.

The `LeaseManager` API surface is keyed by `RuntimeInstallId`. The PATCH route resolves `extension_id → catalog entries → installs` and forwards the timeout per install — the manager stays extension-agnostic.

See `.claude-octopus/debates/spec-051-define-develop/known-limitations.md` for the in-memory restart paradox and the audit-grade behaviour gap that Spec 052 closes.

## Identity for cross-extension resources

Cross-extension identifiers (deployments, model install records, artifacts) are host-owned. Extensions reference them by id but never define their schema. When an extension stores its own records that relate to a host resource (e.g., a chat thread bound to a deployment), it uses `(extension_id, host_resource_id)` as the natural key — the host resource id is foreign by convention, not enforced via FK (soft foreign key, enforced in application code).

## When you find pre-existing coupling

Do not silently extend it. Coupling compounds. Either:

1. Keep the new work out of the host path even if nearby files are already coupled.
2. Flag the existing coupling as a known anti-pattern in the spec's Complexity Tracking section so the debt is visible.
3. Do a targeted refactor to extract the coupled surface into an extension before adding more to it (only when the refactor is in scope).

**Never add new extension-specific content to a host path because "it already has some there".**

## Review checklist for nexus-dnn

Before merging any PR that touches host-path files:

- [ ] No new extension-id strings in host code (grep for the extension's id — e.g. `grep -rn "local-llm\|local_llm" crates/ apps/web/src/ --exclude-dir=nexus-builtins`). `crates/nexus-builtins` is the sanctioned bridge and is excluded by design.
- [ ] No new DB tables or columns owned by a specific extension in `migrations/`.
- [ ] No new HTTP routes with hardcoded extension-ids in host routers.
- [ ] No new host crates named after an extension.
- [ ] **Builtin provider wiring lives ONLY in `crates/nexus-builtins`** — no other host crate declares a *production* `[dependencies]` entry on an extension crate, and none `use`s extension types in `src/`. Verify with `grep -rln "extensions/builtin/.*/rust" crates/*/Cargo.toml` — the only permitted matches are `crates/nexus-builtins/Cargo.toml` (production bridge) and `crates/nexus-api/Cargo.toml` **under `[dev-dependencies]` only** (grandfathered: the `spec_029_*` integration tests exercise the extension router via the dispatcher). The api entry MUST NOT move to `[dependencies]`; a non-dev match in any crate other than `nexus-builtins` is a merge blocker.
- [ ] No new files added to `crates/nexus-local-llm-worker/` (grandfathered — frozen for net-new work).
- [ ] Any extension-specific logic lives under `extensions/builtin/<ext-id>/` or is explicitly flagged as technical debt in the PR description.
- [ ] **Spec 035 surfaces stay generic** — `crates/nexus-extension-deps/`, `crates/nexus-api/src/handlers/extension_dependencies/`, and `apps/web/src/views/extension-settings/` MUST contain zero extension-id literals and zero step-type-specific business logic outside the matching handler module. Verified by `cargo test -p nexus-extension-deps --test boundary_test` (FR-060 + FR-005 spec-opacity guard).
- [ ] **Spec 051 PR-3 surfaces stay generic** — `crates/nexus-api/src/handlers/extension_settings/` MUST contain zero extension-id literals. `LeaseManager` (`crates/nexus-backend-runtimes/src/generic/leases/manager.rs`) MUST NOT reference extension ids — its public API is keyed by `RuntimeInstallId`. Verified by `grep -rn "local-llm\|local_llm\|nexus\\." crates/nexus-api/src/handlers/extension_settings/ crates/nexus-backend-runtimes/src/generic/leases/` (expect zero hits).

## Relation to the project constitution

This rule is a concrete expression of **Principle V — Extendability via Adapter Contracts** in `.specify/memory/constitution.md`, but sharpened for file-path discipline. If the two ever conflict, the constitution wins (it is the canonical governance document); raise an amendment to reconcile.
