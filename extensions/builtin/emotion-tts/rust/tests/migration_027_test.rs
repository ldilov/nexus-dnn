use emotion_tts_extension::MIGRATIONS;
use sqlx::sqlite::SqlitePoolOptions;
use sqlx::SqlitePool;

const TAKES_MIGRATION: u32 = 27;

async fn apply(pool: &SqlitePool, selected: fn(u32) -> bool) {
    for migration in MIGRATIONS.iter().filter(|m| selected(m.version)) {
        sqlx::raw_sql(migration.sql)
            .execute(pool)
            .await
            .unwrap_or_else(|e| panic!("migration {} failed: {e}", migration.name));
    }
}

async fn strings(pool: &SqlitePool, sql: &str) -> Vec<String> {
    sqlx::query_scalar(sql).fetch_all(pool).await.expect(sql)
}

async fn populated_pool_before_takes_migration() -> SqlitePool {
    let pool = SqlitePoolOptions::new()
        .max_connections(1)
        .connect("sqlite::memory:")
        .await
        .expect("in-memory pool");
    apply(&pool, |version| version < TAKES_MIGRATION).await;
    sqlx::raw_sql(
        "INSERT INTO ext_emotion_tts__deployments \
           (deployment_id, host_extension_instance_ref, display_name, created_at, updated_at) \
         VALUES ('dep', 'host:test', 'Demo', 0, 0); \
         INSERT INTO ext_emotion_tts__runs \
           (run_id, deployment_id, kind, script_snapshot, generation_settings_json, \
            output_format, extension_version, queued_at) \
         VALUES ('run', 'dep', 'batch', 's', '{}', 'mp3', '0.1.0', 1); \
         INSERT INTO ext_emotion_tts__utterances \
           (utterance_id, run_id, global_index, character_display, character_sanitised, \
            character_index, text, source_line_number, status) \
         VALUES ('utt', 'run', 1, 'Bob', 'Bob', 1, 'one', 1, 'completed');",
    )
    .execute(&pool)
    .await
    .expect("seed");
    pool
}

async fn apply_takes_migration(pool: &SqlitePool) {
    assert!(MIGRATIONS.iter().any(|m| m.version == TAKES_MIGRATION));
    apply(pool, |version| version == TAKES_MIGRATION).await;
}

#[tokio::test]
async fn keeps_existing_utterances_with_empty_line_columns() {
    let pool = populated_pool_before_takes_migration().await;

    apply_takes_migration(&pool).await;

    let rows = strings(
        &pool,
        "SELECT utterance_id || '|' || text || '|' || quote(line_id) || '|' \
         || quote(line_inputs_json) FROM ext_emotion_tts__utterances",
    )
    .await;
    assert_eq!(rows, vec!["utt|one|NULL|NULL"]);
}

#[tokio::test]
async fn adds_an_index_covering_only_rows_with_a_line_id() {
    let pool = populated_pool_before_takes_migration().await;

    apply_takes_migration(&pool).await;

    let indexes = strings(
        &pool,
        "SELECT sql FROM sqlite_master WHERE type = 'index' \
         AND tbl_name = 'ext_emotion_tts__utterances' AND sql LIKE '%line_id%'",
    )
    .await;
    assert_eq!(indexes.len(), 1);
    assert!(indexes[0].contains("WHERE line_id IS NOT NULL"));
}
