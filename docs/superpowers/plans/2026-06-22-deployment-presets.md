# Host-Owned Deployment Presets — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a host-owned, recipe-scoped "Presets" feature so a deployment's full configuration can be saved under a name and re-applied (replacing all settings) on any deployment of the same recipe — generic across every extension.

**Architecture:** A preset is a named, recipe-keyed snapshot of a deployment's Export envelope stored in a new host table `deployment_presets`. "Save" reuses `DeploymentExportService`; "Apply" reuses the existing `import_into` / `replace_in_place` path (inherits module-mismatch guard, per-bundle schema 422, missing-dep diagnostics, atomicity, secret-scan). `recipe_key` = the normalized module binding the import guard already keys on, so any listed preset is guaranteed apply-compatible.

**Tech Stack:** Rust (axum, sqlx/SQLite, async-trait, thiserror), React + TypeScript (SWR, sonner, vitest + jsdom + @testing-library/react, vanilla-extract CSS).

**Design doc:** `docs/superpowers/specs/2026-06-22-deployment-presets-design.md`

---

## File Structure

**PR1 — Host storage**
- Create: `migrations/025_deployment_presets.sql` — the table + index.
- Modify: `crates/nexus-storage/src/sqlite/migrations.rs` — register migration 025.
- Modify: `crates/nexus-storage/src/sqlite/deployments.rs` — `RawPreset` + 5 `DeploymentMappers` preset methods + `map_preset_row`.
- Modify: `crates/nexus-storage/src/lib.rs` — re-export `RawPreset`.
- Modify: `crates/nexus-deployments/src/repository.rs` — `PresetRow`, `NewPreset`, 5 trait methods.
- Modify: `crates/nexus-deployments/src/sqlite_repo.rs` — implement the 5 methods + `to_preset_row`.
- Modify: `crates/nexus-deployments/src/error.rs` — `PresetNotFound`, `PresetNameConflict`, `PresetUnsupported`.
- Create: `crates/nexus-storage/tests/migration_025_schema.rs` — schema presence test.
- Create: `crates/nexus-deployments/tests/deployment_presets_repo.rs` — repo CRUD tests.

**PR2 — Host service + routes**
- Modify: `crates/nexus-deployments/src/service/export.rs` — `pub fn envelope_contains_secret`.
- Create: `crates/nexus-deployments/src/service/preset.rs` — `recipe_key_of` + `DeploymentPresetService`.
- Modify: `crates/nexus-deployments/src/service/mod.rs` — wire `preset` module.
- Modify: `crates/nexus-api/src/handlers/deployments/handlers.rs` — extract `perform_import_into`, add 5 preset routes + handlers + error arms.
- Create: `crates/nexus-deployments/tests/deployment_presets_service.rs` — service tests.

**PR3 — Web (host shell)**
- Create: `apps/web/src/services/deployment_presets.ts` — client.
- Create: `apps/web/src/services/deployment_presets.test.ts` — client tests.
- Create: `apps/web/src/views/deployments/detail/preset_menu.tsx` + `preset_menu.css.ts` — header dropdown.
- Create: `apps/web/src/views/deployments/detail/preset_menu.test.tsx` — component test.
- Create: `apps/web/src/views/deployments/detail/save_preset_dialog.tsx` — name/description modal.
- Modify: `apps/web/src/views/deployments/detail/detail.ui.tsx` — render a `presetMenu` slot in header actions.
- Modify: `apps/web/src/views/deployments/detail/detail.view.tsx` — preset state, SWR list, handlers, dialogs, save-from-import.

---

# PR1 — Host Storage

### Task 1.1: Migration + register + schema test

**Files:**
- Create: `migrations/025_deployment_presets.sql`
- Modify: `crates/nexus-storage/src/sqlite/migrations.rs:151-156` (insert a new block before `Ok(())`)
- Test: `crates/nexus-storage/tests/migration_025_schema.rs`

- [ ] **Step 1: Write the failing schema test**

Create `crates/nexus-storage/tests/migration_025_schema.rs`:

```rust
use nexus_storage::SqliteDatabase;

#[tokio::test]
async fn migration_025_creates_presets_table_and_index() {
    let db = SqliteDatabase::new("sqlite::memory:").await.unwrap();
    let table = sqlx::query(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='deployment_presets'",
    )
    .fetch_optional(db.pool())
    .await
    .unwrap();
    assert!(table.is_some(), "deployment_presets table missing after migration 025");

    let index = sqlx::query(
        "SELECT name FROM sqlite_master WHERE type='index' AND name='idx_deployment_presets_recipe_key'",
    )
    .fetch_optional(db.pool())
    .await
    .unwrap();
    assert!(index.is_some(), "idx_deployment_presets_recipe_key missing after migration 025");
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test -p nexus-storage --test migration_025_schema`
Expected: FAIL — table `deployment_presets` missing (migration not registered yet).

- [ ] **Step 3: Create the migration file**

Create `migrations/025_deployment_presets.sql`:

```sql
-- Migration 025 — Host-owned, recipe-keyed deployment presets.
-- A preset is a named snapshot of a deployment's full Export envelope
-- (payload_json is opaque to the host). recipe_key scopes a preset to a recipe
-- family (the deployment's normalized module binding) so it can be applied to
-- any deployment sharing that binding. No FK to deployments: presets outlive
-- any single deployment (recipe-wide library).

CREATE TABLE IF NOT EXISTS deployment_presets (
    id                         TEXT PRIMARY KEY NOT NULL,
    recipe_key                 TEXT NOT NULL,
    source_extension_id        TEXT,
    name                       TEXT NOT NULL,
    description                TEXT,
    payload_json               TEXT NOT NULL,
    integrity_digest           TEXT NOT NULL,
    created_from_deployment_id TEXT,
    created_at                 TEXT NOT NULL,
    updated_at                 TEXT NOT NULL,
    UNIQUE (recipe_key, name)
);

CREATE INDEX IF NOT EXISTS idx_deployment_presets_recipe_key
    ON deployment_presets(recipe_key);
```

- [ ] **Step 4: Register the migration in the runner**

In `crates/nexus-storage/src/sqlite/migrations.rs`, immediately after the `024_deployment_extension_settings.sql` block (the one ending at line 156) and before `Ok(())`, add:

```rust
    execute_migration_statements(
        pool,
        include_str!("../../../../migrations/025_deployment_presets.sql"),
        false,
    )
    .await?;
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `cargo test -p nexus-storage --test migration_025_schema --test migrations_numbering`
Expected: PASS (both the new schema test and the existing `migrations_numbering` test, which asserts monotonic numbering AND that `/025_` is referenced in `run_migrations`).

- [ ] **Step 6: Commit**

```bash
git add migrations/025_deployment_presets.sql crates/nexus-storage/src/sqlite/migrations.rs crates/nexus-storage/tests/migration_025_schema.rs
git commit -m "feat(deployments): add deployment_presets host table (migration 025)"
```

---

### Task 1.2: `DeploymentMappers` preset SQL + re-export

**Files:**
- Modify: `crates/nexus-storage/src/sqlite/deployments.rs` (add methods inside `impl DeploymentMappers`, add `RawPreset` struct + `map_preset_row` near the other raw structs ~line 907-939)
- Modify: `crates/nexus-storage/src/lib.rs:18-21` (re-export `RawPreset`)
- Test: covered by Task 1.3's repo test (the raw layer has no separate trait; exercise it through `SqliteDeploymentRepository`).

- [ ] **Step 1: Add the `RawPreset` struct + mapper**

In `crates/nexus-storage/src/sqlite/deployments.rs`, after the `RawExtensionSettings` struct (ends line 915) add:

```rust
pub struct RawPreset {
    pub id: String,
    pub recipe_key: String,
    pub source_extension_id: Option<String>,
    pub name: String,
    pub description: Option<String>,
    pub payload_json: String,
    pub integrity_digest: String,
    pub created_from_deployment_id: Option<String>,
    pub created_at: String,
    pub updated_at: String,
}
```

And after `map_extension_settings_row` (ends line 939) add:

```rust
fn map_preset_row(r: &sqlx::sqlite::SqliteRow) -> RawPreset {
    RawPreset {
        id: r.try_get("id").unwrap_or_default(),
        recipe_key: r.try_get("recipe_key").unwrap_or_default(),
        source_extension_id: r
            .try_get::<Option<String>, _>("source_extension_id")
            .ok()
            .flatten(),
        name: r.try_get("name").unwrap_or_default(),
        description: r.try_get::<Option<String>, _>("description").ok().flatten(),
        payload_json: r.try_get("payload_json").unwrap_or_default(),
        integrity_digest: r.try_get("integrity_digest").unwrap_or_default(),
        created_from_deployment_id: r
            .try_get::<Option<String>, _>("created_from_deployment_id")
            .ok()
            .flatten(),
        created_at: r.try_get("created_at").unwrap_or_default(),
        updated_at: r.try_get("updated_at").unwrap_or_default(),
    }
}
```

- [ ] **Step 2: Add the 5 `DeploymentMappers` methods**

Inside `impl DeploymentMappers` (e.g. after `record_run_outcome`, before the closing `}` at line 864) add:

```rust
    #[allow(clippy::too_many_arguments)]
    pub async fn insert_preset(
        &self,
        id: &str,
        recipe_key: &str,
        source_extension_id: Option<&str>,
        name: &str,
        description: Option<&str>,
        payload_json: &str,
        integrity_digest: &str,
        created_from_deployment_id: Option<&str>,
        created_at: &str,
        updated_at: &str,
    ) -> Result<(), StorageError> {
        sqlx::query(
            "INSERT INTO deployment_presets (id, recipe_key, source_extension_id, name, description, payload_json, integrity_digest, created_from_deployment_id, created_at, updated_at) \
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        )
        .bind(id)
        .bind(recipe_key)
        .bind(source_extension_id)
        .bind(name)
        .bind(description)
        .bind(payload_json)
        .bind(integrity_digest)
        .bind(created_from_deployment_id)
        .bind(created_at)
        .bind(updated_at)
        .execute(&self.pool)
        .await?;
        Ok(())
    }

    pub async fn list_presets_by_recipe_key(
        &self,
        recipe_key: &str,
    ) -> Result<Vec<RawPreset>, StorageError> {
        let rows = sqlx::query(
            "SELECT id, recipe_key, source_extension_id, name, description, payload_json, integrity_digest, created_from_deployment_id, created_at, updated_at \
             FROM deployment_presets WHERE recipe_key = ? ORDER BY name",
        )
        .bind(recipe_key)
        .fetch_all(&self.pool)
        .await?;
        Ok(rows.iter().map(map_preset_row).collect())
    }

    pub async fn get_preset(&self, id: &str) -> Result<Option<RawPreset>, StorageError> {
        let row = sqlx::query(
            "SELECT id, recipe_key, source_extension_id, name, description, payload_json, integrity_digest, created_from_deployment_id, created_at, updated_at \
             FROM deployment_presets WHERE id = ?",
        )
        .bind(id)
        .fetch_optional(&self.pool)
        .await?;
        Ok(row.map(|r| map_preset_row(&r)))
    }

    pub async fn update_preset_meta(
        &self,
        id: &str,
        name: &str,
        description: Option<&str>,
        updated_at: &str,
    ) -> Result<u64, StorageError> {
        let res = sqlx::query(
            "UPDATE deployment_presets SET name = ?, description = ?, updated_at = ? WHERE id = ?",
        )
        .bind(name)
        .bind(description)
        .bind(updated_at)
        .bind(id)
        .execute(&self.pool)
        .await?;
        Ok(res.rows_affected())
    }

    pub async fn delete_preset(&self, id: &str) -> Result<u64, StorageError> {
        let res = sqlx::query("DELETE FROM deployment_presets WHERE id = ?")
            .bind(id)
            .execute(&self.pool)
            .await?;
        Ok(res.rows_affected())
    }
```

- [ ] **Step 3: Re-export `RawPreset`**

In `crates/nexus-storage/src/lib.rs`, change the `pub use sqlite::deployments::{...}` block (lines 18-21) to include `RawPreset`:

```rust
pub use sqlite::deployments::{
    DeploymentMappers, DeploymentRowRaw, RawExtensionSettings, RawPreset, ReplaceInPlaceSettings,
    RevisionRowRaw,
};
```

- [ ] **Step 4: Verify it compiles**

Run: `cargo check -p nexus-storage`
Expected: compiles clean (no warnings).

- [ ] **Step 5: Commit**

```bash
git add crates/nexus-storage/src/sqlite/deployments.rs crates/nexus-storage/src/lib.rs
git commit -m "feat(storage): deployment_presets CRUD on DeploymentMappers"
```

---

### Task 1.3: Domain types + trait methods + sqlite_repo impl + repo tests

**Files:**
- Modify: `crates/nexus-deployments/src/error.rs:6-39` (3 new variants)
- Modify: `crates/nexus-deployments/src/repository.rs` (add `PresetRow`, `NewPreset` near the other structs; add 5 trait methods at the end of the trait, before line 402's closing `}`)
- Modify: `crates/nexus-deployments/src/sqlite_repo.rs` (import additions + 5 impl methods + `to_preset_row`)
- Test: `crates/nexus-deployments/tests/deployment_presets_repo.rs`

- [ ] **Step 1: Write the failing repo test**

Create `crates/nexus-deployments/tests/deployment_presets_repo.rs`:

```rust
use nexus_deployments::repository::{DeploymentRepository, NewPreset};
use nexus_deployments::sqlite_repo::SqliteDeploymentRepository;
use nexus_storage::{DeploymentMappers, SqliteDatabase};
use std::sync::Arc;

