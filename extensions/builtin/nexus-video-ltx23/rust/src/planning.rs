#![allow(
    clippy::cast_possible_truncation,
    clippy::cast_precision_loss,
    clippy::cast_sign_loss,
    clippy::cast_lossless
)]

use crate::errors::{ExtensionError, Result};
use crate::schemas::{
    AdvancedSettings, CreateRenderRequest, InterpolationMethod, JoinMode, PlanWarning,
    QualityPreset, RenderMode, RenderPlan, RenderSegmentPlan, RuntimeProfilePreference, VramRisk,
};

const DEFAULT_BASE_FPS: u32 = 24;
const DEFAULT_OUTPUT_FPS: u32 = 48;
const DEFAULT_SEGMENT_SECONDS: f32 = 4.0;
const DEFAULT_OVERLAP_SECONDS: f32 = 0.5;
const MIN_DURATION: f32 = 1.0;
const MAX_DURATION: f32 = 300.0;
const LTX25_WIDTH: u32 = 1536;
const LTX25_HEIGHT: u32 = 896;
const LTX25_SEGMENT_SECONDS: f32 = 5.0;
const LTX25_OVERLAP_SECONDS: f32 = 0.0;
const LTX25_DIM_GRID: u32 = 64;
const LTX25_MIN_SIDE: u32 = 256;
const LTX25_MAX_SIDE: u32 = 2048;
const LTX25_MAX_AREA: u32 = LTX25_WIDTH * LTX25_HEIGHT;
const EXTEND_MAX_WINDOW_FRAMES: u32 = 505;

#[must_use]
pub fn ltx_frame_count(seconds: f32, fps: u32) -> u32 {
    if seconds <= 0.0 || fps == 0 {
        return 1;
    }
    let raw = f64::from(seconds).mul_add(f64::from(fps), -1e-6).ceil() as i64;
    let q = ((raw - 1).max(0) as f64 / 8.0).ceil() as i64;
    (8 * q + 1).max(1) as u32
}

#[must_use]
pub fn ltx25_total_frames(seconds: f32, fps: u32) -> u32 {
    (f64::from(seconds) * f64::from(fps)).round() as u32
}

#[must_use]
pub fn segment_count(duration_seconds: f32, segment_seconds: f32, overlap_seconds: f32) -> u32 {
    if duration_seconds <= 0.0 || segment_seconds <= 0.0 {
        return 0;
    }
    if duration_seconds <= segment_seconds {
        return 1;
    }
    let stride = (segment_seconds - overlap_seconds).max(0.1);
    let extra = ((duration_seconds - segment_seconds) / stride).ceil() as u32;
    1 + extra
}

#[must_use]
const fn quality_preset_dims(preset: QualityPreset) -> (u32, u32) {
    match preset {
        QualityPreset::Draft => (832, 480),
        QualityPreset::Balanced16gb => (960, 544),
        QualityPreset::Quality16gb => (1280, 720),
        QualityPreset::High => (1920, 1088),
    }
}

#[must_use]
const fn quality_preset_gpu_budget_mb(preset: QualityPreset) -> u32 {
    match preset {
        QualityPreset::Draft => 10_000,
        QualityPreset::Balanced16gb | QualityPreset::Quality16gb => 14_500,
        QualityPreset::High => 22_000,
    }
}

#[must_use]
const fn align_to_32(value: u32) -> u32 {
    value.div_ceil(32) * 32
}

/// Snap down to the 64 grid (keeps the half-res stage on 32), then bound side and area.
fn ltx25_frame(width: u32, height: u32) -> Result<(u32, u32)> {
    let (w, h) = (
        width / LTX25_DIM_GRID * LTX25_DIM_GRID,
        height / LTX25_DIM_GRID * LTX25_DIM_GRID,
    );
    let side_ok = |v: u32| (LTX25_MIN_SIDE..=LTX25_MAX_SIDE).contains(&v);
    if !side_ok(w) || !side_ok(h) {
        return Err(ExtensionError::InvalidRequest(format!(
            "LTX-2.5 frame {w}x{h} (snapped from {width}x{height}) needs each side in              [{LTX25_MIN_SIDE}, {LTX25_MAX_SIDE}]"
        )));
    }
    if u64::from(w) * u64::from(h) > u64::from(LTX25_MAX_AREA) {
        return Err(ExtensionError::InvalidRequest(format!(
            "LTX-2.5 frame {w}x{h} exceeds the {LTX25_MAX_AREA} px area budget"
        )));
    }
    Ok((w, h))
}

#[must_use]
const fn segment_seed(base: u64, index: u32) -> u64 {
    // Deterministic mixing. Cheap splitmix-style hash; not cryptographic.
    let mut h = base.wrapping_add(0x9E37_79B9_7F4A_7C15);
    h ^= (index as u64).wrapping_mul(0xBF58_476D_1CE4_E5B9);
    h = h.wrapping_mul(0x94D0_49BB_1331_11EB);
    h ^= h >> 33;
    h
}

