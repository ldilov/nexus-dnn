use emotion_tts_extension::MIGRATIONS;
use sqlx::sqlite::{SqliteConnectOptions, SqlitePoolOptions};
use sqlx::{Row, SqlitePool};
use std::str::FromStr;

const STORY_MIGRATION: u32 = 26;
const RUNS: &str = "ext_emotion_tts__runs";
const UTTERANCES: &str = "ext_emotion_tts__utterances";

async fn apply(pool: &SqlitePool, selected: impl Fn(u32) -> bool) {
    for migration in MIGRATIONS.iter().filter(|m| selected(m.version)) {
        sqlx::raw_sql(migration.sql)
            .execute(pool)
            .await
            .unwrap_or_else(|e| panic!("migration {} failed: {e}", migration.name));
    }
}

async fn apply_story_migration(pool: &SqlitePool) {
    assert!(MIGRATIONS.iter().any(|m| m.version == STORY_MIGRATION));
    apply(pool, |version| version == STORY_MIGRATION).await;
}

async fn execute(pool: &SqlitePool, sql: &str) {
    sqlx::raw_sql(sql).execute(pool).await.expect(sql);
}

async fn populated_pool_before_story_migration() -> SqlitePool {
    let options = SqliteConnectOptions::from_str("sqlite::memory:")
        .expect("memory url")
        .foreign_keys(true);
    let pool = SqlitePoolOptions::new()
        .max_connections(1)
        .connect_with(options)
        .await
        .expect("in-memory pool");
    apply(&pool, |version| version < STORY_MIGRATION).await;
    execute(
        &pool,
        r#"INSERT INTO ext_emotion_tts__deployments
            (deployment_id, host_extension_instance_ref, display_name, created_at, updated_at)
         VALUES ('dep', 'host:test', 'Demo', 0, 0);
         INSERT INTO ext_emotion_tts__runs
            (run_id, deployment_id, kind, status, script_snapshot, parser_mode,
             generation_settings_json, global_emotion_snapshot_json, output_format,
             speed_factor, speed_mode, cache_policy, seed_strategy, base_seed,
             original_run_id, runtime_install_id, runtime_version, model_version,
             extension_version, queued_at, started_at, finished_at, error_category,
             error_detail, export_zip_stale_at, prebuilt_segments_json)
         VALUES
            ('run_full', 'dep', 'resume', 'partial', '[Bob] it''s', 'advanced_tagged',
             '{"temperature":0.7}', '{"mode":"none"}', 'flac', 1.25, 'resample',
             'read_only_cache', 'fixed', 7, 'run_min', 'install', 'rt', 'model', '0.1.0',
             10, 11, 12, 'worker', 'detail', 99, '[{"text":"hi"}]');
         INSERT INTO ext_emotion_tts__runs
            (run_id, deployment_id, kind, script_snapshot, generation_settings_json,
             output_format, extension_version, queued_at)
         VALUES ('run_min', 'dep', 'batch', '[Bob] hi', '{}', 'mp3', '0.1.0', 1);
         INSERT INTO ext_emotion_tts__utterances
            (utterance_id, run_id, global_index, character_display, character_sanitised,
             character_index, text, source_line_number, status, edit_chain_json,
             updated_at, derived_artifact_ref)
         VALUES
            ('utt_1', 'run_full', 1, 'Bob', 'Bob', 1, 'one', 1, 'completed', '{}', 5, 'ref'),
            ('utt_2', 'run_full', 2, 'Bob', 'Bob', 2, 'two', 2, 'failed', NULL, NULL, NULL),
            ('utt_3', 'run_min', 1, 'Bob', 'Bob', 1, 'hi', 1, 'queued', NULL, NULL, NULL);"#,
    )
    .await;
    pool
}

async fn text_rows(pool: &SqlitePool, sql: &str) -> Vec<String> {
    sqlx::query_scalar(sql).fetch_all(pool).await.expect(sql)
}

