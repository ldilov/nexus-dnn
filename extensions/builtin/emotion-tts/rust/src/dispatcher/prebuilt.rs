//! Explicit storyboard segments accepted by `POST /deployments/{id}/runs`.

use serde_json::Value;

use crate::domain::{EmotionTtsError, Result};
use crate::storage::repo_traits::RunRow;

const MAX_LINE_ID_CHARS: usize = 64;
const MAX_INPUTS_BYTES: usize = 64 * 1024;
const MAX_SEED: i64 = 2_147_483_647;

#[derive(Debug, Clone, serde::Deserialize)]
pub struct PrebuiltSegment {
    pub text: String,
    pub voice_asset_id: String,
    #[serde(default)]
    pub speaker_label: Option<String>,
    #[serde(default)]
    pub emotion: Option<Value>,
    #[serde(default)]
    pub line_id: Option<String>,
    #[serde(default)]
    pub seed: Option<i64>,
    #[serde(default)]
    pub inputs: Option<String>,
}

impl PrebuiltSegment {
    pub fn resolve_seed(&self, run: &RunRow, index: usize) -> i64 {
        if let Some(seed) = self.seed {
            return seed;
        }
        match run.seed_strategy.as_str() {
            "increment_per_line" => run
                .base_seed
                .saturating_add(i64::try_from(index).unwrap_or(i64::MAX)),
            _ => run.base_seed,
        }
    }
}

#[derive(serde::Deserialize)]
struct LineFields {
    line_id: Option<String>,
    seed: Option<i64>,
    inputs: Option<String>,
}

/// Checks the shape of each segment and its take fields; the rest is checked on dispatch.
pub fn validate_line_fields(segments: &Value) -> Result<()> {
    let Some(segments) = segments.as_array() else {
        return Ok(());
    };
    for (index, segment) in segments.iter().enumerate() {
        if !segment.is_object() {
            return Err(invalid_segment(index, "must be an object"));
        }
        validate_segment(segment).map_err(|reason| invalid_segment(index, &reason))?;
    }
    Ok(())
}

fn invalid_segment(index: usize, reason: &str) -> EmotionTtsError {
    EmotionTtsError::validation(format!("prebuilt segment {index}: {reason}"))
}

fn validate_segment(segment: &Value) -> std::result::Result<(), String> {
    let fields: LineFields =
        serde::Deserialize::deserialize(segment).map_err(|e: serde_json::Error| e.to_string())?;
    if fields.line_id.is_some_and(|id| !is_valid_line_id(&id)) {
        return Err("line_id must be 1-64 characters of [A-Za-z0-9_-]".into());
    }
    if fields
        .seed
        .is_some_and(|seed| !(0..=MAX_SEED).contains(&seed))
    {
        return Err(format!("seed must be 0..={MAX_SEED}"));
    }
    if fields
        .inputs
        .is_some_and(|inputs| inputs.len() > MAX_INPUTS_BYTES)
    {
        return Err(format!("inputs must be at most {MAX_INPUTS_BYTES} bytes"));
    }
    Ok(())
}

fn is_valid_line_id(id: &str) -> bool {
    let is_allowed = |byte: u8| byte.is_ascii_alphanumeric() || byte == b'_' || byte == b'-';
    (1..=MAX_LINE_ID_CHARS).contains(&id.len()) && id.bytes().all(is_allowed)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn run_with_strategy(seed_strategy: &str) -> RunRow {
        serde_json::from_value(json!({
            "run_id": crate::domain::RunId::new().as_str(), "deployment_id": "dep_test",
            "kind": "batch", "status": "queued", "script_snapshot": "",
            "parser_mode": "dialogue", "generation_settings_json": "{}", "output_format": "wav",
            "speed_factor": 1.0, "speed_mode": "preserve_pitch", "cache_policy": "use_cache",
            "seed_strategy": seed_strategy, "base_seed": 42, "extension_version": "t",
            "queued_at": 0
        }))
        .unwrap()
    }

    fn segment(seed: Option<i64>) -> PrebuiltSegment {
        serde_json::from_value(json!({"text": "hi", "voice_asset_id": "va", "seed": seed})).unwrap()
    }

    #[test]
    fn explicit_seed_wins_over_every_seed_strategy() {
        for strategy in ["fixed", "increment_per_line"] {
            let run = run_with_strategy(strategy);

            assert_eq!(segment(Some(0)).resolve_seed(&run, 3), 0);
        }
    }

    #[test]
    fn missing_seed_follows_the_run_strategy() {
        assert_eq!(
            segment(None).resolve_seed(&run_with_strategy("fixed"), 3),
            42
        );
        assert_eq!(
            segment(None).resolve_seed(&run_with_strategy("increment_per_line"), 3),
            45
        );
    }

    #[test]
    fn rejects_out_of_range_line_fields_with_a_validation_error() {
        for fields in [
            json!([{"line_id": "é"}]),
            json!([{"seed": -1}]),
            json!([{"inputs": "é".repeat(MAX_INPUTS_BYTES / 2 + 1)}]),
            json!([["hi", "va", null, null, "intro", -5, null]]),
            json!(["x"]),
        ] {
            let result = validate_line_fields(&fields);

            assert!(
                matches!(result, Err(EmotionTtsError::Validation(_))),
                "{fields}"
            );
        }
    }

    #[test]
    fn leaves_segments_without_line_fields_unchecked() {
        for segments in [json!([{"text": 5}]), json!({}), json!(null)] {
            assert!(validate_line_fields(&segments).is_ok(), "{segments}");
        }
    }
}