/// Walk the user-supplied `scenes[]` script using per-scene durations
/// as a virtual timeline; return the scene that overlaps the midpoint
/// of the given segment window. Falls back to None when no scenes are
/// provided, when an overlapping scene has an empty prompt, or when
/// the segment falls past the end of the script (last scene's prompt
/// is used as a "tail" anchor in that case).
#[must_use]
fn pick_scene_prompt(
    scenes: &[crate::schemas::SceneSpec],
    seg_start: f32,
    seg_duration: f32,
    seg_index: u32,
) -> Option<String> {
    if scenes.is_empty() {
        return None;
    }
    let midpoint = seg_duration.mul_add(0.5, seg_start);
    let total: f32 = scenes
        .iter()
        .map(|s| s.duration_seconds.unwrap_or(0.0).max(0.0))
        .sum();
    // If no scene declared its own duration, distribute evenly by index.
    let prompt = if total <= 0.0 {
        let idx = (seg_index as usize) % scenes.len();
        scenes.get(idx).map(|s| s.prompt.clone())
    } else {
        let mut accum = 0.0_f32;
        let mut picked: Option<&crate::schemas::SceneSpec> = None;
        for scene in scenes {
            let dur = scene.duration_seconds.unwrap_or(0.0).max(0.0);
            accum += dur;
            if midpoint <= accum {
                picked = Some(scene);
                break;
            }
        }
        // Past the script's end → tail-anchor on the last scene.
        picked.or_else(|| scenes.last()).map(|s| s.prompt.clone())
    };
    prompt.and_then(|p| if p.trim().is_empty() { None } else { Some(p) })
}

#[must_use]
fn pick_scene_seed(
    scenes: &[crate::schemas::SceneSpec],
    base_seed: u64,
    seg_start: f32,
    seg_duration: f32,
    seg_index: u32,
) -> u64 {
    if scenes.is_empty() {
        return segment_seed(base_seed, seg_index);
    }
    // Reuse the same scene-walk as for prompts so a single SceneSpec's
    // seed override applies to every segment it covers (preserves the
    let midpoint = seg_duration.mul_add(0.5, seg_start);
    let total: f32 = scenes
        .iter()
        .map(|s| s.duration_seconds.unwrap_or(0.0).max(0.0))
        .sum();
    let scene = if total <= 0.0 {
        scenes.get((seg_index as usize) % scenes.len())
    } else {
        let mut accum = 0.0_f32;
        let mut picked: Option<&crate::schemas::SceneSpec> = None;
        for s in scenes {
            accum += s.duration_seconds.unwrap_or(0.0).max(0.0);
            if midpoint <= accum {
                picked = Some(s);
                break;
            }
        }
        picked.or_else(|| scenes.last())
    };
    scene
        .and_then(|s| s.seed)
        .unwrap_or_else(|| segment_seed(base_seed, seg_index))
}

#[must_use]
fn estimate_vram_risk(
    width: u32,
    height: u32,
    frame_count: u32,
    budget_mb: u32,
    profile: RuntimeProfilePreference,
) -> VramRisk {
    let pixels = u64::from(width) * u64::from(height);
    let cost = pixels * u64::from(frame_count);
    let cost_score = cost / 1_000_000;
    let budget_score = u64::from(budget_mb);

    match profile {
        RuntimeProfilePreference::Rtx50Nvfp4 if budget_score < 16_000 => VramRisk::Risky,
        _ if cost_score < 400 => VramRisk::Safe,
        _ if cost_score < 700 => VramRisk::Moderate,
        _ if cost_score < 1_100 => VramRisk::Risky,
        _ => VramRisk::LikelyToFail,
    }
}

fn largest_8n_plus_1(frames: u32) -> u32 {
    8 * (frames.max(1).saturating_sub(1) / 8) + 1
}

/// Rejects an `extend` render whose `context + F - 1` window exceeds the cap.
fn check_extend_window(segments: &[RenderSegmentPlan], advanced: &AdvancedSettings) -> Result<()> {
    if advanced.join_mode == Some(JoinMode::Handoff) {
        return Ok(());
    }
    let context = advanced
        .extend_context_frames
        .unwrap_or(crate::schemas::EXTEND_CONTEXT_DEFAULT);
    for pair in segments.windows(2) {
        let largest_prior = largest_8n_plus_1(pair[0].frame_count);
        let window = context.min(largest_prior) + pair[1].frame_count - 1;
        if window > EXTEND_MAX_WINDOW_FRAMES {
            return Err(ExtensionError::PlanInvalid(format!(
                "extend window {window} frames (context {context} + segment {} frames) \
                 exceeds {EXTEND_MAX_WINDOW_FRAMES}; lower advanced.extend_context_frames \
                 or shorten segments",
                pair[1].frame_count
            )));
        }
    }
    Ok(())
}

