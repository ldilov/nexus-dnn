-- Allows parser_mode 'story'. SQLite cannot alter a CHECK, so the table is rebuilt.
-- Enforcement is off so DROP TABLE does not cascade into utterances (see 014).
PRAGMA foreign_keys = OFF;

BEGIN TRANSACTION;

DROP TABLE IF EXISTS ext_emotion_tts__runs__new;
CREATE TABLE ext_emotion_tts__runs__new (
    run_id                          TEXT PRIMARY KEY NOT NULL,
    deployment_id                   TEXT NOT NULL,
    kind                            TEXT NOT NULL
                                         CHECK (kind IN ('batch', 'test_line', 'resume')),
    status                          TEXT NOT NULL DEFAULT 'queued'
                                         CHECK (status IN ('queued', 'running', 'completed', 'failed', 'cancelled', 'partial')),
    script_snapshot                 TEXT NOT NULL,
    parser_mode                     TEXT NOT NULL DEFAULT 'dialogue'
                                         CHECK (parser_mode IN ('dialogue', 'raw_text', 'advanced_tagged', 'story')),
    generation_settings_json        TEXT NOT NULL,
    global_emotion_snapshot_json    TEXT,
    output_format                   TEXT NOT NULL
                                         CHECK (output_format IN ('wav', 'mp3', 'flac')),
    speed_factor                    REAL NOT NULL DEFAULT 1.0,
    speed_mode                      TEXT NOT NULL DEFAULT 'preserve_pitch',
    cache_policy                    TEXT NOT NULL DEFAULT 'use_cache'
                                         CHECK (cache_policy IN ('use_cache', 'force_regenerate', 'read_only_cache')),
    seed_strategy                   TEXT NOT NULL DEFAULT 'increment_per_line',
    base_seed                       INTEGER NOT NULL DEFAULT 42,
    original_run_id                 TEXT,
    runtime_install_id              TEXT,
    runtime_version                 TEXT,
    model_version                   TEXT,
    extension_version               TEXT NOT NULL,
    queued_at                       INTEGER NOT NULL,
    started_at                      INTEGER,
    finished_at                     INTEGER,
    error_category                  TEXT,
    error_detail                    TEXT,
    export_zip_stale_at             INTEGER,
    prebuilt_segments_json          TEXT,
    FOREIGN KEY (deployment_id)
        REFERENCES ext_emotion_tts__deployments(deployment_id) ON DELETE CASCADE
);
INSERT INTO ext_emotion_tts__runs__new (
    run_id, deployment_id, kind, status, script_snapshot, parser_mode,
    generation_settings_json, global_emotion_snapshot_json, output_format,
    speed_factor, speed_mode, cache_policy, seed_strategy, base_seed,
    original_run_id, runtime_install_id, runtime_version, model_version,
    extension_version, queued_at, started_at, finished_at, error_category,
    error_detail, export_zip_stale_at, prebuilt_segments_json
)
SELECT
    run_id, deployment_id, kind, status, script_snapshot, parser_mode,
    generation_settings_json, global_emotion_snapshot_json, output_format,
    speed_factor, speed_mode, cache_policy, seed_strategy, base_seed,
    original_run_id, runtime_install_id, runtime_version, model_version,
    extension_version, queued_at, started_at, finished_at, error_category,
    error_detail, export_zip_stale_at, prebuilt_segments_json
FROM ext_emotion_tts__runs;
DROP TABLE ext_emotion_tts__runs;
ALTER TABLE ext_emotion_tts__runs__new RENAME TO ext_emotion_tts__runs;
CREATE INDEX IF NOT EXISTS ext_emotion_tts_idx_runs_deployment_queued
    ON ext_emotion_tts__runs (deployment_id, queued_at DESC);
CREATE INDEX IF NOT EXISTS ext_emotion_tts_idx_runs_status
    ON ext_emotion_tts__runs (status);
CREATE INDEX IF NOT EXISTS ext_emotion_tts_idx_runs_original
    ON ext_emotion_tts__runs (original_run_id);

COMMIT;

PRAGMA foreign_keys = ON;