async fn table_rows(pool: &SqlitePool, table: &str) -> Vec<String> {
    let columns = text_rows(
        pool,
        &format!("SELECT name FROM pragma_table_info('{table}')"),
    )
    .await;
    let quoted: Vec<String> = columns.iter().map(|c| format!("quote({c})")).collect();
    let row = quoted.join(" || '|' || ");
    text_rows(pool, &format!("SELECT {row} FROM {table} ORDER BY 1")).await
}

async fn columns_indexes_and_foreign_keys(pool: &SqlitePool) -> [Vec<String>; 3] {
    let columns = text_rows(
        pool,
        "SELECT cid || '|' || name || '|' || type || '|' || [notnull] || '|' \
         || quote(dflt_value) || '|' || pk FROM pragma_table_info('ext_emotion_tts__runs')",
    )
    .await;
    let indexes = text_rows(
        pool,
        "SELECT name || '|' || COALESCE(sql, '') FROM sqlite_master \
         WHERE type = 'index' AND tbl_name = 'ext_emotion_tts__runs' ORDER BY name",
    )
    .await;
    let foreign_keys = text_rows(
        pool,
        "SELECT m.name || '|' || f.[table] || '|' || f.[from] || '|' || f.[to] || '|' \
         || f.on_delete FROM sqlite_master m, pragma_foreign_key_list(m.name) f \
         WHERE m.type = 'table' ORDER BY 1",
    )
    .await;
    [columns, indexes, foreign_keys]
}

async fn set_parser_mode(pool: &SqlitePool, mode: &str) -> Result<(), sqlx::Error> {
    sqlx::query("UPDATE ext_emotion_tts__runs SET parser_mode = ? WHERE run_id = 'run_min'")
        .bind(mode)
        .execute(pool)
        .await
        .map(|_| ())
}

#[tokio::test]
async fn keeps_every_run_and_utterance() {
    let pool = populated_pool_before_story_migration().await;
    let runs = table_rows(&pool, RUNS).await;
    let utterances = table_rows(&pool, UTTERANCES).await;
    assert_eq!((runs.len(), utterances.len()), (2, 3));

    apply_story_migration(&pool).await;

    assert_eq!(table_rows(&pool, RUNS).await, runs);
    assert_eq!(table_rows(&pool, UTTERANCES).await, utterances);
}

#[tokio::test]
async fn keeps_columns_indexes_and_foreign_keys() {
    let pool = populated_pool_before_story_migration().await;
    let before = columns_indexes_and_foreign_keys(&pool).await;

    apply_story_migration(&pool).await;

    assert_eq!(columns_indexes_and_foreign_keys(&pool).await, before);
    let violations = sqlx::query("PRAGMA foreign_key_check")
        .fetch_all(&pool)
        .await
        .expect("foreign key check");
    assert!(violations.is_empty());
    let enforcement = sqlx::query("PRAGMA foreign_keys")
        .fetch_one(&pool)
        .await
        .expect("foreign keys pragma");
    assert_eq!(enforcement.get::<i64, _>(0), 1);
}

#[tokio::test]
async fn accepts_story_and_still_rejects_unknown_modes() {
    let pool = populated_pool_before_story_migration().await;
    assert!(set_parser_mode(&pool, "story").await.is_err());

    apply_story_migration(&pool).await;

    set_parser_mode(&pool, "story").await.expect("story mode");
    assert!(set_parser_mode(&pool, "screenplay").await.is_err());
}

#[tokio::test]
async fn deleting_a_deployment_still_removes_runs_and_utterances() {
    let pool = populated_pool_before_story_migration().await;
    apply_story_migration(&pool).await;

    execute(&pool, "DELETE FROM ext_emotion_tts__deployments").await;

    assert!(table_rows(&pool, RUNS).await.is_empty());
    assert!(table_rows(&pool, UTTERANCES).await.is_empty());
}

#[tokio::test]
async fn can_run_again_when_the_version_was_never_recorded() {
    let pool = populated_pool_before_story_migration().await;
    apply_story_migration(&pool).await;
    set_parser_mode(&pool, "story").await.expect("story mode");
    let runs = table_rows(&pool, RUNS).await;

    apply_story_migration(&pool).await;

    assert_eq!(table_rows(&pool, RUNS).await, runs);
}