async fn repo() -> Arc<dyn DeploymentRepository> {
    let db = SqliteDatabase::new("sqlite::memory:").await.unwrap();
    Arc::new(SqliteDeploymentRepository::new(DeploymentMappers::new(
        db.pool().clone(),
    )))
}

fn new_preset(id: &str, recipe_key: &str, name: &str) -> NewPreset {
    NewPreset {
        id: id.into(),
        recipe_key: recipe_key.into(),
        source_extension_id: Some("test.extension".into()),
        name: name.into(),
        description: Some("desc".into()),
        payload_json: r#"{"package_version":1}"#.into(),
        integrity_digest: "abc".into(),
        created_from_deployment_id: Some("dep_x".into()),
        created_at: "2026-06-22T00:00:00Z".into(),
        updated_at: "2026-06-22T00:00:00Z".into(),
    }
}

#[tokio::test]
async fn insert_get_list_scopes_by_recipe_key() {
    let repo = repo().await;
    repo.insert_preset(new_preset("p1", "rk-A", "alpha")).await.unwrap();
    repo.insert_preset(new_preset("p2", "rk-A", "beta")).await.unwrap();
    repo.insert_preset(new_preset("p3", "rk-B", "gamma")).await.unwrap();

    let a = repo.list_presets_by_recipe_key("rk-A").await.unwrap();
    assert_eq!(a.len(), 2, "rk-A has two presets");
    assert_eq!(a[0].name, "alpha", "ordered by name");
    assert_eq!(a[1].name, "beta");

    let one = repo.get_preset("p1").await.unwrap();
    assert_eq!(one.recipe_key, "rk-A");
    assert_eq!(one.payload_json, r#"{"package_version":1}"#);
}

#[tokio::test]
async fn get_missing_preset_is_not_found() {
    let repo = repo().await;
    let err = repo.get_preset("nope").await.unwrap_err();
    assert!(matches!(
        err,
        nexus_deployments::error::DeploymentError::PresetNotFound(_)
    ));
}

#[tokio::test]
async fn update_and_delete_report_not_found_on_missing() {
    let repo = repo().await;
    repo.insert_preset(new_preset("p1", "rk-A", "alpha")).await.unwrap();

    repo.update_preset_meta("p1", "renamed", None).await.unwrap();
    assert_eq!(repo.get_preset("p1").await.unwrap().name, "renamed");

    repo.delete_preset("p1").await.unwrap();
    assert!(matches!(
        repo.get_preset("p1").await.unwrap_err(),
        nexus_deployments::error::DeploymentError::PresetNotFound(_)
    ));
    assert!(matches!(
        repo.delete_preset("p1").await.unwrap_err(),
        nexus_deployments::error::DeploymentError::PresetNotFound(_)
    ));
}

#[tokio::test]
async fn unique_recipe_key_name_is_enforced() {
    let repo = repo().await;
    repo.insert_preset(new_preset("p1", "rk-A", "dup")).await.unwrap();
    // Same (recipe_key, name), different id — must violate the UNIQUE index.
    let err = repo.insert_preset(new_preset("p2", "rk-A", "dup")).await;
    assert!(err.is_err(), "UNIQUE(recipe_key, name) must reject a duplicate name");
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test -p nexus-deployments --test deployment_presets_repo`
Expected: FAIL to compile — `NewPreset`, `PresetNotFound`, and the trait methods don't exist yet.

- [ ] **Step 3: Add the error variants**

In `crates/nexus-deployments/src/error.rs`, add before the `Storage(...)` arm (line 36):

```rust
    #[error("preset {0} not found")]
    PresetNotFound(String),
    #[error("a preset named '{0}' already exists for this recipe")]
    PresetNameConflict(String),
    #[error("presets are not supported for this deployment: {0}")]
    PresetUnsupported(String),
```

- [ ] **Step 4: Add the domain types**

In `crates/nexus-deployments/src/repository.rs`, after `ExtensionSettingsRow` (ends line 251) add:

```rust
/// A persisted, recipe-keyed deployment preset. `payload_json` is the full
/// `ExportEnvelope` serialized as JSON — opaque to the host.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PresetRow {
    pub id: String,
    pub recipe_key: String,
    pub source_extension_id: Option<String>,
    pub name: String,
    pub description: Option<String>,
    pub payload_json: String,
    pub integrity_digest: String,
    pub created_from_deployment_id: Option<String>,
    pub created_at: String,
    pub updated_at: String,
}

/// Insert DTO for a new preset.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NewPreset {
    pub id: String,
    pub recipe_key: String,
    pub source_extension_id: Option<String>,
    pub name: String,
    pub description: Option<String>,
    pub payload_json: String,
    pub integrity_digest: String,
    pub created_from_deployment_id: Option<String>,
    pub created_at: String,
    pub updated_at: String,
}
```

- [ ] **Step 5: Add the 5 trait methods**

In `crates/nexus-deployments/src/repository.rs`, inside `trait DeploymentRepository`, just before the trait's closing `}` (after `replace_in_place`, line 402), add:

```rust

    /// Insert a new preset. The `UNIQUE(recipe_key, name)` index rejects a
    /// duplicate name within a recipe family (surfaced as a storage error;
    /// the service pre-checks for a clean `PresetNameConflict`).
    async fn insert_preset(&self, row: NewPreset) -> Result<(), DeploymentError>;

    /// All presets in a recipe family, ordered by name.
    async fn list_presets_by_recipe_key(
        &self,
        recipe_key: &str,
    ) -> Result<Vec<PresetRow>, DeploymentError>;

    /// Fetch one preset by id. `PresetNotFound` when absent.
    async fn get_preset(&self, id: &str) -> Result<PresetRow, DeploymentError>;

    /// Rename / re-describe a preset. `PresetNotFound` when absent.
    async fn update_preset_meta(
        &self,
        id: &str,
        name: &str,
        description: Option<&str>,
    ) -> Result<(), DeploymentError>;

    /// Delete a preset by id. `PresetNotFound` when absent.
    async fn delete_preset(&self, id: &str) -> Result<(), DeploymentError>;
