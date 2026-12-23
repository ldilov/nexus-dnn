use std::collections::HashMap;
use std::fmt::Write;
use std::io::ErrorKind;
use std::path::Path;
use std::sync::{Arc, Weak};

use serde::Serialize;
use serde_json::{json, Value};
use tokio::io::{AsyncReadExt, AsyncSeekExt, AsyncWriteExt};
use tokio::sync::Mutex;

use crate::errors::{ExtensionError, Result};
use crate::storage::{RenderRunRow, RenderSegmentRow};

pub const JOURNAL_MAX_BYTES: u64 = 4 * 1024 * 1024;
const READ_TAIL_BYTES: u64 = 1024 * 1024;
const MAX_MESSAGE_CHARS: usize = 4096;

#[derive(Clone, Default)]
pub struct RunJournal {
    writers: Arc<Mutex<HashMap<String, Weak<Mutex<()>>>>>,
}

impl RunJournal {
    pub async fn record(
        &self,
        runs_dir: &Path,
        run_id: &str,
        level: &str,
        event: &str,
        fields: Value,
    ) {
        let lock = {
            let mut writers = self.writers.lock().await;
            writers.retain(|_, writer| writer.strong_count() > 0);
            let lock = writers
                .get(run_id)
                .and_then(Weak::upgrade)
                .unwrap_or_else(|| Arc::new(Mutex::new(())));
            writers.insert(run_id.to_owned(), Arc::downgrade(&lock));
            lock
        };
        let _writer = lock.lock().await;
        if let Err(error) = append(runs_dir, run_id, level, event, fields).await {
            tracing::warn!(run_id, %error, "failed to persist run diagnostics");
        }
    }
}

async fn append(
    runs_dir: &Path,
    run_id: &str,
    level: &str,
    event: &str,
    fields: Value,
) -> Result<()> {
    if !safe_run_id(run_id) {
        return Err(ExtensionError::InvalidRequest("invalid run id".into()));
    }
    let dir = runs_dir.join(run_id);
    tokio::fs::create_dir_all(&dir)
        .await
        .map_err(|error| io_error(&error))?;
    let root = tokio::fs::canonicalize(runs_dir)
        .await
        .map_err(|error| io_error(&error))?;
    let dir = tokio::fs::canonicalize(dir)
        .await
        .map_err(|error| io_error(&error))?;
    if dir != root.join(run_id) {
        return Err(ExtensionError::NotFound("run journal".into()));
    }
    let path = dir.join("events.jsonl");
    let message = describe_event(event, &fields);
    let now = chrono::Utc::now();
    let mut line = serde_json::to_vec(&json!({
        "ts": now.timestamp(), "timestamp_ms": now.timestamp_millis(),
        "level": level, "target": "ltx.runner", "event": message,
    }))
    .map_err(|error| ExtensionError::Internal(error.to_string()))?;
    line.push(b'\n');
    if let Ok(meta) = tokio::fs::symlink_metadata(&path).await {
        if !meta.is_file() || meta.file_type().is_symlink() {
            return Err(ExtensionError::NotFound("run journal".into()));
        }
        if meta.len().saturating_add(line.len() as u64) > JOURNAL_MAX_BYTES {
            let rotated = dir.join("events.jsonl.1");
            match tokio::fs::remove_file(&rotated).await {
                Ok(()) => {}
                Err(error) if error.kind() == ErrorKind::NotFound => {}
                Err(error) => return Err(io_error(&error)),
            }
            tokio::fs::rename(&path, rotated)
                .await
                .map_err(|error| io_error(&error))?;
        }
    }
    let mut file = tokio::fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(path)
        .await
        .map_err(|error| io_error(&error))?;
    file.write_all(&line)
        .await
        .map_err(|error| io_error(&error))?;
    // Tokio filesystem writes are buffered; completion must precede terminal status visibility.
    file.flush().await.map_err(|error| io_error(&error))
}

#[derive(Debug, Serialize)]
pub struct LogEntry {
    pub timestamp: i64,
    pub level: String,
    pub message: String,
}