#[allow(clippy::too_many_lines)]
pub fn plan_render(req: &CreateRenderRequest, runtime_profile: &str) -> Result<RenderPlan> {
    if req.prompt.trim().is_empty() {
        return Err(ExtensionError::InvalidRequest(
            "prompt cannot be empty".into(),
        ));
    }
    if req.duration_seconds < MIN_DURATION || req.duration_seconds > MAX_DURATION {
        return Err(ExtensionError::InvalidRequest(format!(
            "duration_seconds must be in [{MIN_DURATION}, {MAX_DURATION}]; got {}",
            req.duration_seconds
        )));
    }

    let is_ltx25 = crate::runtime_selection::is_ltx25_family(runtime_profile);
    let (width, height) = if is_ltx25 {
        ltx25_frame(
            req.width.unwrap_or(LTX25_WIDTH),
            req.height.unwrap_or(LTX25_HEIGHT),
        )?
    } else {
        let (default_w, default_h) = quality_preset_dims(req.quality_preset);
        (
            align_to_32(req.width.unwrap_or(default_w)),
            align_to_32(req.height.unwrap_or(default_h)),
        )
    };
    let base_fps = req.base_fps.unwrap_or(DEFAULT_BASE_FPS);
    let default_output_fps = if is_ltx25 {
        base_fps
    } else {
        DEFAULT_OUTPUT_FPS
    };
    let output_fps = req
        .advanced
        .output_fps
        .or(req.output_fps)
        .unwrap_or(default_output_fps);
    let segment_seconds = req.advanced.segment_seconds.unwrap_or(if is_ltx25 {
        LTX25_SEGMENT_SECONDS
    } else {
        DEFAULT_SEGMENT_SECONDS
    });
    let overlap_seconds = req.advanced.overlap_seconds.unwrap_or(if is_ltx25 {
        LTX25_OVERLAP_SECONDS
    } else {
        DEFAULT_OVERLAP_SECONDS
    });

    let segment_count_val = segment_count(req.duration_seconds, segment_seconds, overlap_seconds);
    if segment_count_val == 0 {
        return Err(ExtensionError::PlanInvalid("computed zero segments".into()));
    }

    let base_seed = req.seed.unwrap_or_else(|| {
        // Time-based default if not supplied. Deterministic per second.
        use std::time::{SystemTime, UNIX_EPOCH};
        SystemTime::now()
            .duration_since(UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(42)
    });

    let frame_count_per_segment = ltx_frame_count(segment_seconds, base_fps);

    let mut segments = Vec::with_capacity(segment_count_val as usize);
    let stride = (segment_seconds - overlap_seconds).max(0.1);
    for i in 0..segment_count_val {
        let start = if i == 0 { 0.0 } else { i as f32 * stride };
        let duration = if i + 1 == segment_count_val {
            // Last part runs to the end: LTX-2.5 keeps the short remainder;
            // other profiles stretch it to a full segment (coverage >= duration).
            let remainder = req.duration_seconds - start;
            if is_ltx25 {
                remainder.min(segment_seconds)
            } else {
                remainder.max(segment_seconds)
            }
        } else {
            segment_seconds
        };
        let action_prompt = pick_scene_prompt(&req.scenes, start, duration, i);
        let mut seed = pick_scene_seed(&req.scenes, base_seed, start, duration, i);
        if is_ltx25 && i == 0 && seed == segment_seed(base_seed, 0) {
            seed = base_seed;
        }
        segments.push(RenderSegmentPlan {
            index: i,
            start_time_seconds: start,
            duration_seconds: duration,
            overlap_seconds,
            frame_count: ltx_frame_count(duration, base_fps),
            seed,
            action_prompt,
        });
    }

    if is_ltx25 {
        check_extend_window(&segments, &req.advanced)?;
    }

    // Plan-time compatibility gate: reject the three known-bad
    // quant/offload/sampler combinations here, with an actionable
    let max_segment_frames = segments
        .iter()
        .map(|s| s.frame_count)
        .max()
        .unwrap_or(frame_count_per_segment);
    crate::compatibility::check_known_incompatibilities(
        runtime_profile,
        &req.advanced,
        max_segment_frames,
    )?;

    let budget = quality_preset_gpu_budget_mb(req.quality_preset);
    let risk = estimate_vram_risk(
        width,
        height,
        frame_count_per_segment,
        budget,
        req.runtime_profile,
    );

    let mut warnings = Vec::new();
    if matches!(risk, VramRisk::Risky | VramRisk::LikelyToFail) {
        warnings.push(PlanWarning {
            code: "vram_risk".into(),
            message: format!(
                "selected preset is {risk:?} for the chosen runtime; consider 'balanced_16gb'"
            ),
        });
    }
    if req.duration_seconds > 60.0 {
        warnings.push(PlanWarning {
            code: "long_render".into(),
            message: "renders over 60s incur warm-mode restarts; expect noticeable runtime restarts mid-render.".into(),
        });
    }

    let default_interpolation = if is_ltx25 && output_fps == base_fps {
        InterpolationMethod::None
    } else {
        InterpolationMethod::Rife2x
    };
    let interpolation = req.advanced.interpolation.unwrap_or(default_interpolation);

    Ok(RenderPlan {
        mode: RenderMode::ExternalSegments,
        width,
        height,
        base_fps,
        output_fps,
        requested_duration_seconds: req.duration_seconds,
        planned_duration_seconds: req.duration_seconds,
        segment_count: segment_count_val,
        segments,
        runtime_profile: runtime_profile.to_string(),
        gpu_memory_budget_mb: budget,
        interpolation,
        warnings,
        vram_risk: risk,
        total_frames: is_ltx25.then(|| ltx25_total_frames(req.duration_seconds, base_fps)),
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::schemas::AdvancedSettings;

    fn plan_with_frames(frame_count: u32) -> RenderSegmentPlan {
        RenderSegmentPlan {
            index: 0,
            start_time_seconds: 0.0,
            duration_seconds: 1.0,
            overlap_seconds: 0.0,
            frame_count,
            seed: 0,
            action_prompt: None,
        }
    }

    #[test]
    fn largest_8n_plus_1_rounds_down() {
        for (input, expected) in [(70, 65), (73, 73), (9, 9), (8, 1), (1, 1), (0, 1)] {
            assert_eq!(largest_8n_plus_1(input), expected, "{input}");
        }
    }

    #[test]
    fn extend_window_uses_the_rounded_down_prior() {
        let advanced = AdvancedSettings {
            extend_context_frames: Some(73),
            ..Default::default()
        };
        let segments = [plan_with_frames(70), plan_with_frames(441)];
        check_extend_window(&segments, &advanced).expect("65 + 440 fits 505");
    }

    #[test]
    fn extend_window_error_has_no_space_runs() {
        let advanced = AdvancedSettings::default();
        let segments = [plan_with_frames(121), plan_with_frames(600)];
        let err = check_extend_window(&segments, &advanced).expect_err("over cap");
        assert!(!err.to_string().contains("  "), "{err}");
    }

    #[test]
    fn ltx_frame_count_satisfies_8n_plus_1() {
        for seconds in [1.0_f32, 2.5, 4.0, 5.0, 7.3, 10.0] {
            let fc = ltx_frame_count(seconds, 24);
            assert_eq!(
                (fc - 1) % 8,
                0,
                "frame count {fc} for {seconds}s must be 8n+1"
            );
        }
    }

    #[test]
    fn ltx_frame_count_lower_bound_one() {
        assert_eq!(ltx_frame_count(0.0, 24), 1);
        assert_eq!(ltx_frame_count(-1.0, 24), 1);
        assert_eq!(ltx_frame_count(1.0, 0), 1);
    }

    #[test]
    fn segment_count_matches_spec_example() {
        // Spec doc 06 example: 30s / 4s segment / 0.5s overlap = 9 segments
        assert_eq!(segment_count(30.0, 4.0, 0.5), 9);
    }

    #[test]
    fn segment_count_handles_short_video() {
        assert_eq!(segment_count(2.0, 4.0, 0.5), 1);
        assert_eq!(segment_count(4.0, 4.0, 0.5), 1);
    }

    #[test]
    fn segment_count_handles_zero_overlap() {
        // Cumulative coverage must reach duration
        assert!(segment_count(20.0, 4.0, 0.0) >= 5);
    }

    #[test]
    fn plan_rejects_empty_prompt() {
        let req = CreateRenderRequest {
            project_id: None,
            deployment_id: None,
            input_image_artifact_id: None,
            prompt: "   ".into(),
            negative_prompt: None,
            style_prompt: None,
            character_prompt: None,
            scenes: Vec::new(),
            duration_seconds: 10.0,
            runtime_profile: RuntimeProfilePreference::Auto,
            quality_preset: QualityPreset::Balanced16gb,
            width: None,
            height: None,
            base_fps: None,
            output_fps: None,
            seed: Some(42),
            advanced: AdvancedSettings::default(),
        };
        assert!(plan_render(&req, "fake").is_err());
    }

    #[test]
    fn plan_rejects_out_of_range_duration() {
        let mk = |dur: f32| CreateRenderRequest {
            project_id: None,
            deployment_id: None,
            input_image_artifact_id: None,
            prompt: "x".into(),
            negative_prompt: None,
            style_prompt: None,
            character_prompt: None,
            scenes: Vec::new(),
            duration_seconds: dur,
            runtime_profile: RuntimeProfilePreference::Auto,
            quality_preset: QualityPreset::Balanced16gb,
            width: None,
            height: None,
            base_fps: None,
            output_fps: None,
            seed: Some(42),
            advanced: AdvancedSettings::default(),
        };
        assert!(plan_render(&mk(0.5), "fake").is_err());
        assert!(plan_render(&mk(301.0), "fake").is_err());
        assert!(plan_render(&mk(10.0), "fake").is_ok());
    }

    #[test]
    fn plan_aligns_dims_to_32() {
        let req = CreateRenderRequest {
            project_id: None,
            deployment_id: None,
            input_image_artifact_id: None,
            prompt: "x".into(),
            negative_prompt: None,
            style_prompt: None,
            character_prompt: None,
            scenes: Vec::new(),
            duration_seconds: 10.0,
            runtime_profile: RuntimeProfilePreference::Auto,
            quality_preset: QualityPreset::Balanced16gb,
            width: Some(961),
            height: Some(545),
            base_fps: None,
            output_fps: None,
            seed: Some(42),
            advanced: AdvancedSettings::default(),
        };
        let plan = plan_render(&req, "fake").unwrap();
        assert_eq!(plan.width % 32, 0);
        assert_eq!(plan.height % 32, 0);
        assert!(plan.width >= 961);
        assert!(plan.height >= 545);
    }

    #[test]
    fn plan_segment_seeds_are_deterministic_and_distinct() {
        let req = CreateRenderRequest {
            project_id: None,
            deployment_id: None,
            input_image_artifact_id: None,
            prompt: "test".into(),
            negative_prompt: None,
            style_prompt: None,
            character_prompt: None,
            scenes: Vec::new(),
            duration_seconds: 30.0,
            runtime_profile: RuntimeProfilePreference::Auto,
            quality_preset: QualityPreset::Balanced16gb,
            width: None,
            height: None,
            base_fps: None,
            output_fps: None,
            seed: Some(123_456),
            advanced: AdvancedSettings::default(),
        };
        let plan1 = plan_render(&req, "fake").unwrap();
        let plan2 = plan_render(&req, "fake").unwrap();
        // Determinism
        for (a, b) in plan1.segments.iter().zip(plan2.segments.iter()) {
            assert_eq!(a.seed, b.seed);
        }
        // Distinctness
        let mut seeds: Vec<_> = plan1.segments.iter().map(|s| s.seed).collect();
        seeds.sort_unstable();
        seeds.dedup();
        assert_eq!(seeds.len(), plan1.segments.len());
    }

    fn mk_request_with_scenes(
        duration: f32,
        scenes: Vec<crate::schemas::SceneSpec>,
    ) -> CreateRenderRequest {
        CreateRenderRequest {
            project_id: None,
            deployment_id: None,
            input_image_artifact_id: None,
            prompt: "global fallback prompt".into(),
            negative_prompt: None,
            style_prompt: None,
            character_prompt: None,
            scenes,
            duration_seconds: duration,
            runtime_profile: RuntimeProfilePreference::Auto,
            quality_preset: QualityPreset::Balanced16gb,
            width: None,
            height: None,
            base_fps: None,
            output_fps: None,
            seed: Some(999),
            advanced: AdvancedSettings::default(),
        }
    }

    #[test]
    fn plan_assigns_scene_prompt_by_timeline_midpoint() {
        let req = mk_request_with_scenes(
            12.0,
            vec![
                crate::schemas::SceneSpec {
                    prompt: "scene A: setup".into(),
                    duration_seconds: Some(4.0),
                    seed: None,
                },
                crate::schemas::SceneSpec {
                    prompt: "scene B: conflict".into(),
                    duration_seconds: Some(4.0),
                    seed: None,
                },
                crate::schemas::SceneSpec {
                    prompt: "scene C: resolution".into(),
                    duration_seconds: Some(4.0),
                    seed: None,
                },
            ],
        );
        let plan = plan_render(&req, "fake").unwrap();
        // 12s / 4s segments = 3 segments (approximately), each midpoint
        // lands in a different scene window.
        assert!(plan.segment_count >= 3);
        let action_prompts: Vec<String> = plan
            .segments
            .iter()
            .filter_map(|s| s.action_prompt.clone())
            .collect();
        // All three scene prompts should be represented across the segments.
        assert!(action_prompts.iter().any(|p| p.contains("scene A")));
        assert!(action_prompts.iter().any(|p| p.contains("scene B")));
        assert!(action_prompts.iter().any(|p| p.contains("scene C")));
    }

    #[test]
    fn plan_tail_anchors_past_scene_end() {
        // Render is 16s but scenes only cover 6s — segments past 6s
        // should adopt the last scene's prompt as a tail anchor.
        let req = mk_request_with_scenes(
            16.0,
            vec![
                crate::schemas::SceneSpec {
                    prompt: "intro shot".into(),
                    duration_seconds: Some(3.0),
                    seed: None,
                },
                crate::schemas::SceneSpec {
                    prompt: "epilogue freeze".into(),
                    duration_seconds: Some(3.0),
                    seed: None,
                },
            ],
        );
        let plan = plan_render(&req, "fake").unwrap();
        let last = plan.segments.last().unwrap();
        assert_eq!(last.action_prompt.as_deref(), Some("epilogue freeze"));
    }

    #[test]
    fn plan_falls_back_to_global_prompt_when_no_scenes() {
        let req = mk_request_with_scenes(8.0, Vec::new());
        let plan = plan_render(&req, "fake").unwrap();
        for seg in &plan.segments {
            assert!(
                seg.action_prompt.is_none(),
                "expected None, got {:?}",
                seg.action_prompt
            );
        }
    }

    #[test]
    fn plan_scene_seed_override_propagates() {
        let req = mk_request_with_scenes(
            8.0,
            vec![
                crate::schemas::SceneSpec {
                    prompt: "first".into(),
                    duration_seconds: Some(4.0),
                    seed: Some(7777),
                },
                crate::schemas::SceneSpec {
                    prompt: "second".into(),
                    duration_seconds: Some(4.0),
                    seed: Some(8888),
                },
            ],
        );
        let plan = plan_render(&req, "fake").unwrap();
        // Segments whose midpoint falls in the first scene should use seed 7777.
        for seg in &plan.segments {
            let midpoint = seg.duration_seconds.mul_add(0.5, seg.start_time_seconds);
            let expected = if midpoint <= 4.0 { 7777 } else { 8888 };
            assert_eq!(
                seg.seed, expected,
                "segment {} midpoint={}",
                seg.index, midpoint
            );
        }
    }

    #[test]
    fn plan_emits_long_render_warning_above_60s() {
        let req = CreateRenderRequest {
            project_id: None,
            deployment_id: None,
            input_image_artifact_id: None,
            prompt: "long".into(),
            negative_prompt: None,
            style_prompt: None,
            character_prompt: None,
            scenes: Vec::new(),
            duration_seconds: 120.0,
            runtime_profile: RuntimeProfilePreference::Auto,
            quality_preset: QualityPreset::Balanced16gb,
            width: None,
            height: None,
            base_fps: None,
            output_fps: None,
            seed: Some(1),
            advanced: AdvancedSettings::default(),
        };
        let plan = plan_render(&req, "fake").unwrap();
        assert!(plan.warnings.iter().any(|w| w.code == "long_render"));
    }

    fn mk_plain(duration: f32, seed: Option<u64>) -> CreateRenderRequest {
        let mut r = mk_request_with_scenes(duration, Vec::new());
        r.seed = seed;
        r
    }

    const LTX25: &str = "rtx50-ltx25-nvfp4";

    #[test]
    fn ltx25_defaults_dims_fps_segment_overlap() {
        let plan = plan_render(&mk_plain(5.0, Some(1)), LTX25).unwrap();
        assert_eq!((plan.width, plan.height), (1536, 896));
        assert_eq!((plan.base_fps, plan.output_fps), (24, 24));
        assert_eq!(plan.segments[0].frame_count, 121);
        assert!((plan.segments[0].overlap_seconds - 0.0).abs() < f32::EPSILON);
    }

    fn extend_request(context: u32, segment_seconds: f32) -> CreateRenderRequest {
        let mut r = mk_plain(segment_seconds * 2.0, Some(1));
        r.advanced.segment_seconds = Some(segment_seconds);
        r.advanced.extend_context_frames = Some(context);
        r
    }

    #[test]
    fn ltx25_extend_window_over_505_frames_is_rejected() {
        let err = plan_render(&extend_request(97, 17.7), LTX25).expect_err("window");
        assert!(err.to_string().contains("505"), "{err}");
    }

    #[test]
    fn ltx25_extend_window_at_the_default_is_accepted() {
        assert!(plan_render(&extend_request(73, 5.0), LTX25).is_ok());
    }

    #[test]
    fn ltx25_handoff_skips_the_extend_window_check() {
        let mut r = extend_request(97, 17.7);
        r.advanced.join_mode = Some(crate::schemas::JoinMode::Handoff);
        let err = plan_render(&r, LTX25).expect_err("nvfp4 ceiling still applies");
        assert!(!err.to_string().contains("extend window"), "{err}");
    }

    #[test]
    fn ltx25_ten_seconds_is_two_121_frame_segments() {
        let plan = plan_render(&mk_plain(10.0, Some(1)), LTX25).unwrap();
        assert_eq!(plan.segment_count, 2);
        assert!(plan.segments.iter().all(|s| s.frame_count == 121));
    }

    #[test]
    fn ltx25_twelve_seconds_is_5_5_2_with_a_short_final_part() {
        let plan = plan_render(&mk_plain(12.0, Some(1)), LTX25).unwrap();
        assert_eq!(plan.segment_count, 3);
        let frames: Vec<u32> = plan.segments.iter().map(|s| s.frame_count).collect();
        assert_eq!(frames, [121, 121, 49]);
        let secs: Vec<f32> = plan.segments.iter().map(|s| s.duration_seconds).collect();
        assert_eq!(secs, [5.0, 5.0, 2.0]);
        assert_eq!(plan.total_frames, Some(288));
    }

    #[test]
    fn ltx25_ten_and_five_seconds_total_frames_are_exact() {
        let ten = plan_render(&mk_plain(10.0, Some(1)), LTX25).unwrap();
        assert_eq!(ten.total_frames, Some(240));
        let five = plan_render(&mk_plain(5.0, Some(1)), LTX25).unwrap();
        assert_eq!((five.segment_count, five.total_frames), (1, Some(120)));
        assert_eq!(five.segments[0].frame_count, 121);
    }

    #[test]
    fn ltx25_under_five_seconds_is_one_short_segment() {
        for (secs, frames, total) in [(1.0, 25, 24), (3.0, 73, 72), (4.0, 97, 96)] {
            let plan = plan_render(&mk_plain(secs, Some(1)), LTX25).unwrap();
            assert_eq!(
                (plan.segment_count, plan.total_frames),
                (1, Some(total)),
                "{secs}s"
            );
            assert_eq!(plan.segments[0].frame_count, frames, "{secs}s");
            assert!(
                (plan.segments[0].duration_seconds - secs).abs() < f32::EPSILON,
                "{secs}s"
            );
        }
    }

    #[test]
    fn ltx25_final_part_frames_are_next_8n_plus_1() {
        for (secs, frames) in [(6.0, 25), (7.0, 49), (8.0, 73), (9.0, 97)] {
            let plan = plan_render(&mk_plain(secs, Some(1)), LTX25).unwrap();
            assert_eq!(plan.segments[1].frame_count, frames, "{secs}s");
        }
    }

    #[test]
    fn non_ltx25_has_no_total_frames_and_keeps_stretched_last_part() {
        let plan = plan_render(&mk_plain(5.0, Some(1)), "rtx50-nvfp4").unwrap();
        assert_eq!(plan.total_frames, None);
        let last = plan.segments.last().unwrap();
        assert!(last.duration_seconds >= 4.0);
    }

    #[test]
    fn ltx25_segment_zero_seed_is_verbatim_and_later_are_mixed() {
        let plan = plan_render(&mk_plain(10.0, Some(0)), LTX25).unwrap();
        assert_eq!(plan.segments[0].seed, 0);
        assert_eq!(plan.segments[1].seed, segment_seed(0, 1));
        let plan = plan_render(&mk_plain(10.0, Some(777)), LTX25).unwrap();
        assert_eq!(plan.segments[0].seed, 777);
    }

    #[test]
    fn ltx25_explicit_values_win() {
        let mut r = mk_plain(10.0, Some(1));
        r.width = Some(1024);
        r.height = Some(576);
        r.base_fps = Some(30);
        r.output_fps = Some(60);
        r.advanced.segment_seconds = Some(4.0);
        r.advanced.overlap_seconds = Some(0.5);
        let plan = plan_render(&r, LTX25).unwrap();
        assert_eq!((plan.width, plan.height), (1024, 576));
        assert_eq!((plan.base_fps, plan.output_fps), (30, 60));
        assert!((plan.segments[0].overlap_seconds - 0.5).abs() < f32::EPSILON);
    }

    #[test]
    fn ltx25_quality_preset_does_not_override_defaults() {
        let mut r = mk_plain(5.0, Some(1));
        r.quality_preset = QualityPreset::Draft;
        let plan = plan_render(&r, LTX25).unwrap();
        assert_eq!((plan.width, plan.height), (1536, 896));
    }

    #[test]
    fn non_ltx25_profile_defaults_unchanged() {
        let plan = plan_render(&mk_plain(10.0, Some(5)), "fake").unwrap();
        assert_eq!((plan.width, plan.height), (960, 544));
        assert_eq!((plan.base_fps, plan.output_fps), (24, 48));
        assert!((plan.segments[0].overlap_seconds - 0.5).abs() < f32::EPSILON);
        assert_eq!(plan.segments[0].seed, segment_seed(5, 0));
        assert_eq!(plan.segments[0].frame_count, ltx_frame_count(4.0, 24));
    }

    const LTX25_FULL_ID: &str = "nexus.video.ltx23.rtx50-ltx25-nvfp4";

    #[test]
    fn ltx25_full_runtime_id_gets_ltx25_defaults() {
        let plan = plan_render(&mk_plain(10.0, Some(1)), LTX25_FULL_ID).unwrap();
        assert_eq!((plan.width, plan.height), (1536, 896));
        assert_eq!(plan.segment_count, 2);
    }

    #[test]
    fn ltx25_scene_seed_override_wins_on_segment_zero() {
        let req = mk_request_with_scenes(
            5.0,
            vec![crate::schemas::SceneSpec {
                prompt: "only".into(),
                duration_seconds: Some(5.0),
                seed: Some(4242),
            }],
        );
        let plan = plan_render(&req, LTX25).unwrap();
        assert_eq!(plan.segments[0].seed, 4242);
    }

    #[test]
    fn ltx25_explicit_high_preset_still_uses_ltx25_dims() {
        let mut r = mk_plain(5.0, Some(1));
        r.quality_preset = QualityPreset::High;
        let plan = plan_render(&r, LTX25).unwrap();
        assert_eq!((plan.width, plan.height), (1536, 896));
    }

    #[test]
    fn ltx25_output_fps_defaults_to_24_independent_of_base_fps() {
        let plan = plan_render(&mk_plain(5.0, Some(1)), LTX25).unwrap();
        assert_eq!(plan.output_fps, 24);
    }

    #[test]
    fn ltx25_interpolation_none_when_output_equals_base_fps() {
        let plan = plan_render(&mk_plain(5.0, Some(1)), LTX25).unwrap();
        assert_eq!(plan.interpolation, InterpolationMethod::None);
        let mut r = mk_plain(5.0, Some(1));
        r.output_fps = Some(48);
        let plan = plan_render(&r, LTX25).unwrap();
        assert_eq!(plan.interpolation, InterpolationMethod::Rife2x);
    }

    #[test]
    fn non_ltx25_interpolation_stays_rife2x() {
        let mut r = mk_plain(5.0, Some(1));
        r.output_fps = Some(24);
        let plan = plan_render(&r, "fake").unwrap();
        assert_eq!(plan.interpolation, InterpolationMethod::Rife2x);
    }

    fn ltx25_sized(width: u32, height: u32) -> Result<RenderPlan> {
        let mut r = mk_plain(5.0, Some(1));
        r.width = Some(width);
        r.height = Some(height);
        plan_render(&r, LTX25)
    }

    #[test]
    fn ltx25_snaps_requested_dims_down_to_64() {
        let plan = ltx25_sized(1100, 700).unwrap();
        assert_eq!((plan.width, plan.height), (1088, 640));
        let plan = ltx25_sized(1216, 512).unwrap();
        assert_eq!((plan.width, plan.height), (1216, 512));
    }

    #[test]
    fn ltx25_accepts_every_studio_preset_verbatim() {
        for (w, h) in [
            (1536, 896),
            (1024, 576),
            (896, 1536),
            (576, 1024),
            (1152, 1152),
            (768, 768),
            (1344, 1024),
            (896, 704),
            (1024, 1344),
            (704, 896),
            (1792, 768),
            (1216, 512),
        ] {
            let plan = ltx25_sized(w, h).unwrap();
            assert_eq!((plan.width, plan.height), (w, h));
        }
    }

    #[test]
    fn ltx25_rejects_area_above_profile_d_budget() {
        let err = ltx25_sized(1600, 896).unwrap_err();
        assert!(matches!(err, ExtensionError::InvalidRequest(_)), "{err:?}");
        assert!(
            ltx25_sized(1600, 870).is_ok(),
            "snapped 1600x832 is 1,331,200 so must pass"
        );
    }

    #[test]
    fn ltx25_rejects_sides_outside_256_to_2048() {
        for (w, h) in [(2112, 512), (1792, 192), (255, 1024), (0, 896)] {
            let err = ltx25_sized(w, h).unwrap_err();
            assert!(
                matches!(err, ExtensionError::InvalidRequest(_)),
                "{w}x{h}: {err:?}"
            );
        }
        assert!(ltx25_sized(2048, 640).is_ok());
        assert!(ltx25_sized(256, 256).is_ok());
    }

    #[test]
    fn non_ltx25_profile_keeps_align_up_32_without_bounds() {
        let mut r = mk_plain(5.0, Some(1));
        r.width = Some(2100);
        r.height = Some(1100);
        let plan = plan_render(&r, "fake").unwrap();
        assert_eq!((plan.width, plan.height), (2112, 1120));
    }
}