```

- [ ] **Step 6: Implement in `sqlite_repo.rs`**

In `crates/nexus-deployments/src/sqlite_repo.rs`, extend the `repository::{...}` import (lines 3-8) to add `NewPreset, PresetRow`:

```rust
use crate::repository::{
    DeploymentRepository, DeploymentRow, ExtensionSettingsRow, ListFilter, MetadataPatch,
    NewArtifactBinding, NewDeployment, NewModelBinding, NewParameter, NewPreset, NewRestoreDiagnostic,
    NewRevision, NewRunLink, NewRuntimeBinding, NewSnapshot, NewSourceLink, NewValidation,
    PresetRow, ReplaceInPlace, RevisionRow,
};
```

Add `RawPreset` to the `nexus_storage` imports (after line 11):

```rust
use nexus_storage::RawPreset;
```

Inside `impl DeploymentRepository for SqliteDeploymentRepository`, before the closing `}` of the impl (after `replace_in_place`, line 543), add:

```rust

    async fn insert_preset(&self, row: NewPreset) -> Result<(), DeploymentError> {
        self.inner
            .insert_preset(
                &row.id,
                &row.recipe_key,
                row.source_extension_id.as_deref(),
                &row.name,
                row.description.as_deref(),
                &row.payload_json,
                &row.integrity_digest,
                row.created_from_deployment_id.as_deref(),
                &row.created_at,
                &row.updated_at,
            )
            .await?;
        Ok(())
    }

    async fn list_presets_by_recipe_key(
        &self,
        recipe_key: &str,
    ) -> Result<Vec<PresetRow>, DeploymentError> {
        let raws = self.inner.list_presets_by_recipe_key(recipe_key).await?;
        Ok(raws.into_iter().map(to_preset_row).collect())
    }

    async fn get_preset(&self, id: &str) -> Result<PresetRow, DeploymentError> {
        self.inner
            .get_preset(id)
            .await?
            .map(to_preset_row)
            .ok_or_else(|| DeploymentError::PresetNotFound(id.to_owned()))
    }

    async fn update_preset_meta(
        &self,
        id: &str,
        name: &str,
        description: Option<&str>,
    ) -> Result<(), DeploymentError> {
        let now = chrono::Utc::now().to_rfc3339();
        let affected = self
            .inner
            .update_preset_meta(id, name, description, &now)
            .await?;
        if affected == 0 {
            return Err(DeploymentError::PresetNotFound(id.to_owned()));
        }
        Ok(())
    }

    async fn delete_preset(&self, id: &str) -> Result<(), DeploymentError> {
        let affected = self.inner.delete_preset(id).await?;
        if affected == 0 {
            return Err(DeploymentError::PresetNotFound(id.to_owned()));
        }
        Ok(())
    }
```

And after the `to_settings_row` helper (ends line 556) add:

```rust
fn to_preset_row(raw: RawPreset) -> PresetRow {
    PresetRow {
        id: raw.id,
        recipe_key: raw.recipe_key,
        source_extension_id: raw.source_extension_id,
        name: raw.name,
        description: raw.description,
        payload_json: raw.payload_json,
        integrity_digest: raw.integrity_digest,
        created_from_deployment_id: raw.created_from_deployment_id,
        created_at: raw.created_at,
        updated_at: raw.updated_at,
    }
}
```

- [ ] **Step 7: Run tests to verify they pass**

Run: `cargo test -p nexus-deployments --test deployment_presets_repo`
Expected: PASS (all 4 tests).

- [ ] **Step 8: Commit**

```bash
git add crates/nexus-deployments/src/error.rs crates/nexus-deployments/src/repository.rs crates/nexus-deployments/src/sqlite_repo.rs crates/nexus-deployments/tests/deployment_presets_repo.rs
git commit -m "feat(deployments): preset repository trait + sqlite impl + errors"
```

---

# PR2 — Host Service + Routes

### Task 2.1: Expose envelope secret-scan helper

**Files:**
- Modify: `crates/nexus-deployments/src/service/export.rs` (add a `pub fn` reusing the existing private `contains_secret`)
- Test: inline `#[cfg(test)]` in `export.rs`

- [ ] **Step 1: Write the failing unit test**

At the bottom of `crates/nexus-deployments/src/service/export.rs` add:

```rust
#[cfg(test)]
mod secret_scan_tests {
    use super::*;
    use serde_json::json;

    fn env(deployment: serde_json::Value, settings: serde_json::Value) -> ExportEnvelope {
        ExportEnvelope {
            package_version: 1,
            deployment,
            revisions: vec![json!({})],
            extension_settings: vec![ExtensionSettingsBundle {
                extension_id: "x".into(),
                settings,
                schema_fingerprint: None,
            }],
            integrity: Integrity { hash_algo: "x".into(), digest: "0".repeat(64) },
        }
    }

    #[test]
    fn flags_secret_in_settings_and_passes_clean() {
        assert!(envelope_contains_secret(&env(json!({}), json!({"api_key": "sk-1"}))));
        assert!(!envelope_contains_secret(&env(json!({"display_name": "ok"}), json!({"speed": 1.5}))));
    }
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test -p nexus-deployments --lib secret_scan_tests`
Expected: FAIL — `envelope_contains_secret` not found.

- [ ] **Step 3: Add the helper**

In `crates/nexus-deployments/src/service/export.rs`, after the `contains_secret` fn (ends line 116) add:

```rust
/// Re-scan a fully-formed envelope for secret-like keys/values. The host export
/// path already scans at build time; this guards the save-from-import preset
/// path, where the envelope comes from a client-supplied file.
pub fn envelope_contains_secret(envelope: &ExportEnvelope) -> bool {
    if contains_secret(&envelope.deployment) || envelope.revisions.iter().any(contains_secret) {
        return true;
    }
    match serde_json::to_value(&envelope.extension_settings) {
        Ok(v) => contains_secret(&v),
        // Unserializable settings are anomalous — treat as unsafe.
        Err(_) => true,
    }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cargo test -p nexus-deployments --lib secret_scan_tests`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add crates/nexus-deployments/src/service/export.rs
git commit -m "feat(deployments): expose envelope_contains_secret for preset save-from-import"
```

---

### Task 2.2: `recipe_key_of` + `DeploymentPresetService`

**Files:**
- Create: `crates/nexus-deployments/src/service/preset.rs`
- Modify: `crates/nexus-deployments/src/service/mod.rs:1-15`
- Test: `crates/nexus-deployments/tests/deployment_presets_service.rs` (created here) + inline `recipe_key_of` unit tests

- [ ] **Step 1: Write the failing service test**

Create `crates/nexus-deployments/tests/deployment_presets_service.rs`:

```rust
use nexus_deployments::id::DeploymentId;
use nexus_deployments::repository::DeploymentRepository;
use nexus_deployments::service::preset::DeploymentPresetService;
use nexus_deployments::service::save::{DeploymentSaveService, SaveRequest, SourceRef};
use nexus_deployments::sqlite_repo::SqliteDeploymentRepository;
use nexus_deployments::state::MappingState;
use nexus_storage::{DeploymentMappers, SqliteDatabase};
use serde_json::json;
use std::sync::Arc;

async fn repo() -> Arc<dyn DeploymentRepository> {
    let db = SqliteDatabase::new("sqlite::memory:").await.unwrap();
    Arc::new(SqliteDeploymentRepository::new(DeploymentMappers::new(
        db.pool().clone(),
    )))
}

async fn new_deployment(repo: &Arc<dyn DeploymentRepository>, slug: &str) -> DeploymentId {
    let req = SaveRequest {
        display_name: slug.into(),
        slug: slug.into(),
        workspace_id: None,
        description: None,
        tags: vec![],
        created_from_surface: "api".into(),
        save_mode: "create".into(),
        source: SourceRef {
            workflow_id: Some("wf1".into()),
            workflow_version: None,
            recipe_id: None,
            recipe_version: None,
            extension_id: None,
            source_kind: "workflow".into(),
        },
        workflow_payload: json!({"x": 1}),
        runtime_binding: None,
        model_binding: None,
        parameters: vec![],
        artifacts: vec![],
        mapping_state: MappingState::FullyMapped,
        ui_restore_json: None,
        execution_policy_json: None,
    };
    let (saved, _) = DeploymentSaveService::new(repo.clone()).save(req).await.unwrap();
    saved.deployment_id
}

const RK: &str = "nexus.test.recipe";