#[derive(Debug, Serialize)]
pub struct RunLogs {
    pub entries: Vec<LogEntry>,
    pub truncated: bool,
    pub historical: bool,
}

pub async fn read_logs(
    runs_dir: &Path,
    run: &RenderRunRow,
    segments: &[RenderSegmentRow],
    limit: usize,
) -> Result<RunLogs> {
    if !safe_run_id(&run.id) {
        return Err(ExtensionError::NotFound("run logs".into()));
    }
    let limit = limit.clamp(1, 1000);
    let mut lines = Vec::new();
    let mut truncated = false;
    let mut found = false;
    for (source, name) in [
        "events.jsonl.1",
        "events.jsonl",
        "worker-log.jsonl.1",
        "worker-log.jsonl",
    ]
    .iter()
    .enumerate()
    {
        let path = runs_dir.join(&run.id).join(name);
        if let Some((bytes, skipped)) = read_tail(&path, runs_dir).await? {
            found = true;
            truncated |= skipped;
            for (line, raw) in bytes.split(|byte| *byte == b'\n').enumerate() {
                let Ok(value) = serde_json::from_slice::<Value>(raw) else {
                    continue;
                };
                let Some(timestamp) = value["timestamp_ms"]
                    .as_i64()
                    .or_else(|| value["ts"].as_f64().and_then(seconds_to_millis))
                else {
                    continue;
                };
                let Some(event) = value["event"].as_str() else {
                    continue;
                };
                let level = value["level"]
                    .as_str()
                    .unwrap_or("info")
                    .to_ascii_lowercase();
                let target = value["target"].as_str().unwrap_or("");
                let message = if target.is_empty() {
                    describe_event(event, &value)
                } else {
                    format!("[{target}] {}", describe_event(event, &value))
                };
                lines.push((
                    timestamp,
                    source,
                    line,
                    LogEntry {
                        timestamp,
                        level,
                        message: cap(&message),
                    },
                ));
            }
        }
    }
    if !found || lines.is_empty() {
        return Ok(historical(run, segments, limit));
    }
    lines.sort_by_key(|(timestamp, source, line, _)| (*timestamp, *source, *line));
    if lines.len() > limit {
        truncated = true;
        lines.drain(..lines.len() - limit);
    }
    Ok(RunLogs {
        entries: lines.into_iter().map(|(_, _, _, entry)| entry).collect(),
        truncated,
        historical: false,
    })
}

async fn read_tail(path: &Path, runs_dir: &Path) -> Result<Option<(Vec<u8>, bool)>> {
    let canonical = match tokio::fs::canonicalize(path).await {
        Ok(path) => path,
        Err(error) if error.kind() == ErrorKind::NotFound => return Ok(None),
        Err(error) => return Err(io_error(&error)),
    };
    let root = tokio::fs::canonicalize(runs_dir)
        .await
        .map_err(|error| io_error(&error))?;
    let scope_root = tokio::fs::canonicalize(
        path.parent()
            .ok_or_else(|| ExtensionError::NotFound("run logs".into()))?,
    )
    .await
    .map_err(|error| io_error(&error))?;
    let expected_dir = root.join(
        path.parent()
            .and_then(Path::file_name)
            .ok_or_else(|| ExtensionError::NotFound("run logs".into()))?,
    );
    if scope_root != expected_dir || !canonical.starts_with(scope_root) {
        return Err(ExtensionError::NotFound("run logs".into()));
    }
    let mut file = tokio::fs::File::open(canonical)
        .await
        .map_err(|error| io_error(&error))?;
    let metadata = file.metadata().await.map_err(|error| io_error(&error))?;
    if !metadata.is_file() {
        return Err(ExtensionError::NotFound("run logs".into()));
    }
    let offset = metadata.len().saturating_sub(READ_TAIL_BYTES);
    file.seek(std::io::SeekFrom::Start(offset))
        .await
        .map_err(|error| io_error(&error))?;
    let mut bytes = Vec::new();
    file.take(READ_TAIL_BYTES)
        .read_to_end(&mut bytes)
        .await
        .map_err(|error| io_error(&error))?;
    if offset > 0 {
        let start = bytes
            .iter()
            .position(|byte| *byte == b'\n')
            .map_or(bytes.len(), |index| index + 1);
        bytes.drain(..start);
    }
    Ok(Some((bytes, offset > 0)))
}

