use super::{Error, Result};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashSet};

pub(crate) const MAX_TIMELINE_SECONDS: i128 = 3600;
const MAX_CUE_TEXT_BYTES: usize = 8192;

#[derive(Clone, Debug, Deserialize, Serialize, PartialEq, Eq)]
#[serde(deny_unknown_fields)]
pub struct Rational {
    pub n: String,
    pub d: String,
}
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub struct Rat {
    pub n: i128,
    pub d: i128,
}
fn gcd(mut a: i128, mut b: i128) -> i128 {
    while b != 0 {
        let r = a % b;
        a = b;
        b = r;
    }
    a.abs()
}
impl Rat {
    pub fn new(n: i128, d: i128) -> Result<Self> {
        if d <= 0 || n == i128::MIN {
            return Err(Error::invalid("invalid rational"));
        }
        let g = gcd(n, d);
        Ok(Self { n: n / g, d: d / g })
    }
    pub fn add(self, b: Self) -> Result<Self> {
        let g = gcd(self.d, b.d);
        Self::new(
            self.n
                .checked_mul(b.d / g)
                .and_then(|x| b.n.checked_mul(self.d / g).and_then(|y| x.checked_add(y)))
                .ok_or_else(|| Error::invalid("time overflow"))?,
            self.d
                .checked_mul(b.d / g)
                .ok_or_else(|| Error::invalid("time overflow"))?,
        )
    }
    pub fn sub(self, b: Self) -> Result<Self> {
        self.add(Self { n: -b.n, d: b.d })
    }
    pub fn mul(self, b: Self) -> Result<Self> {
        let g = gcd(self.n, b.d);
        let h = gcd(b.n, self.d);
        Self::new(
            (self.n / g)
                .checked_mul(b.n / h)
                .ok_or_else(|| Error::invalid("time overflow"))?,
            (self.d / h)
                .checked_mul(b.d / g)
                .ok_or_else(|| Error::invalid("time overflow"))?,
        )
    }
    pub fn div(self, b: Self) -> Result<Self> {
        if b.n <= 0 {
            return Err(Error::invalid("time divisor must be positive"));
        }
        self.mul(Self { n: b.d, d: b.n })
    }
    pub fn cmp(self, b: Self) -> Result<std::cmp::Ordering> {
        Ok(self.sub(b)?.n.cmp(&0))
    }
    pub fn f(self) -> f64 {
        self.n as f64 / self.d as f64
    }
    pub fn wire(self) -> Rational {
        Rational {
            n: self.n.to_string(),
            d: self.d.to_string(),
        }
    }
    pub fn seconds(value: f64) -> Result<Self> {
        if !value.is_finite() || value.abs() > 86400.0 {
            return Err(Error::invalid("invalid media timestamp"));
        }
        Self::new((value * 1_000_000.0).round() as i128, 1_000_000)
    }
}
impl Rational {
    pub fn rat(&self) -> Result<Rat> {
        if self.n.len() > 20 || self.d.len() > 20 {
            return Err(Error::invalid("rational exceeds supported precision"));
        }
        let n = self
            .n
            .parse::<i128>()
            .map_err(|_| Error::invalid("invalid numerator"))?;
        let d = self
            .d
            .parse::<i128>()
            .map_err(|_| Error::invalid("invalid denominator"))?;
        let r = Rat::new(n, d)?;
        if r.n.to_string() != self.n || r.d.to_string() != self.d {
            return Err(Error::invalid("rational must use reduced decimal integers"));
        }
        Ok(r)
    }
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct Canvas {
    pub width: u32,
    pub height: u32,
    pub fps: Rational,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct Key {
    pub id: String,
    pub time: Rational,
    pub value: f64,
    pub interpolation: Interpolation,
}
#[derive(Clone, Copy, Debug, Deserialize, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Interpolation {
    Hold,
    Linear,
    Ease,
}
#[derive(Clone, Copy, Debug, Deserialize, Serialize, PartialEq, Eq, PartialOrd, Ord)]
#[serde(rename_all = "snake_case")]
pub enum Property {
    X,
    Y,
    Zoom,
    Exposure,
    Contrast,
    Saturation,
    Opacity,
}
impl Property {
    pub fn default_value(self) -> f64 {
        match self {
            Self::X | Self::Y => 0.5,
            Self::Exposure => 0.0,
            _ => 1.0,
        }
    }
    pub fn bounds(self) -> (f64, f64) {
        match self {
            Self::X | Self::Y | Self::Opacity => (0.0, 1.0),
            Self::Zoom => (1.0, 4.0),
            Self::Exposure => (-2.0, 2.0),
            _ => (0.0, 2.0),
        }
    }
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct Cue {
    pub id: String,
    pub start: Rational,
    pub end: Rational,
    pub text: String,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Fit {
    Fit,
    Fill,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct Clip {
    pub id: String,
    pub asset_id: String,
    pub source_start: Rational,
    pub frame_count: u64,
    pub speed: Rational,
    pub fit: Fit,
    #[serde(default)]
    pub muted: bool,
    #[serde(default)]
    pub curves: BTreeMap<Property, Vec<Key>>,
    #[serde(default)]
    pub captions: Vec<Cue>,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct AudioClip {
    pub id: String,
    pub asset_id: String,
    pub start_frame: u64,
    pub source_start: Rational,
    pub frame_count: u64,
    #[serde(default)]
    pub muted: bool,
}
impl AudioClip {
    pub fn source_end(&self, fps: Rat) -> Result<Rat> {
        self.source_start
            .rat()?
            .add(Rat::new(self.frame_count as i128, 1)?.div(fps)?)
    }
}
impl Clip {
    pub fn source_end(&self, fps: Rat) -> Result<Rat> {
        self.source_start.rat()?.add(
            Rat::new(self.frame_count as i128, 1)?
                .div(fps)?
                .mul(self.speed.rat()?)?,
        )
    }
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum Position {
    Bottom,
    Center,
    Top,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct CaptionStyle {
    pub size: u32,
    pub color: String,
    pub outline: bool,
    pub background: bool,
    pub position: Position,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct Document {
    pub schema_version: u32,
    pub canvas: Canvas,
    pub clips: Vec<Clip>,
    #[serde(default)]
    pub audio_clips: Vec<AudioClip>,
    /// Captions in timeline time; they stay fixed when clips move.
    #[serde(default)]
    pub captions: Vec<Cue>,
    #[serde(default)]
    pub captions_hidden: bool,
    pub caption_style: CaptionStyle,
}
impl Document {
    pub fn validate(&self) -> Result<()> {
        if self.schema_version != 1 {
            return Err(Error::invalid("unsupported document version"));
        }
        let c = &self.canvas;
        let fps = c.fps.rat()?;
        if c.width < 2
            || c.height < 2
            || c.width % 2 != 0
            || c.height % 2 != 0
            || u64::from(c.width) * u64::from(c.height) > 8_294_400
            || fps.n <= 0
            || fps.f() > 60.0
        {
            return Err(Error::invalid("invalid canvas geometry or fps"));
        }
        let s = &self.caption_style;
        if !(8..=160).contains(&s.size)
            || s.color.len() != 7
            || !s.color.starts_with('#')
            || !s.color[1..].bytes().all(|x| x.is_ascii_hexdigit())
        {
            return Err(Error::invalid("invalid caption style"));
        }
        if self.clips.len() > 1000 {
            return Err(Error::invalid("maximum 1000 clips"));
        }
        let mut ids = HashSet::new();
        let mut frames = 0_u64;
        let mut key_count = 0;
        let mut cue_count = 0;
        for clip in &self.clips {
            check_id(&clip.id)?;
            check_id(&clip.asset_id)?;
            if !ids.insert(&clip.id) || clip.frame_count == 0 {
                return Err(Error::invalid(
                    "clips require unique IDs and positive frame counts",
                ));
            }
            let speed = clip.speed.rat()?;
            let start = clip.source_start.rat()?;
            if start.n < 0 || !(0.25..=4.0).contains(&speed.f()) {
                return Err(Error::invalid("invalid clip start or speed"));
            }
            let _ = clip.source_end(fps)?;
            frames = frames
                .checked_add(clip.frame_count)
                .ok_or_else(|| Error::invalid("frame overflow"))?;
            for (property, keys) in &clip.curves {
                let (lo, hi) = property.bounds();
                let mut prior = None;
                let mut key_ids = HashSet::new();
                for key in keys {
                    check_id(&key.id)?;
                    let time = key.time.rat()?;
                    if time.n < 0
                        || !key.value.is_finite()
                        || key.value < lo
                        || key.value > hi
                        || !key_ids.insert(&key.id)
                    {
                        return Err(Error::invalid("invalid finishing key"));
                    }
                    if let Some(p) = prior {
                        if time.cmp(p)? != std::cmp::Ordering::Greater {
                            return Err(Error::invalid("keys must be strictly ordered"));
                        }
                    }
                    prior = Some(time);
                }
                key_count += keys.len();
            }
            check_cues(&clip.captions)?;
            cue_count += clip.captions.len();
        }
        if self.audio_clips.len() > 32 {
            return Err(Error::invalid("Maximum 32 sound clips"));
        }
        for clip in &self.audio_clips {
            check_id(&clip.id)?;
            check_id(&clip.asset_id)?;
            if !ids.insert(&clip.id) || clip.frame_count == 0 || clip.source_start.rat()?.n < 0 {
                return Err(Error::invalid(
                    "Invalid sound ID, source start, or frame count",
                ));
            }
            let end = clip
                .start_frame
                .checked_add(clip.frame_count)
                .ok_or_else(|| Error::invalid("Sound frame overflow"))?;
            if Rat::new(end as i128, 1)?
                .div(fps)?
                .cmp(Rat::new(3600, 1)?)?
                == std::cmp::Ordering::Greater
            {
                return Err(Error::invalid("Sound exceeds timeline limits"));
            }
            let _ = clip.source_end(fps)?;
        }
        check_cues(&self.captions)?;
        cue_count += self.captions.len();
        if let Some(last) = self.captions.last() {
            let limit = Rat::new(MAX_TIMELINE_SECONDS, 1)?;
            if last.end.rat()?.cmp(limit)? == std::cmp::Ordering::Greater {
                return Err(Error::invalid("Caption exceeds timeline limits"));
            }
        }
        if key_count > 10000
            || cue_count > 10000
            || Rat::new(frames as i128, 1)?.div(fps)?.f() > 3600.0
        {
            return Err(Error::invalid("project exceeds timeline limits"));
        }
        Ok(())
    }
    pub fn frames(&self) -> u64 {
        self.clips.iter().map(|c| c.frame_count).sum()
    }
}
fn check_cues(cues: &[Cue]) -> Result<()> {
    let mut prior_end = None;
    let mut ids = HashSet::new();
    for cue in cues {
        check_id(&cue.id)?;
        let start = cue.start.rat()?;
        let end = cue.end.rat()?;
        let has_forbidden_control = cue
            .text
            .chars()
            .any(|c| c.is_control() && c != '\n' && c != '\t');
        if start.n < 0
            || end.cmp(start)? != std::cmp::Ordering::Greater
            || cue.text.trim().is_empty()
            || cue.text.len() > MAX_CUE_TEXT_BYTES
            || has_forbidden_control
            || !ids.insert(&cue.id)
        {
            return Err(Error::invalid("invalid caption cue"));
        }
        if let Some(prior) = prior_end {
            if start.cmp(prior)? == std::cmp::Ordering::Less {
                return Err(Error::invalid("caption cues overlap or are unordered"));
            }
        }
        prior_end = Some(end);
    }
    Ok(())
}
pub fn check_id(id: &str) -> Result<()> {
    if id.is_empty()
        || id.len() > 128
        || !id
            .bytes()
            .all(|x| x.is_ascii_alphanumeric() || x == b'_' || x == b'-')
    {
        return Err(Error::invalid("invalid resource ID"));
    }
    Ok(())
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct Project {
    pub id: String,
    pub title: String,
    pub deployment_id: Option<String>,
    pub revision: i64,
    pub document: Document,
    pub created_at: String,
    pub updated_at: String,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(rename_all = "snake_case")]
pub enum AssetKind {
    Video,
    Audio,
}
impl Default for AssetKind {
    fn default() -> Self {
        Self::Video
    }
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct Asset {
    pub id: String,
    pub name: String,
    #[serde(default)]
    pub kind: AssetKind,
    pub deployment_id: Option<String>,
    pub sha256: String,
    pub status: String,
    pub duration: Rational,
    pub width: u32,
    pub height: u32,
    pub fps: Rational,
    pub has_audio: bool,
    pub audio_stream_index: Option<u32>,
    pub origin_run_id: Option<String>,
    pub error: Option<String>,
    pub media_url: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub narration: Option<Narration>,
}
/// Passage timing of an audio asset built from a narration bundle.
#[derive(Clone, Debug, Default, Deserialize, Serialize)]
pub struct Narration {
    pub cues: Vec<NarrationCue>,
    pub passage_count: usize,
    pub skipped_count: usize,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct NarrationCue {
    pub start: Rational,
    pub end: Rational,
    pub text: String,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct JobOutput {
    pub id: String,
    pub name: String,
    pub mime: String,
    pub url: String,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct TranscriptWord {
    pub start: Rational,
    pub end: Rational,
    pub text: String,
    pub probability: f64,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct TranscriptSegment {
    pub start: Rational,
    pub end: Rational,
    pub text: String,
    pub words: Vec<TranscriptWord>,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct TranscriptTarget {
    pub asset_id: String,
    pub asset_sha256: String,
    pub clip_id: String,
    pub project_revision: i64,
    pub source_start: Rational,
    pub source_end: Rational,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct Transcript {
    pub target: TranscriptTarget,
    pub language: String,
    pub model: String,
    pub segments: Vec<TranscriptSegment>,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct Job {
    pub id: String,
    pub project_id: Option<String>,
    pub revision: Option<i64>,
    pub kind: String,
    pub status: String,
    pub phase: String,
    pub progress: f64,
    pub error: Option<String>,
    pub outputs: Vec<JobOutput>,
    pub transcript: Option<Transcript>,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
#[serde(deny_unknown_fields)]
pub struct JobRequest {
    pub revision: i64,
    pub kind: String,
    pub idempotency_key: String,
    pub clip_id: Option<String>,
    pub language: Option<String>,
    pub burn_captions: Option<bool>,
    pub preview_start_frame: Option<u64>,
    pub preview_frame_count: Option<u64>,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct Upload {
    pub id: String,
    pub chunk_bytes: u64,
    pub byte_length: u64,
    pub status: String,
    pub received: Vec<u32>,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct UploadComplete {
    pub id: String,
    pub job_id: String,
    pub asset_id: Option<String>,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct StoredAsset {
    pub asset: Asset,
    pub source: String,
    pub proxy: Option<String>,
    pub video_stream_index: u32,
    pub start_offset: Rational,
    pub audio_start_offset: Rational,
    pub color_transfer: String,
    pub rotation: i32,
}
#[derive(Clone, Debug, Deserialize, Serialize)]
pub struct Snapshot {
    pub project: Project,
    pub assets: BTreeMap<String, StoredAsset>,
    pub request: JobRequest,
}

#[cfg(test)]
mod tests {
    use super::*;
    fn document() -> Document {
        serde_json::from_value(serde_json::json!({
            "schema_version":1,"canvas":{"width":160,"height":90,"fps":{"n":"24000","d":"1001"}},
            "clips":[{"id":"video","asset_id":"video-asset","source_start":{"n":"0","d":"1"},"frame_count":24,"speed":{"n":"1","d":"1"},"fit":"fit"}],
            "caption_style":{"size":12,"color":"#ffffff","outline":true,"background":false,"position":"bottom"}
        })).unwrap()
    }
    #[test]
    fn old_documents_default_audio_fields_and_sound_limits_are_exact() {
        let mut doc = document();
        assert!(doc.audio_clips.is_empty());
        assert!(!doc.clips[0].muted);
        doc.validate().unwrap();
        let sound = AudioClip {
            id: "sound".into(),
            asset_id: "sound-asset".into(),
            start_frame: 10,
            source_start: Rat::new(7, 11).unwrap().wire(),
            frame_count: 13,
            muted: false,
        };
        doc.audio_clips.push(sound.clone());
        doc.validate().unwrap();
        assert_eq!(
            sound.source_end(doc.canvas.fps.rat().unwrap()).unwrap(),
            Rat::new(7, 11)
                .unwrap()
                .add(Rat::new(13013, 24000).unwrap())
                .unwrap()
        );
        doc.audio_clips[0].id = "video".into();
        assert!(doc.validate().is_err());
        doc.audio_clips[0] = sound.clone();
        doc.audio_clips[0].frame_count = 0;
        assert!(doc.validate().is_err());
        doc.audio_clips[0] = sound.clone();
        doc.audio_clips[0].start_frame = u64::MAX;
        assert!(doc.validate().is_err());
        doc.audio_clips[0] = sound.clone();
        doc.audio_clips[0].start_frame = 86_300;
        doc.validate().unwrap();
        doc.audio_clips[0].start_frame += 1;
        assert!(doc.validate().is_err());
        doc.audio_clips = (0..33)
            .map(|i| AudioClip {
                id: format!("sound-{i}"),
                ..sound.clone()
            })
            .collect();
        assert!(doc.validate().is_err());
        doc.audio_clips.truncate(32);
        doc.validate().unwrap();
        doc.clips.clear();
        doc.validate().unwrap();
    }
    fn caption(id: &str, start: i128, end: i128) -> Cue {
        Cue {
            id: id.into(),
            start: Rat::new(start, 1).unwrap().wire(),
            end: Rat::new(end, 1).unwrap().wire(),
            text: id.into(),
        }
    }
    #[test]
    fn document_captions_default_empty_and_are_bounded_ordered_and_counted() {
        let mut doc = document();
        assert!(doc.captions.is_empty());
        assert!(!doc.captions_hidden);
        doc.captions = vec![caption("a", 0, 2), caption("b", 2, 3600)];
        doc.validate().unwrap();
        for invalid in [
            vec![caption("a", 0, 3601)],
            vec![caption("a", -1, 1)],
            vec![caption("a", 2, 2)],
            vec![caption("a", 0, 2), caption("b", 1, 3)],
            vec![caption("a", 2, 3), caption("b", 0, 1)],
            vec![caption("a", 0, 1), caption("a", 1, 2)],
        ] {
            doc.captions = invalid;
            assert!(doc.validate().is_err(), "{:?}", doc.captions);
        }
        let many = |count: i128| -> Vec<Cue> {
            (0..count)
                .map(|index| Cue {
                    start: Rat::new(index, 10).unwrap().wire(),
                    end: Rat::new(index + 1, 10).unwrap().wire(),
                    ..caption(&format!("cue-{index}"), 0, 1)
                })
                .collect()
        };
        doc.captions = many(10_000);
        doc.validate().unwrap();
        doc.captions = many(10_001);
        assert!(doc.validate().is_err());
    }
    #[test]
    fn exact_split_mapping_conserves_source_clock() {
        let fps = Rat::new(24000, 1001).unwrap();
        let speed = Rat::new(3, 2).unwrap();
        let start = Rat::new(7, 11).unwrap();
        for n in [1, 3, 100, 10001] {
            for k in [0, n / 2, n] {
                let a = Rat::new(k, 1)
                    .unwrap()
                    .div(fps)
                    .unwrap()
                    .mul(speed)
                    .unwrap();
                let b = Rat::new(n - k, 1)
                    .unwrap()
                    .div(fps)
                    .unwrap()
                    .mul(speed)
                    .unwrap();
                assert_eq!(
                    start.add(a).unwrap().add(b).unwrap(),
                    start
                        .add(
                            Rat::new(n, 1)
                                .unwrap()
                                .div(fps)
                                .unwrap()
                                .mul(speed)
                                .unwrap()
                        )
                        .unwrap()
                );
            }
        }
    }
    #[test]
    fn rejects_noncanonical_and_overflowing_rationals() {
        assert!(Rational {
            n: "48".into(),
            d: "2".into()
        }
        .rat()
        .is_err());
        assert!(Rational {
            n: "0".into(),
            d: "0".into()
        }
        .rat()
        .is_err());
        assert!(Rat::new(i128::MAX, 1)
            .unwrap()
            .add(Rat::new(1, 1).unwrap())
            .is_err());
    }
}