#[tokio::test]
async fn create_from_deployment_snapshots_settings_under_recipe_key() {
    let repo = repo().await;
    let dep = new_deployment(&repo, "a").await;
    repo.upsert_extension_settings(&dep, "test.ext", r#"{"speed":1.5}"#, None)
        .await
        .unwrap();

    let svc = DeploymentPresetService::new(repo.clone());
    let row = svc
        .create_from_deployment(&dep, RK, Some("test.ext"), "Cinematic", Some("nice"))
        .await
        .unwrap();

    assert_eq!(row.recipe_key, RK);
    assert_eq!(row.name, "Cinematic");
    // payload is the export envelope; it must contain the snapshot settings.
    assert!(row.payload_json.contains("\"speed\""), "payload carries settings");

    let listed = svc.list(RK).await.unwrap();
    assert_eq!(listed.len(), 1);
    assert_eq!(listed[0].id, row.id);
}

#[tokio::test]
async fn duplicate_name_in_same_recipe_is_conflict() {
    let repo = repo().await;
    let dep = new_deployment(&repo, "a").await;
    let svc = DeploymentPresetService::new(repo.clone());
    svc.create_from_deployment(&dep, RK, None, "dup", None).await.unwrap();
    let err = svc
        .create_from_deployment(&dep, RK, None, "dup", None)
        .await
        .unwrap_err();
    assert!(matches!(
        err,
        nexus_deployments::error::DeploymentError::PresetNameConflict(_)
    ));
}

#[tokio::test]
async fn create_from_envelope_rejects_secret_payload() {
    let repo = repo().await;
    let dep = new_deployment(&repo, "a").await;
    // Build a real envelope by snapshotting, then inject a secret into settings.
    repo.upsert_extension_settings(&dep, "test.ext", r#"{"api_key":"sk-leak"}"#, None)
        .await
        .unwrap();
    let envelope = nexus_deployments::service::export::DeploymentExportService::new(repo.clone())
        .export(&dep)
        .await;
    // Export itself blocks secrets, so synthesize an envelope to feed the API path.
    let env = nexus_deployments::service::export::ExportEnvelope {
        package_version: 1,
        deployment: json!({ "display_name": "x" }),
        revisions: vec![json!({})],
        extension_settings: vec![nexus_deployments::service::export::ExtensionSettingsBundle {
            extension_id: "test.ext".into(),
            settings: json!({ "password": "hunter2" }),
            schema_fingerprint: None,
        }],
        integrity: nexus_deployments::service::export::Integrity {
            hash_algo: "x".into(),
            digest: "0".repeat(64),
        },
    };
    let _ = envelope; // export(secret) already errors; this test targets the envelope path.
    let svc = DeploymentPresetService::new(repo.clone());
    let err = svc
        .create_from_envelope(&dep, RK, None, env, "FromFile", None)
        .await
        .unwrap_err();
    assert!(matches!(
        err,
        nexus_deployments::error::DeploymentError::ExportBlockedBySecret
    ));
}

#[tokio::test]
async fn rename_then_delete() {
    let repo = repo().await;
    let dep = new_deployment(&repo, "a").await;
    let svc = DeploymentPresetService::new(repo.clone());
    let row = svc.create_from_deployment(&dep, RK, None, "one", None).await.unwrap();

    let renamed = svc.rename(&row.id, "two", Some("d2")).await.unwrap();
    assert_eq!(renamed.name, "two");
    assert_eq!(renamed.description.as_deref(), Some("d2"));

    svc.delete(&row.id).await.unwrap();
    assert!(svc.list(RK).await.unwrap().is_empty());
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cargo test -p nexus-deployments --test deployment_presets_service`
Expected: FAIL to compile — `service::preset` module doesn't exist.

- [ ] **Step 3: Create the service module**

Create `crates/nexus-deployments/src/service/preset.rs`:

```rust
use crate::error::DeploymentError;
use crate::id::DeploymentId;
use crate::repository::{DeploymentRepository, DeploymentRow, NewPreset, PresetRow};
use crate::service::export::{DeploymentExportService, ExportEnvelope, envelope_contains_secret};
use chrono::Utc;
use std::sync::Arc;
use uuid::Uuid;

/// Derive the recipe-family key for a deployment — the normalized module
/// binding the import module-mismatch guard keys on. Recipe-wide presets are
/// scoped by this key, so any preset listed for a deployment is guaranteed to
/// pass the import binding check on apply.
///
/// Extension-backed deployments key by `source_extension_id`; user-workflow
/// deployments key by `workflow:<id>`; an unbound deployment has no recipe
/// family and does not support presets.
pub fn recipe_key_of(deployment: &DeploymentRow) -> Result<String, DeploymentError> {
    if let Some(ext) = deployment
        .source_extension_id
        .as_deref()
        .filter(|s| !s.is_empty())
    {
        return Ok(ext.to_owned());
    }
    if let Some(wf) = deployment
        .source_workflow_id
        .as_deref()
        .filter(|s| !s.is_empty())
    {
        return Ok(format!("workflow:{wf}"));
    }
    Err(DeploymentError::PresetUnsupported(
        "deployment has no module binding to scope presets by".into(),
    ))
}

pub struct DeploymentPresetService {
    repo: Arc<dyn DeploymentRepository>,
}

impl DeploymentPresetService {
    pub fn new(repo: Arc<dyn DeploymentRepository>) -> Self {
        Self { repo }
    }

    async fn ensure_name_free(
        &self,
        recipe_key: &str,
        name: &str,
        exclude_id: Option<&str>,
    ) -> Result<(), DeploymentError> {
        let existing = self.repo.list_presets_by_recipe_key(recipe_key).await?;
        if existing
            .iter()
            .any(|p| p.name == name && Some(p.id.as_str()) != exclude_id)
        {
            return Err(DeploymentError::PresetNameConflict(name.to_owned()));
        }
        Ok(())
    }

    /// Snapshot the deployment's current Export envelope as a named preset.
    pub async fn create_from_deployment(
        &self,
        deployment_id: &DeploymentId,
        recipe_key: &str,
        source_extension_id: Option<&str>,
        name: &str,
        description: Option<&str>,
    ) -> Result<PresetRow, DeploymentError> {
        self.ensure_name_free(recipe_key, name, None).await?;
        let envelope = DeploymentExportService::new(self.repo.clone())
            .export(deployment_id)
            .await?;
        self.persist(
            recipe_key,
            source_extension_id,
            name,
            description,
            envelope,
            Some(deployment_id.as_str()),
        )
        .await
    }

    /// Store a client-supplied envelope (from an import file) as a named preset.
    pub async fn create_from_envelope(
        &self,
        deployment_id: &DeploymentId,
        recipe_key: &str,
        source_extension_id: Option<&str>,
        envelope: ExportEnvelope,
        name: &str,
        description: Option<&str>,
    ) -> Result<PresetRow, DeploymentError> {
        if envelope.package_version != 1 {
            return Err(DeploymentError::InvalidEnvelope(format!(
                "unsupported package_version {}",
                envelope.package_version
            )));
        }
        if envelope.revisions.is_empty() {
            return Err(DeploymentError::InvalidEnvelope(
                "envelope contains no revisions".into(),
            ));
        }
        if envelope.integrity.digest.is_empty() {
            return Err(DeploymentError::InvalidEnvelope(
                "envelope integrity digest missing".into(),
            ));
        }
        if envelope_contains_secret(&envelope) {
            return Err(DeploymentError::ExportBlockedBySecret);
        }
        self.ensure_name_free(recipe_key, name, None).await?;
        self.persist(
            recipe_key,
            source_extension_id,
            name,
            description,
            envelope,
            Some(deployment_id.as_str()),
        )
        .await
    }

    async fn persist(
        &self,
        recipe_key: &str,
        source_extension_id: Option<&str>,
        name: &str,
        description: Option<&str>,
        envelope: ExportEnvelope,
        created_from_deployment_id: Option<&str>,
    ) -> Result<PresetRow, DeploymentError> {
        let now = Utc::now().to_rfc3339();
        let id = format!("depreset_{}", Uuid::now_v7());
        let payload_json = serde_json::to_string(&envelope)?;
        let row = NewPreset {
            id: id.clone(),
            recipe_key: recipe_key.to_owned(),
            source_extension_id: source_extension_id.map(str::to_owned),
            name: name.to_owned(),
            description: description.map(str::to_owned),
            payload_json,
            integrity_digest: envelope.integrity.digest.clone(),
            created_from_deployment_id: created_from_deployment_id.map(str::to_owned),
            created_at: now.clone(),
            updated_at: now,
        };
        self.repo.insert_preset(row).await?;
        self.repo.get_preset(&id).await
    }

    pub async fn list(&self, recipe_key: &str) -> Result<Vec<PresetRow>, DeploymentError> {
        self.repo.list_presets_by_recipe_key(recipe_key).await
    }

    pub async fn get(&self, preset_id: &str) -> Result<PresetRow, DeploymentError> {
        self.repo.get_preset(preset_id).await
    }

    pub async fn rename(
        &self,
        preset_id: &str,
        name: &str,
        description: Option<&str>,
    ) -> Result<PresetRow, DeploymentError> {
        let current = self.repo.get_preset(preset_id).await?;
        self.ensure_name_free(&current.recipe_key, name, Some(preset_id))
            .await?;
        self.repo
            .update_preset_meta(preset_id, name, description)
            .await?;
        self.repo.get_preset(preset_id).await
    }

    pub async fn delete(&self, preset_id: &str) -> Result<(), DeploymentError> {
        self.repo.delete_preset(preset_id).await
    }
}

#[cfg(test)]
mod recipe_key_tests {
    use super::*;

    fn row(ext: Option<&str>, wf: Option<&str>) -> DeploymentRow {
        DeploymentRow {
            id: DeploymentId::new_v7(),
            workspace_id: None,
            slug: "s".into(),
            display_name: "d".into(),
            description: None,
            state: "saved".into(),
            restore_state: "fully_restorable".into(),
            is_archived: false,
            is_favorite: false,
            created_at: "t".into(),
            updated_at: "t".into(),
            created_from_surface: "api".into(),
            current_revision_id: None,
            last_run_id: None,
            last_successful_run_id: None,
            last_failed_run_id: None,
            run_count: 0,
            notes_markdown: None,
            source_extension_id: ext.map(str::to_owned),
            source_workflow_id: wf.map(str::to_owned),
            deleted_at: None,
        }
    }

    #[test]
    fn prefers_extension_binding() {
        assert_eq!(recipe_key_of(&row(Some("nexus.video.svi2-pro"), Some("wf"))).unwrap(), "nexus.video.svi2-pro");
    }

    #[test]
    fn falls_back_to_workflow() {
        assert_eq!(recipe_key_of(&row(None, Some("wf-7"))).unwrap(), "workflow:wf-7");
    }

    #[test]
    fn empty_strings_are_unbound() {
        assert!(matches!(
            recipe_key_of(&row(Some(""), Some(""))).unwrap_err(),
            DeploymentError::PresetUnsupported(_)
        ));
    }
}
```

- [ ] **Step 4: Wire the module**

In `crates/nexus-deployments/src/service/mod.rs`, add `pub mod preset;` after `pub mod load;` (line 5) and `pub use preset::{DeploymentPresetService, recipe_key_of};` after the `load` re-export (line 13):

```rust
pub mod clone;
pub mod execute;
pub mod export;
pub mod import;
pub mod load;
pub mod preset;
pub mod save;
pub mod validate;

pub use clone::DeploymentCloneService;
pub use execute::DeploymentExecuteService;
pub use export::{DeploymentExportService, ExportEnvelope};
pub use import::DeploymentImportService;
pub use load::DeploymentLoadService;
pub use preset::{DeploymentPresetService, recipe_key_of};
pub use save::{DeploymentSaveService, SaveRequest, SavedDeployment};
pub use validate::DeploymentValidateService;
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `cargo test -p nexus-deployments --test deployment_presets_service --lib recipe_key_tests`
Expected: PASS (all service + recipe_key unit tests).

- [ ] **Step 6: Commit**

```bash
git add crates/nexus-deployments/src/service/preset.rs crates/nexus-deployments/src/service/mod.rs crates/nexus-deployments/tests/deployment_presets_service.rs
git commit -m "feat(deployments): DeploymentPresetService + recipe_key derivation"
```

---

### Task 2.3: Extract `perform_import_into` (refactor, no behavior change)

**Files:**
- Modify: `crates/nexus-api/src/handlers/deployments/handlers.rs:396-468` (replace `import_into` body; add `perform_import_into`)

- [ ] **Step 1: Add `perform_import_into` and slim `import_into`**

Replace the entire `import_into` fn (lines 396-468) with:

```rust
/// In-deployment import-replace. Replaces the target deployment's config (as a
/// new active revision) and all extension settings from the uploaded envelope,
/// keeping the deployment's identity and module binding. Destructive — the
/// frontend gates it behind a confirm dialog.
async fn import_into(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Json(body): Json<ImportBody>,
) -> impl IntoResponse {
    let did = match DeploymentId::from_str(&id) {
        Ok(d) => d,
        Err(_) => return bad_id_response(),
    };
    perform_import_into(&state, &did, body.envelope).await
}

/// Shared replace-in-place path used by both `POST /{id}/import` and
/// `POST /{id}/presets/{preset_id}/apply`. Pre-validates + host-recomputes each
/// bundle's schema fingerprint BEFORE any write (a 422 returns here, leaving the
/// deployment untouched), derives missing dependencies host-side, then runs the
/// atomic replace.
async fn perform_import_into(
    state: &AppState,
    did: &DeploymentId,
    mut envelope: nexus_deployments::service::export::ExportEnvelope,
) -> axum::response::Response {
    let repo = repo_for(state);
    let mut prepared = Vec::with_capacity(envelope.extension_settings.len());
    for bundle in &envelope.extension_settings {
        let fingerprint = match state
            .extension_registry
            .get_extension(&bundle.extension_id)
            .and_then(|ext| ext.manifest.config_schema)
        {
            Some(schema) => {
                if let Err(errors) =
                    nexus_extension::validate_settings_against_schema(&schema, &bundle.settings)
                {
                    return (
                        StatusCode::UNPROCESSABLE_ENTITY,
                        Json(ApiResponse::<()>::err(
                            StatusCode::UNPROCESSABLE_ENTITY,
                            "deployment.settings_schema_violation",
                            "deployment",
                            errors.join("; "),
                        )),
                    )
                        .into_response();
                }
                Some(config_schema_fingerprint(&schema))
            }
            None => None,
        };
        prepared.push(fingerprint);
    }
    for (bundle, fingerprint) in envelope.extension_settings.iter_mut().zip(prepared) {
        bundle.schema_fingerprint = fingerprint;
    }

    let missing = nexus_deployments::service::import::missing_extensions(&envelope, |id| {
        state.extension_registry.get_extension(id).is_some()
    });
    let svc = DeploymentImportService::new(repo);
    match svc.import_into(did, envelope, missing).await {
        Ok((res, _events)) => {
            #[derive(Serialize)]
            struct I {
                deployment_id: String,
                state: String,
                diagnostics_count: usize,
            }
            (
                StatusCode::OK,
                Json(ApiResponse::ok(I {
                    deployment_id: res.deployment_id.to_string(),
                    state: res.state,
                    diagnostics_count: res.diagnostics_count,
                })),
            )
                .into_response()
        }
        Err(e) => err_to_response(e),
    }
}
```

- [ ] **Step 2: Verify no behavior regression**

Run: `cargo test -p nexus-api`
Expected: PASS — existing import_into contract tests still green (pure extraction; the import_into path is unchanged).

- [ ] **Step 3: Commit**

```bash
git add crates/nexus-api/src/handlers/deployments/handlers.rs
git commit -m "refactor(api): extract perform_import_into for reuse by preset apply"
```

---

### Task 2.4: Preset routes + handlers + error arms

**Files:**
- Modify: `crates/nexus-api/src/handlers/deployments/handlers.rs` (imports, router, handlers, DTO)
- Modify: `crates/nexus-deployments/src/error.rs` err mapping is in `handlers.rs::err_to_response` — add arms there.

- [ ] **Step 1: Add imports + routes**

In `crates/nexus-api/src/handlers/deployments/handlers.rs`:

Change the routing import (line 8) to include `patch`:

```rust
use axum::routing::{get, patch, post};
```

Add the preset service import after line 15 (`...import::DeploymentImportService;`):

```rust
use nexus_deployments::service::preset::{DeploymentPresetService, recipe_key_of};
```

In `router()` (lines 33-55), add three routes inside the `Router::new()` chain, after the `/{id}/import` route (line 48):

```rust
        .route("/{id}/presets", get(list_presets).post(create_preset))
        .route(
            "/{id}/presets/{preset_id}",
            patch(rename_preset).delete(delete_preset),
        )
        .route("/{id}/presets/{preset_id}/apply", post(apply_preset))
```

- [ ] **Step 2: Add the error arms**

In `err_to_response` (lines 656-682), add these arms before the catch-all `_ =>` (line 678):

```rust
        PresetNotFound(_) => (StatusCode::NOT_FOUND, "deployment.preset_not_found"),
        PresetNameConflict(_) => (StatusCode::CONFLICT, "deployment.preset_name_conflict"),
        PresetUnsupported(_) => {
            (StatusCode::UNPROCESSABLE_ENTITY, "deployment.preset_unsupported")
        }
```

- [ ] **Step 3: Add the DTO + handlers**

Append to `crates/nexus-api/src/handlers/deployments/handlers.rs` (before `err_to_response`, ~line 656):

```rust
#[derive(Debug, Serialize)]
struct PresetSummaryDto {
    id: String,
    name: String,
    description: Option<String>,
    recipe_key: String,
    source_extension_id: Option<String>,
    created_at: String,
    updated_at: String,
}

fn preset_summary(p: nexus_deployments::repository::PresetRow) -> PresetSummaryDto {
    PresetSummaryDto {
        id: p.id,
        name: p.name,
        description: p.description,
        recipe_key: p.recipe_key,
        source_extension_id: p.source_extension_id,
        created_at: p.created_at,
        updated_at: p.updated_at,
    }
}

/// Resolve the deployment + its recipe_key, mapping errors to a response.
/// Returns `Err(response)` when the deployment is missing (404) or unbound (422).
async fn deployment_recipe_key(
    state: &AppState,
    id: &str,
) -> Result<(DeploymentId, nexus_deployments::repository::DeploymentRow, String), axum::response::Response>
{
    let did = DeploymentId::from_str(id).map_err(|_| bad_id_response())?;
    let repo = repo_for(state);
    let deployment = repo.fetch_deployment(&did).await.map_err(err_to_response)?;
    let recipe_key = recipe_key_of(&deployment).map_err(err_to_response)?;
    Ok((did, deployment, recipe_key))
}

async fn list_presets(State(state): State<AppState>, Path(id): Path<String>) -> impl IntoResponse {
    let (_did, _deployment, recipe_key) = match deployment_recipe_key(&state, &id).await {
        Ok(t) => t,
        Err(resp) => return resp,
    };
    let svc = DeploymentPresetService::new(repo_for(&state));
    match svc.list(&recipe_key).await {
        Ok(rows) => {
            #[derive(Serialize)]
            struct L {
                presets: Vec<PresetSummaryDto>,
            }
            (
                StatusCode::OK,
                Json(ApiResponse::ok(L {
                    presets: rows.into_iter().map(preset_summary).collect(),
                })),
            )
                .into_response()
        }
        Err(e) => err_to_response(e),
    }
}

#[derive(Debug, Deserialize)]
#[serde(tag = "source", rename_all = "snake_case")]
enum CreatePresetBody {
    Current {
        name: String,
        #[serde(default)]
        description: Option<String>,
    },
    Envelope {
        name: String,
        #[serde(default)]
        description: Option<String>,
        envelope: nexus_deployments::service::export::ExportEnvelope,
    },
}

async fn create_preset(
    State(state): State<AppState>,
    Path(id): Path<String>,
    Json(body): Json<CreatePresetBody>,
) -> impl IntoResponse {
    let (did, deployment, recipe_key) = match deployment_recipe_key(&state, &id).await {
        Ok(t) => t,
        Err(resp) => return resp,
    };
    let source_ext = deployment.source_extension_id.clone();
    let svc = DeploymentPresetService::new(repo_for(&state));
    let result = match body {
        CreatePresetBody::Current { name, description } => {
            svc.create_from_deployment(&did, &recipe_key, source_ext.as_deref(), &name, description.as_deref())
                .await
        }
        CreatePresetBody::Envelope {
            name,
            description,
            envelope,
        } => {
            svc.create_from_envelope(&did, &recipe_key, source_ext.as_deref(), envelope, &name, description.as_deref())
                .await
        }
    };
    match result {
        Ok(row) => (StatusCode::CREATED, Json(ApiResponse::ok(preset_summary(row)))).into_response(),
        Err(e) => err_to_response(e),
    }
}

#[derive(Debug, Deserialize)]
struct RenamePresetBody {
    name: String,
    #[serde(default)]
    description: Option<String>,
}

/// Confirm a preset id belongs to the deployment's recipe family before
/// mutating/applying it. Returns 404 for a foreign-recipe preset so ids cannot
/// be used to reach across recipe families.
async fn preset_in_family(
    state: &AppState,
    recipe_key: &str,
    preset_id: &str,
) -> Result<(), axum::response::Response> {
    let svc = DeploymentPresetService::new(repo_for(state));
    match svc.get(preset_id).await {
        Ok(p) if p.recipe_key == recipe_key => Ok(()),
        Ok(_) => Err(err_to_response(
            nexus_deployments::DeploymentError::PresetNotFound(preset_id.to_owned()),
        )),
        Err(e) => Err(err_to_response(e)),
    }
}

async fn rename_preset(
    State(state): State<AppState>,
    Path((id, preset_id)): Path<(String, String)>,
    Json(body): Json<RenamePresetBody>,
) -> impl IntoResponse {
    let (_did, _deployment, recipe_key) = match deployment_recipe_key(&state, &id).await {
        Ok(t) => t,
        Err(resp) => return resp,
    };
    if let Err(resp) = preset_in_family(&state, &recipe_key, &preset_id).await {
        return resp;
    }
    let svc = DeploymentPresetService::new(repo_for(&state));
    match svc.rename(&preset_id, &body.name, body.description.as_deref()).await {
        Ok(row) => (StatusCode::OK, Json(ApiResponse::ok(preset_summary(row)))).into_response(),
        Err(e) => err_to_response(e),
    }
}

async fn delete_preset(
    State(state): State<AppState>,
    Path((id, preset_id)): Path<(String, String)>,
) -> impl IntoResponse {
    let (_did, _deployment, recipe_key) = match deployment_recipe_key(&state, &id).await {
        Ok(t) => t,
        Err(resp) => return resp,
    };
    if let Err(resp) = preset_in_family(&state, &recipe_key, &preset_id).await {
        return resp;
    }
    let svc = DeploymentPresetService::new(repo_for(&state));
    match svc.delete(&preset_id).await {
        Ok(()) => (StatusCode::NO_CONTENT, ()).into_response(),
        Err(e) => err_to_response(e),
    }
}

async fn apply_preset(
    State(state): State<AppState>,
    Path((id, preset_id)): Path<(String, String)>,
) -> impl IntoResponse {
    let (did, _deployment, recipe_key) = match deployment_recipe_key(&state, &id).await {
        Ok(t) => t,
        Err(resp) => return resp,
    };
    let svc = DeploymentPresetService::new(repo_for(&state));
    let preset = match svc.get(&preset_id).await {
        Ok(p) => p,
        Err(e) => return err_to_response(e),
    };
    if preset.recipe_key != recipe_key {
        return err_to_response(nexus_deployments::DeploymentError::PresetNotFound(preset_id));
    }
    let envelope: nexus_deployments::service::export::ExportEnvelope =
        match serde_json::from_str(&preset.payload_json) {
            Ok(env) => env,
            Err(_) => {
                return (
                    StatusCode::INTERNAL_SERVER_ERROR,
                    Json(ApiResponse::<()>::err(
                        StatusCode::INTERNAL_SERVER_ERROR,
                        "deployment.preset_corrupt",
                        "deployment",
                        String::from("stored preset payload is not a valid envelope"),
                    )),
                )
                    .into_response();
            }
        };
    perform_import_into(&state, &did, envelope).await
}
```

- [ ] **Step 4: Verify compilation + existing suite**

Run: `cargo build -p nexus-api && cargo clippy -p nexus-api -- -D warnings`
Expected: compiles, no clippy warnings.
Run: `cargo test -p nexus-api`
Expected: PASS (no regressions).

- [ ] **Step 5: Boundary verification (zero extension literals in new host code)**

Run:
```bash
rg -n "local-llm|local_llm|nexus\.video|svi2|emotion-tts|nexus\.rag" \
  crates/nexus-deployments/src/service/preset.rs \
  crates/nexus-deployments/src/repository.rs \
  crates/nexus-storage/src/sqlite/deployments.rs \
  migrations/025_deployment_presets.sql || echo "BOUNDARY CLEAN: no extension literals"
```
Expected: `BOUNDARY CLEAN: no extension literals`. (The handler references `recipe_key` and `source_extension_id` generically — no hardcoded ids.)

- [ ] **Step 6: Manual smoke (optional but recommended)**

With a running host + an svi2-pro deployment id `DID`:
```bash
# save current as preset
curl -s -X POST localhost:3000/api/v1/deployments/$DID/presets \
  -H 'content-type: application/json' \
  -d '{"source":"current","name":"smoke-1","description":"manual"}' | head
# list
curl -s localhost:3000/api/v1/deployments/$DID/presets | head
# apply (replace) — capture {preset_id} from the list
curl -s -X POST localhost:3000/api/v1/deployments/$DID/presets/{preset_id}/apply | head
```
Expected: 201 on create, the preset in the list, 200 ImportResult on apply.

- [ ] **Step 7: Commit**

```bash
git add crates/nexus-api/src/handlers/deployments/handlers.rs
git commit -m "feat(api): deployment preset routes (list/create/apply/rename/delete)"
```

---

# PR3 — Web (host shell)

### Task 3.1: `deployment_presets.ts` client + tests

**Files:**
- Create: `apps/web/src/services/deployment_presets.ts`
- Test: `apps/web/src/services/deployment_presets.test.ts`

- [ ] **Step 1: Write the failing client test**

Create `apps/web/src/services/deployment_presets.test.ts` (mirrors the fetch-stub harness in `deployment_transfer.test.ts`):

```ts
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  applyPreset,
  createPresetFromCurrent,
  createPresetFromEnvelope,
  deletePreset,
  listPresets,
  type PresetSummary,
} from "./deployment_presets";
import type { ExportEnvelope } from "./deployment_transfer";

interface Captured {
  url: string;
  method: string;
  body: unknown;
}

function stubFetch(data: unknown): { captured: Captured[]; restore: () => void } {
  const captured: Captured[] = [];
  const original = globalThis.fetch;
  const stub = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    const raw = init?.body;
    captured.push({
      url,
      method: (init?.method ?? "GET").toUpperCase(),
      body: typeof raw === "string" ? JSON.parse(raw) : raw,
    });
    return new Response(JSON.stringify({ data, error: null, meta: {} }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  });
  globalThis.fetch = stub as unknown as typeof fetch;
  return { captured, restore: () => { globalThis.fetch = original; } };
}

const preset: PresetSummary = {
  id: "depreset_1",
  name: "Cinematic",
  description: null,
  recipe_key: "nexus.video.svi2-pro",
  source_extension_id: "nexus.video.svi2-pro",
  created_at: "t",
  updated_at: "t",
};

afterEach(() => vi.restoreAllMocks());

describe("deployment_presets client", () => {
  it("listPresets unwraps the {presets} envelope", async () => {
    const { captured, restore } = stubFetch({ presets: [preset] });
    try {
      const got = await listPresets("dep-1");
      expect(got).toEqual([preset]);
      expect(captured[0]?.url).toBe("/api/v1/deployments/dep-1/presets");
      expect(captured[0]?.method).toBe("GET");
    } finally {
      restore();
    }
  });

  it("createPresetFromCurrent POSTs source=current", async () => {
    const { captured, restore } = stubFetch(preset);
    try {
      const got = await createPresetFromCurrent("dep-1", "Cinematic", "nice");
      expect(got).toEqual(preset);
      expect(captured[0]?.url).toBe("/api/v1/deployments/dep-1/presets");
      expect(captured[0]?.method).toBe("POST");
      expect(captured[0]?.body).toEqual({ source: "current", name: "Cinematic", description: "nice" });
    } finally {
      restore();
    }
  });

  it("createPresetFromEnvelope POSTs source=envelope", async () => {
    const env: ExportEnvelope = {
      package_version: 1,
      deployment: {},
      revisions: [{}],
      integrity: { hash_algo: "x", digest: "0" },
    };
    const { captured, restore } = stubFetch(preset);
    try {
      await createPresetFromEnvelope("dep-1", "FromFile", env);
      expect(captured[0]?.body).toEqual({ source: "envelope", name: "FromFile", description: undefined, envelope: env });
    } finally {
      restore();
    }
  });

  it("applyPreset POSTs to the apply path and returns ImportResult", async () => {
    const { captured, restore } = stubFetch({ deployment_id: "dep-1", state: "saved", diagnostics_count: 0 });
    try {
      const got = await applyPreset("dep-1", "depreset_1");
      expect(got.state).toBe("saved");
      expect(captured[0]?.url).toBe("/api/v1/deployments/dep-1/presets/depreset_1/apply");
      expect(captured[0]?.method).toBe("POST");
    } finally {
      restore();
    }
  });

  it("deletePreset DELETEs the preset path", async () => {
    const { captured, restore } = stubFetch(null);
    try {
      await deletePreset("dep-1", "depreset_1");
      expect(captured[0]?.url).toBe("/api/v1/deployments/dep-1/presets/depreset_1");
      expect(captured[0]?.method).toBe("DELETE");
    } finally {
      restore();
    }
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm -C apps/web exec vitest run src/services/deployment_presets.test.ts`
Expected: FAIL — module `./deployment_presets` not found.

- [ ] **Step 3: Write the client**

Create `apps/web/src/services/deployment_presets.ts`:

```ts
import { apiFetch } from "./api_client";
import type { ExportEnvelope, ImportResult } from "./deployment_transfer";

/**
 * Host-owned, recipe-scoped deployment presets. Generic: keyed by the
 * deployment id; the host derives the recipe family server-side. Carries no
 * extension-specific knowledge.
 */
export interface PresetSummary {
  id: string;
  name: string;
  description: string | null;
  recipe_key: string;
  source_extension_id: string | null;
  created_at: string;
  updated_at: string;
}

export async function listPresets(deploymentId: string): Promise<PresetSummary[]> {
  const res = await apiFetch<{ presets: PresetSummary[] }>(
    `/deployments/${encodeURIComponent(deploymentId)}/presets`,
  );
  return res.presets;
}

export async function createPresetFromCurrent(
  deploymentId: string,
  name: string,
  description?: string,
): Promise<PresetSummary> {
  return apiFetch<PresetSummary>(`/deployments/${encodeURIComponent(deploymentId)}/presets`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ source: "current", name, description }),
  });
}

export async function createPresetFromEnvelope(
  deploymentId: string,
  name: string,
  envelope: ExportEnvelope,
  description?: string,
): Promise<PresetSummary> {
  return apiFetch<PresetSummary>(`/deployments/${encodeURIComponent(deploymentId)}/presets`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ source: "envelope", name, description, envelope }),
  });
}

export async function applyPreset(
  deploymentId: string,
  presetId: string,
): Promise<ImportResult> {
  return apiFetch<ImportResult>(
    `/deployments/${encodeURIComponent(deploymentId)}/presets/${encodeURIComponent(presetId)}/apply`,
    { method: "POST" },
  );
}

export async function renamePreset(
  deploymentId: string,
  presetId: string,
  name: string,
  description?: string,
): Promise<PresetSummary> {
  return apiFetch<PresetSummary>(
    `/deployments/${encodeURIComponent(deploymentId)}/presets/${encodeURIComponent(presetId)}`,
    {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name, description }),
    },
  );
}

export async function deletePreset(deploymentId: string, presetId: string): Promise<void> {
  await apiFetch<void>(
    `/deployments/${encodeURIComponent(deploymentId)}/presets/${encodeURIComponent(presetId)}`,
    { method: "DELETE" },
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm -C apps/web exec vitest run src/services/deployment_presets.test.ts`
Expected: PASS (5 tests).

- [ ] **Step 5: Commit**

```bash
git add apps/web/src/services/deployment_presets.ts apps/web/src/services/deployment_presets.test.ts
git commit -m "feat(web): deployment presets API client"
```

---

### Task 3.2: `SavePresetDialog` component

**Files:**
- Create: `apps/web/src/views/deployments/detail/save_preset_dialog.tsx`

- [ ] **Step 1: Write the component**

Reuses the existing dialog styles (`confirm_dialog.css`) for visual consistency. Create `apps/web/src/views/deployments/detail/save_preset_dialog.tsx`:

```tsx
import { useEffect, useId, useState } from "react";
import { Button } from "../../../components/base/button";
import * as s from "../../../components/base/confirm_dialog.css";

export interface SavePresetDialogProps {
  readonly open: boolean;
  readonly title: string;
  readonly busy?: boolean;
  readonly onSave: (name: string, description: string) => void;
  readonly onCancel: () => void;
}

export function SavePresetDialog({
  open,
  title,
  busy = false,
  onSave,
  onCancel,
}: SavePresetDialogProps) {
  const titleId = useId();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  // Reset fields each time the dialog opens.
  useEffect(() => {
    if (open) {
      setName("");
      setDescription("");
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape" && !busy) {
        e.preventDefault();
        onCancel();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, busy, onCancel]);

  if (!open) return null;

  const trimmed = name.trim();

  return (
    <div className={s.scrim} role="presentation" onClick={busy ? undefined : onCancel}>
      <div
        className={s.dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <header className={s.header}>
          <h2 id={titleId} className={s.title}>
            {title}
          </h2>
        </header>

        <div className={s.body}>
          <label>
            Name
            <input
              type="text"
              value={name}
              autoFocus
              disabled={busy}
              maxLength={120}
              onChange={(e) => setName(e.target.value)}
              aria-label="Preset name"
            />
          </label>
          <label>
            Description (optional)
            <textarea
              value={description}
              disabled={busy}
              rows={2}
              maxLength={500}
              onChange={(e) => setDescription(e.target.value)}
              aria-label="Preset description"
            />
          </label>
        </div>

        <footer className={s.footer}>
          <Button type="button" variant="ghost" onClick={onCancel} disabled={busy}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            disabled={busy || trimmed.length === 0}
            aria-busy={busy || undefined}
            onClick={() => onSave(trimmed, description.trim())}
          >
            {busy ? "Saving…" : "Save preset"}
          </Button>
        </footer>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify it type-checks**

Run: `pnpm -C apps/web exec tsc --noEmit`
Expected: no type errors. (If `confirm_dialog.css` does not export `scrim/dialog/header/title/body/footer`, open `apps/web/src/components/base/confirm_dialog.css.ts` and use the actual exported names — these match the classes used in `confirm_dialog.tsx`.)

- [ ] **Step 3: Commit**

```bash
git add apps/web/src/views/deployments/detail/save_preset_dialog.tsx
git commit -m "feat(web): SavePresetDialog name/description modal"
```

---

### Task 3.3: `PresetMenu` dropdown + component test

**Files:**
- Create: `apps/web/src/views/deployments/detail/preset_menu.tsx`
- Create: `apps/web/src/views/deployments/detail/preset_menu.css.ts`
- Test: `apps/web/src/views/deployments/detail/preset_menu.test.tsx`

- [ ] **Step 1: Write the failing component test**

Create `apps/web/src/views/deployments/detail/preset_menu.test.tsx`:

```tsx
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { PresetMenu } from "./preset_menu";
import type { PresetSummary } from "../../../services/deployment_presets";

afterEach(cleanup);

const presets: PresetSummary[] = [
  {
    id: "p1",
    name: "Cinematic",
    description: null,
    recipe_key: "rk",
    source_extension_id: "rk",
    created_at: "t",
    updated_at: "t",
  },
];

describe("PresetMenu", () => {
  it("opens, applies a preset, and saves current", () => {
    const onApply = vi.fn();
    const onSaveCurrent = vi.fn();
    const onDelete = vi.fn();
    render(
      <PresetMenu
        presets={presets}
        busy={false}
        onApply={onApply}
        onDelete={onDelete}
        onSaveCurrent={onSaveCurrent}
      />,
    );

    // List is closed initially.
    expect(screen.queryByRole("menu")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /presets/i }));
    expect(screen.getByRole("menu")).toBeTruthy();

    fireEvent.click(screen.getByRole("menuitem", { name: "Cinematic" }));
    expect(onApply).toHaveBeenCalledWith(presets[0]);

    fireEvent.click(screen.getByRole("button", { name: /presets/i }));
    fireEvent.click(screen.getByRole("menuitem", { name: /save current/i }));
    expect(onSaveCurrent).toHaveBeenCalledTimes(1);
  });

  it("shows an empty state when there are no presets", () => {
    render(
      <PresetMenu
        presets={[]}
        busy={false}
        onApply={vi.fn()}
        onDelete={vi.fn()}
        onSaveCurrent={vi.fn()}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /presets/i }));
    expect(screen.getByText(/no presets yet/i)).toBeTruthy();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm -C apps/web exec vitest run src/views/deployments/detail/preset_menu.test.tsx`
Expected: FAIL — module `./preset_menu` not found.

- [ ] **Step 3: Write the styles**

Create `apps/web/src/views/deployments/detail/preset_menu.css.ts`:

```ts
import { style } from "@vanilla-extract/css";

export const wrap = style({
  position: "relative",
  display: "inline-block",
});

export const menu = style({
  position: "absolute",
  top: "calc(100% + 4px)",
  right: 0,
  zIndex: 20,
  minWidth: "16rem",
  padding: "0.25rem",
  borderRadius: "0.5rem",
  border: "1px solid var(--border, rgba(255,255,255,0.12))",
  background: "var(--surface-raised, #14161b)",
  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
  display: "flex",
  flexDirection: "column",
  gap: "0.125rem",
});

export const row = style({
  display: "flex",
  alignItems: "center",
  gap: "0.25rem",
});

export const item = style({
  flex: 1,
  textAlign: "left",
  padding: "0.4rem 0.5rem",
  borderRadius: "0.375rem",
  background: "transparent",
  border: "none",
  color: "inherit",
  cursor: "pointer",
  selectors: {
    "&:hover:not(:disabled)": { background: "var(--surface-hover, rgba(255,255,255,0.06))" },
    "&:disabled": { opacity: 0.5, cursor: "default" },
  },
});

export const iconBtn = style({
  display: "inline-flex",
  alignItems: "center",
  padding: "0.3rem",
  borderRadius: "0.375rem",
  background: "transparent",
  border: "none",
  color: "var(--text-muted, #9aa0aa)",
  cursor: "pointer",
  selectors: {
    "&:hover:not(:disabled)": { color: "var(--danger, #e5484d)" },
    "&:disabled": { opacity: 0.5, cursor: "default" },
  },
});

export const empty = style({
  padding: "0.5rem",
  color: "var(--text-muted, #9aa0aa)",
  fontSize: "0.85rem",
});

export const divider = style({
  height: "1px",
  margin: "0.25rem 0",
  background: "var(--border, rgba(255,255,255,0.12))",
});
```

- [ ] **Step 4: Write the component**

Create `apps/web/src/views/deployments/detail/preset_menu.tsx`:

```tsx
import { useEffect, useRef, useState } from "react";
import { Button } from "../../../components/base/button";
import type { PresetSummary } from "../../../services/deployment_presets";
import * as s from "./preset_menu.css";

export interface PresetMenuProps {
  presets: PresetSummary[];
  busy: boolean;
  onApply: (preset: PresetSummary) => void;
  onDelete: (preset: PresetSummary) => void;
  onSaveCurrent: () => void;
}

export function PresetMenu({ presets, busy, onApply, onDelete, onSaveCurrent }: PresetMenuProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    function onDoc(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <div className={s.wrap} ref={wrapRef}>
      <Button
        type="button"
        variant="secondary"
        size="sm"
        loading={busy}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          tune
        </span>
        Presets
      </Button>

      {open && (
        <div className={s.menu} role="menu" aria-label="Deployment presets">
          {presets.length === 0 && <p className={s.empty}>No presets yet.</p>}
          {presets.map((p) => (
            <div className={s.row} role="none" key={p.id}>
              <button
                className={s.item}
                role="menuitem"
                type="button"
                disabled={busy}
                onClick={() => {
                  onApply(p);
                  setOpen(false);
                }}
              >
                {p.name}
              </button>
              <button
                className={s.iconBtn}
                type="button"
                aria-label={`Delete preset ${p.name}`}
                disabled={busy}
                onClick={() => onDelete(p)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  delete
                </span>
              </button>
            </div>
          ))}
          {presets.length > 0 && <div className={s.divider} role="none" />}
          <button
            className={s.item}
            role="menuitem"
            type="button"
            disabled={busy}
            onClick={() => {
              onSaveCurrent();
              setOpen(false);
            }}
          >
            Save current as preset…
          </button>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 5: Run test to verify it passes**

Run: `pnpm -C apps/web exec vitest run src/views/deployments/detail/preset_menu.test.tsx`
Expected: PASS (2 tests).

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/views/deployments/detail/preset_menu.tsx apps/web/src/views/deployments/detail/preset_menu.css.ts apps/web/src/views/deployments/detail/preset_menu.test.tsx
git commit -m "feat(web): PresetMenu header dropdown"
```

---

### Task 3.4: Wire into the deployment detail view

**Files:**
- Modify: `apps/web/src/views/deployments/detail/detail.ui.tsx` (add a `presetMenu` slot prop + render it in actions)
- Modify: `apps/web/src/views/deployments/detail/detail.view.tsx` (state, SWR list, handlers, dialogs, pass `<PresetMenu>` + save-from-import)

- [ ] **Step 1: Add the `presetMenu` slot to the UI component**

In `apps/web/src/views/deployments/detail/detail.ui.tsx`:

Add to `DeploymentDetailUIProps` (after `onRequestImport?` near line 106) — note the `import type { ReactNode } from "react"` may be needed; add `ReactNode` to the existing `from "react"` import on line 1:

```tsx
  /** Host preset control rendered in the header actions. Generic node so the
   * presentational shell stays agnostic about preset behavior. */
  presetMenu?: ReactNode;
```

In the header actions block, render it just before the `{onRequestImport && (...)}` block (line 357):

```tsx
            {presetMenu}
```

And add `presetMenu` to the destructured props of `DeploymentDetailUI`.

- [ ] **Step 2: Add preset state, handlers, and dialogs to the view**

In `apps/web/src/views/deployments/detail/detail.view.tsx`:

Add imports near the other service imports (after the `deployment_transfer` import block, line 23):

```tsx
import useSWR, { mutate as globalMutate } from "swr";
import {
  applyPreset,
  createPresetFromCurrent,
  createPresetFromEnvelope,
  deletePreset,
  listPresets,
  type PresetSummary,
} from "../../../services/deployment_presets";
import { PresetMenu } from "./preset_menu";
import { SavePresetDialog } from "./save_preset_dialog";
```

(If `swr`'s `mutate` is already imported on line 4, keep that single import and only add the `useSWR` default import — do not duplicate `mutate`.)

Add state near the other `useState` hooks (after line 40):

```tsx
  const presetsKey = ["deployment-presets", deploymentId] as const;
  const { data: presets } = useSWR<PresetSummary[]>(presetsKey, () => listPresets(deploymentId));
  const [presetBusy, setPresetBusy] = useState(false);
  const [pendingApply, setPendingApply] = useState<PresetSummary | null>(null);
  const [saveOpen, setSaveOpen] = useState(false);
  const [saveTitle, setSaveTitle] = useState("Save deployment preset");
  const saveEnvelope = useRef<ExportEnvelope | null>(null);
```

Add handlers (after `handleConfirmImport`, ~line 212):

```tsx
  const refreshAfterMutation = useCallback(() => {
    void globalMutate(presetsKey);
    void globalMutate(["deployment", deploymentId]);
    void globalMutate("deployments");
  }, [deploymentId, presetsKey]);

  const handleApplyPreset = useCallback((preset: PresetSummary) => {
    setPendingApply(preset);
  }, []);

  const handleConfirmApply = useCallback(async () => {
    const preset = pendingApply;
    if (!preset) return;
    setPresetBusy(true);
    try {
      const result = await applyPreset(deploymentId, preset.id);
      refreshAfterMutation();
      setPendingApply(null);
      toast.success(
        result.diagnostics_count > 0
          ? `Applied "${preset.name}" — ${result.diagnostics_count} missing dependency(ies)`
          : `Applied preset "${preset.name}"`,
      );
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to apply preset");
    } finally {
      setPresetBusy(false);
    }
  }, [deploymentId, pendingApply, refreshAfterMutation]);

  const handleDeletePreset = useCallback(
    async (preset: PresetSummary) => {
      setPresetBusy(true);
      try {
        await deletePreset(deploymentId, preset.id);
        void globalMutate(presetsKey);
        toast.success(`Deleted preset "${preset.name}"`);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Failed to delete preset");
      } finally {
        setPresetBusy(false);
      }
    },
    [deploymentId, presetsKey],
  );

  const handleSaveCurrent = useCallback(() => {
    saveEnvelope.current = null;
    setSaveTitle("Save deployment preset");
    setSaveOpen(true);
  }, []);

  const handleSave = useCallback(
    async (name: string, description: string) => {
      setPresetBusy(true);
      try {
        const fromEnvelope = saveEnvelope.current;
        if (fromEnvelope) {
          await createPresetFromEnvelope(deploymentId, name, fromEnvelope, description || undefined);
        } else {
          await createPresetFromCurrent(deploymentId, name, description || undefined);
        }
        void globalMutate(presetsKey);
        setSaveOpen(false);
        saveEnvelope.current = null;
        toast.success(`Saved preset "${name}"`);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Failed to save preset");
      } finally {
        setPresetBusy(false);
      }
    },
    [deploymentId, presetsKey],
  );
```

Wire **save-from-import**: at the end of the existing `handleConfirmImport` success branch (just before the `toast.success(...)` on line ~200), add an offer to save the imported file as a preset:

```tsx
      // Offer to keep the just-imported file as a reusable preset.
      const importedEnvelope = envelope;
      toast.success(
        result.diagnostics_count > 0
          ? `Deployment replaced — ${result.diagnostics_count} missing dependency(ies)`
          : "Deployment replaced from file",
        {
          action: {
            label: "Save as preset",
            onClick: () => {
              saveEnvelope.current = importedEnvelope;
              setSaveTitle("Save imported settings as preset");
              setSaveOpen(true);
            },
          },
        },
      );
```

(Remove the original standalone `toast.success(...)` in that branch so it is not fired twice.)

Pass the menu + render dialogs. In the `<DeploymentDetailUI ... />` JSX (lines 216-235), add the prop:

```tsx
        presetMenu={
          <PresetMenu
            presets={presets ?? []}
            busy={presetBusy}
            onApply={handleApplyPreset}
            onDelete={handleDeletePreset}
            onSaveCurrent={handleSaveCurrent}
          />
        }
```

After the import `ConfirmDialog` (ends line 285), add:

```tsx
      <ConfirmDialog
        open={pendingApply !== null}
        eyebrow="Destructive action"
        title={pendingApply ? `Replace all settings from "${pendingApply.name}"?` : "Apply preset?"}
        description="The selected preset replaces this deployment's configuration and all extension settings. This cannot be undone from here."
        impactLines={[
          "This deployment's configuration is replaced by a new revision from the preset.",
          "All extension settings are replaced by the preset's settings.",
          "Identity (name, slug) and past revisions are kept.",
        ]}
        confirmLabel="Apply preset"
        destructive
        busy={presetBusy}
        onConfirm={handleConfirmApply}
        onCancel={() => {
          if (!presetBusy) setPendingApply(null);
        }}
      />
      <SavePresetDialog
        open={saveOpen}
        title={saveTitle}
        busy={presetBusy}
        onSave={handleSave}
        onCancel={() => {
          if (!presetBusy) {
            setSaveOpen(false);
            saveEnvelope.current = null;
          }
        }}
      />
```

- [ ] **Step 2b: Type-check + lint**

Run: `pnpm -C apps/web exec tsc --noEmit`
Expected: no type errors. (If `sonner`'s `toast.success` options type rejects `action`, confirm the installed `sonner` version supports the `{ action: { label, onClick } }` signature — it does as used elsewhere; otherwise replace the action-toast with a plain success toast plus a separate "Save as preset" affordance.)

- [ ] **Step 3: Run the web test suite**

Run: `pnpm -C apps/web test`
Expected: PASS (existing + new preset tests).

- [ ] **Step 4: Verify in the running app (preview workflow)**

Use the preview tools (do NOT ask the user to check manually):
1. `preview_start` (or reuse a running server); navigate to a deployment detail page (an svi2-pro deployment).
2. `preview_snapshot` — confirm a **"Presets"** button sits beside Import/Export in the header.
3. `preview_click` the Presets button → snapshot shows the menu with "Save current as preset…".
4. Click "Save current as preset…" → fill name → save → `preview_console_logs` clean, `preview_network` shows `POST …/presets` 201, menu now lists the preset.
5. Select the preset → confirm dialog → Apply → `preview_network` shows `POST …/presets/{id}/apply` 200.
6. `preview_screenshot` for the proof artifact.

- [ ] **Step 5: Boundary check (web host shell stays generic)**

Run:
```bash
rg -n "svi2|local-llm|local_llm|emotion-tts|nexus\.video|nexus\.rag" \
  apps/web/src/services/deployment_presets.ts \
  apps/web/src/views/deployments/detail/preset_menu.tsx \
  apps/web/src/views/deployments/detail/save_preset_dialog.tsx || echo "BOUNDARY CLEAN"
```
Expected: `BOUNDARY CLEAN`.

- [ ] **Step 6: Commit**

```bash
git add apps/web/src/views/deployments/detail/detail.ui.tsx apps/web/src/views/deployments/detail/detail.view.tsx
git commit -m "feat(web): wire Presets control into deployment detail (apply/save/save-from-import)"
```

---

## Final Verification

- [ ] `cargo test -p nexus-storage -p nexus-deployments -p nexus-api` — all green.
- [ ] `cargo clippy --workspace -- -D warnings` (or at least `-p nexus-storage -p nexus-deployments -p nexus-api`) — clean.
- [ ] `cargo fmt --all` — applied.
- [ ] `pnpm -C apps/web test && pnpm -C apps/web exec tsc --noEmit` — green.
- [ ] Boundary greps in Tasks 2.4/3.4 report CLEAN.
- [ ] Preview proof (screenshot + network) attached for save + apply.

---

## Self-Review

**Spec coverage:**
- Recipe-wide scope → `recipe_key_of` + `list_presets_by_recipe_key` (Tasks 2.2, 1.2). ✓
- Full-envelope payload → `payload_json` stores the `ExportEnvelope`; apply via `perform_import_into` (Tasks 1.1, 2.3, 2.4). ✓
- Both create paths → `create_from_deployment` + `create_from_envelope`; UI "Save current" + "save-from-import" toast action (Tasks 2.2, 3.4). ✓
- Full-replace + degrade on apply → reuses `import_into` (degraded `restore_state` + `diagnostics_count`) (Task 2.3/2.4). ✓
- Label "Presets" → `PresetMenu` (Task 3.3). ✓
- Boundary-clean → generic table/routes/UI + grep checks (Tasks 1.1, 2.4, 3.4). ✓
- Error map: 404 PresetNotFound, 409 PresetNameConflict, 422 PresetUnsupported / schema, 400 invalid envelope (Tasks 1.3, 2.4). ✓
- Out-of-scope items (central library, cross-recipe, versioning) intentionally omitted. ✓

**Placeholder scan:** Migration number `0XX` in the spec is concretely `025` here. No TODO/TBD; every code step has full code. The only "read-first" note is the `confirm_dialog.css` export-name confirmation (Task 3.2 Step 2) — names are taken verbatim from `confirm_dialog.tsx` so this is a safety check, not a placeholder.

**Type consistency:** `PresetRow`/`NewPreset` fields identical across repository.rs ↔ sqlite_repo.rs ↔ RawPreset. Trait method names (`insert_preset`, `list_presets_by_recipe_key`, `get_preset`, `update_preset_meta`, `delete_preset`) consistent across trait, impl, mappers, and tests. TS `PresetSummary` matches Rust `PresetSummaryDto` field-for-field (`id`, `name`, `description`, `recipe_key`, `source_extension_id`, `created_at`, `updated_at`). `ImportResult` reused from `deployment_transfer.ts` (not redefined). Service method signatures match handler call sites (`create_from_deployment(&did, &recipe_key, source_ext.as_deref(), &name, description.as_deref())`).