fn historical(run: &RenderRunRow, segments: &[RenderSegmentRow], limit: usize) -> RunLogs {
    let mut entries = vec![LogEntry {
        timestamp: run.created_at.timestamp_millis(),
        level: "info".into(),
        message: "Historical run created; saved status timeline (original worker logs unavailable)"
            .into(),
    }];
    if let Some(started) = run.started_at {
        entries.push(LogEntry {
            timestamp: started.timestamp_millis(),
            level: "info".into(),
            message: "Render started".into(),
        });
    }
    for segment in segments {
        if let Some(started) = segment.started_at {
            entries.push(LogEntry {
                timestamp: started.timestamp_millis(),
                level: "info".into(),
                message: format!("Range {} started", segment.segment_index + 1),
            });
        }
        if let Some(finished) = segment.completed_at {
            entries.push(LogEntry {
                timestamp: finished.timestamp_millis(),
                level: if segment.status == "failed" {
                    "error"
                } else {
                    "info"
                }
                .into(),
                message: cap(&format!(
                    "Range {} {}{}",
                    segment.segment_index + 1,
                    segment.status,
                    segment
                        .error_message
                        .as_ref()
                        .map_or(String::new(), |error| format!(": {error}"))
                )),
            });
        }
    }
    if let Some(finished) = run.completed_at.or(run.cancelled_at) {
        entries.push(LogEntry {
            timestamp: finished.timestamp_millis(),
            level: if run.status == "failed" {
                "error"
            } else {
                "info"
            }
            .into(),
            message: cap(&format!(
                "Render {}{}",
                run.status,
                run.error_message
                    .as_ref()
                    .map_or(String::new(), |error| format!(": {error}"))
            )),
        });
    }
    entries.sort_by_key(|entry| entry.timestamp);
    let truncated = entries.len() > limit;
    if truncated {
        entries.drain(..entries.len() - limit);
    }
    RunLogs {
        entries,
        truncated,
        historical: true,
    }
}

#[must_use]
pub fn safe_run_id(id: &str) -> bool {
    !id.is_empty()
        && id.len() <= 64
        && id
            .bytes()
            .all(|byte| byte.is_ascii_alphanumeric() || byte == b'_' || byte == b'-')
}

fn describe_event(event: &str, fields: &Value) -> String {
    let mut message = crate::diagnostic_redaction::scrub(event);
    if let Some(fields) = fields.as_object() {
        for (key, value) in fields {
            if !matches!(
                key.as_str(),
                "ts" | "timestamp_ms" | "level" | "target" | "event" | "run_id" | "request_id"
            ) && !["image", "path"]
                .iter()
                .any(|term| key.to_ascii_lowercase().contains(term))
                && !matches!(
                    key.to_ascii_lowercase().as_str(),
                    "prompt"
                        | "negative_prompt"
                        | "style_prompt"
                        | "character_prompt"
                        | "secret"
                        | "token"
                        | "access_token"
                        | "refresh_token"
                        | "hf_token"
                        | "api_key"
                        | "password"
                        | "authorization"
                        | "client_secret"
                )
                && (value.is_string() || value.is_number() || value.is_boolean())
            {
                write!(
                    message,
                    " · {key}={}",
                    value
                        .as_str()
                        .map_or_else(|| value.to_string(), crate::diagnostic_redaction::scrub)
                )
                .expect("writing to String cannot fail");
            }
        }
    }
    cap(&message)
}

fn cap(message: &str) -> String {
    crate::diagnostic_redaction::scrub(message)
        .chars()
        .take(MAX_MESSAGE_CHARS)
        .collect()
}
fn io_error(error: &std::io::Error) -> ExtensionError {
    ExtensionError::Internal(format!("run diagnostics: {error}"))
}

pub(crate) fn seconds_to_millis(seconds: f64) -> Option<i64> {
    std::time::Duration::try_from_secs_f64(seconds)
        .ok()
        .and_then(|duration| i64::try_from(duration.as_millis()).ok())
}
