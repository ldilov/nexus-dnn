//! Turns a narration bundle (ZIP) into one audio source with passage timing.
//! The bundle format is described in `contracts/narration-bundle-v1.md`.
use super::{
    media::{command, ffargs},
    types::*,
    EditorService, Error, Result,
};
use serde::Deserialize;
use std::{
    collections::HashSet,
    fs::File,
    io::{Read, Seek, SeekFrom, Write},
    path::{Path, PathBuf},
    time::Duration,
};
use tokio::io::AsyncWriteExt;
use tokio_util::sync::CancellationToken;
use zip::ZipArchive;

const MANIFEST_NAME: &str = "manifest.json";
const COMPLETED_STATUS: &str = "completed";
const MAX_ENTRIES: usize = 5000;
const MAX_MANIFEST_BYTES: u64 = 8 * 1024 * 1024;
const MAX_TEXT_BYTES: usize = 1024 * 1024;
const MAX_PASSAGE_BYTES: u64 = 512 * 1024 * 1024;
const MAX_TOTAL_BYTES: u64 = 2 * 1024 * 1024 * 1024;
const MAX_COMPRESSION_RATIO: u64 = 200;
const RATIO_CHECK_MIN_BYTES: u64 = 1024 * 1024;
const COPY_BUFFER_BYTES: usize = 128 * 1024;
const SAMPLE_RATE: u64 = 48_000;
const BYTES_PER_SAMPLE: u64 = 2;
const GAP_SAMPLES: u64 = SAMPLE_RATE / 4;
const MAX_SAMPLES: u64 = MAX_TIMELINE_SECONDS as u64 * SAMPLE_RATE;
const FFMPEG_TIMEOUT: Duration = Duration::from_secs(1800);
const END_RECORD_BYTES: u64 = 22;
const MAX_ZIP_COMMENT_BYTES: u64 = 65_535;
const ZIP64_LOCATOR_BYTES: usize = 20;
const END_RECORD_MARK: &[u8] = b"PK\x05\x06";
const ZIP64_LOCATOR_MARK: &[u8] = b"PK\x06\x07";

#[derive(Deserialize)]
struct Manifest {
    entries: Vec<ManifestEntry>,
}
#[derive(Deserialize)]
struct ManifestEntry {
    global_index: i64,
    status: String,
    #[serde(default)]
    text: Option<String>,
    #[serde(default)]
    filename: Option<String>,
}
#[derive(Clone, Debug)]
struct Passage {
    number: i64,
    entry_name: String,
    text: String,
}
struct Plan {
    passages: Vec<Passage>,
    skipped: usize,
    audio_bytes: u64,
}
struct Bundle {
    archive: ZipArchive<File>,
    plan: Plan,
}

pub(crate) fn is_bundle(name: &str) -> bool {
    name.to_ascii_lowercase().ends_with(".zip")
}
pub(crate) fn asset_name(upload_name: &str) -> String {
    let stem = &upload_name[..upload_name.len().saturating_sub(".zip".len())];
    if stem.trim().is_empty() {
        return "Narration".into();
    }
    stem.into()
}
fn unreadable(_: impl std::fmt::Display) -> Error {
    Error::invalid("The narration bundle is not a readable ZIP file")
}
fn cancelled() -> Error {
    Error::conflict("Job cancelled")
}

/// Rejects oversized directories before the ZIP reader allocates for them.
fn check_entry_count(file: &mut File) -> Result<()> {
    let length = file.metadata()?.len();
    let tail_length = length.min(END_RECORD_BYTES + MAX_ZIP_COMMENT_BYTES);
    file.seek(SeekFrom::Start(length - tail_length))?;
    let mut tail = vec![];
    file.read_to_end(&mut tail)?;
    file.rewind()?;
    for position in 0..tail.len() {
        if !tail[position..].starts_with(END_RECORD_MARK) {
            continue;
        }
        let Some(count) = tail.get(position + 10..position + 12) else {
            continue;
        };
        let count = usize::from(u16::from_le_bytes([count[0], count[1]]));
        let has_zip64_locator = position
            .checked_sub(ZIP64_LOCATOR_BYTES)
            .is_some_and(|start| tail[start..].starts_with(ZIP64_LOCATOR_MARK));
        if count > MAX_ENTRIES || has_zip64_locator {
            return Err(Error::limit(format!(
                "The narration bundle holds more than {MAX_ENTRIES} files"
            )));
        }
    }
    Ok(())
}
fn check_entry_size(size: u64, compressed: u64, limit: u64) -> Result<()> {
    if size > limit {
        return Err(Error::limit("The narration bundle holds an oversized file"));
    }
    let ratio = size / compressed.max(1);
    if size > RATIO_CHECK_MIN_BYTES && ratio > MAX_COMPRESSION_RATIO {
        return Err(Error::limit(
            "The narration bundle is compressed beyond the safe limit",
        ));
    }
    Ok(())
}
fn read_manifest(archive: &mut ZipArchive<File>) -> Result<Manifest> {
    let entry = match archive.by_name(MANIFEST_NAME) {
        Ok(entry) => entry,
        Err(zip::result::ZipError::FileNotFound) => {
            return Err(Error::invalid(
                "The narration bundle has no manifest.json at its top level",
            ));
        }
        Err(error) => return Err(unreadable(error)),
    };
    check_entry_size(entry.size(), entry.compressed_size(), MAX_MANIFEST_BYTES)?;
    let mut json = vec![];
    entry
        .take(MAX_MANIFEST_BYTES + 1)
        .read_to_end(&mut json)
        .map_err(unreadable)?;
    if json.len() as u64 > MAX_MANIFEST_BYTES {
        return Err(Error::limit("The narration manifest is too large"));
    }
    serde_json::from_slice(&json)
        .map_err(|_| Error::invalid("The narration manifest.json is not valid"))
}
fn is_plain_filename(name: &str) -> bool {
    let has_path_syntax = name
        .chars()
        .any(|c| c.is_control() || matches!(c, '/' | '\\' | ':'));
    !name.is_empty() && name != "." && name != ".." && !has_path_syntax
}
fn clean_text(text: &str) -> String {
    let printable = text
        .chars()
        .map(|c| match c {
            '\n' => '\n',
            other if other.is_control() => ' ',
            other => other,
        })
        .collect::<String>();
    printable.trim().to_owned()
}
fn plan_passages(archive: &mut ZipArchive<File>, manifest: Manifest) -> Result<Plan> {
    if manifest.entries.len() > MAX_ENTRIES {
        return Err(Error::limit(format!(
            "The narration manifest lists more than {MAX_ENTRIES} passages"
        )));
    }
    let available = archive
        .file_names()
        .map(str::to_owned)
        .collect::<HashSet<_>>();
    let mut entries = manifest.entries;
    entries.sort_by_key(|entry| entry.global_index);
    let mut plan = Plan {
        passages: vec![],
        skipped: 0,
        audio_bytes: 0,
    };
    let mut text_bytes = 0;
    for entry in entries {
        let filename = entry.filename.unwrap_or_default();
        if entry.status != COMPLETED_STATUS || filename.is_empty() {
            plan.skipped += 1;
            continue;
        }
        if !is_plain_filename(&filename) {
            return Err(Error::invalid(
                "The narration manifest lists an unsafe file name",
            ));
        }
        let entry_name = format!("audio/{filename}");
        if !available.contains(&entry_name) {
            plan.skipped += 1;
            continue;
        }
        let file = archive.by_name(&entry_name).map_err(unreadable)?;
        check_entry_size(file.size(), file.compressed_size(), MAX_PASSAGE_BYTES)?;
        plan.audio_bytes = plan.audio_bytes.saturating_add(file.size());
        let text = clean_text(&entry.text.unwrap_or_default());
        text_bytes += text.len();
        plan.passages.push(Passage {
            number: entry.global_index,
            entry_name,
            text,
        });
    }
    if plan.audio_bytes > MAX_TOTAL_BYTES || text_bytes > MAX_TEXT_BYTES {
        return Err(Error::limit("The narration bundle is too large to import"));
    }
    if plan.passages.is_empty() {
        return Err(Error::invalid(
            "The narration bundle has no completed passages to import",
        ));
    }
    Ok(plan)
}
fn open_bundle(path: &Path) -> Result<Bundle> {
    let mut file = File::open(path)?;
    check_entry_count(&mut file)?;
    let mut archive = ZipArchive::new(file).map_err(unreadable)?;
    if archive.len() > MAX_ENTRIES {
        return Err(Error::limit("The narration bundle holds too many files"));
    }
    let manifest = read_manifest(&mut archive)?;
    let plan = plan_passages(&mut archive, manifest)?;
    Ok(Bundle { archive, plan })
}
fn extract_entry(
    archive: &mut ZipArchive<File>,
    entry_name: &str,
    destination: &Path,
    cancel: &CancellationToken,
) -> Result<()> {
    let entry = archive.by_name(entry_name).map_err(unreadable)?;
    let declared = entry.size();
    let mut reader = entry.take(declared + 1);
    let mut output = File::create(destination)?;
    let mut buffer = vec![0; COPY_BUFFER_BYTES];
    let mut written = 0_u64;
    loop {
        if cancel.is_cancelled() {
            return Err(cancelled());
        }
        let count = reader.read(&mut buffer).map_err(unreadable)?;
        if count == 0 {
            return Ok(());
        }
        written += count as u64;
        if written > declared {
            return Err(Error::limit("The narration bundle misstates a file size"));
        }
        output.write_all(&buffer[..count])?;
    }
}
async fn blocking<T: Send + 'static>(
    task: impl FnOnce() -> Result<T> + Send + 'static,
) -> Result<T> {
    tokio::task::spawn_blocking(task)
        .await
        .map_err(|_| Error::internal("Narration bundle task failed"))?
}
fn text_args(values: &[&str]) -> Vec<String> {
    values.iter().map(|value| (*value).to_owned()).collect()
}
async fn decode_passage(
    source: &Path,
    output: &Path,
    number: i64,
    cancel: &CancellationToken,
) -> Result<u64> {
    let mut args = ffargs();
    args.extend(text_args(&[
        "-protocol_whitelist",
        "file,pipe",
        "-format_whitelist",
        "mov,matroska,webm,mp3,wav,flac,ogg",
        "-i",
    ]));
    args.push(source.to_string_lossy().into_owned());
    args.extend(text_args(&["-map", "0:a:0", "-vn", "-t"]));
    args.push((MAX_TIMELINE_SECONDS + 1).to_string());
    args.extend(text_args(&["-ac", "1", "-ar"]));
    args.push(SAMPLE_RATE.to_string());
    args.extend(text_args(&["-c:a", "pcm_s16le", "-f", "s16le"]));
    args.push(output.to_string_lossy().into_owned());
    let decoded = command("ffmpeg", &args, None, cancel, FFMPEG_TIMEOUT).await;
    if let Err(error) = decoded {
        if error.status == axum::http::StatusCode::UNPROCESSABLE_ENTITY {
            return Err(Error::invalid(format!(
                "Narration passage {number} could not be decoded"
            )));
        }
        return Err(error);
    }
    Ok(tokio::fs::metadata(output).await?.len() / BYTES_PER_SAMPLE)
}
async fn encode_track(track: &Path, output: &Path, cancel: &CancellationToken) -> Result<()> {
    let mut args = ffargs();
    args.extend(text_args(&["-f", "s16le", "-ac", "1", "-ar"]));
    args.push(SAMPLE_RATE.to_string());
    args.push("-i".into());
    args.push(track.to_string_lossy().into_owned());
    args.extend(text_args(&["-c:a", "flac", "-f", "flac"]));
    args.push(output.to_string_lossy().into_owned());
    command("ffmpeg", &args, None, cancel, FFMPEG_TIMEOUT).await?;
    Ok(())
}
struct Track {
    file: tokio::fs::File,
    samples: u64,
    cues: Vec<NarrationCue>,
    passages: usize,
}
impl Track {
    async fn create(path: &Path) -> Result<Self> {
        Ok(Self {
            file: tokio::fs::File::create(path).await?,
            samples: 0,
            cues: vec![],
            passages: 0,
        })
    }
    async fn append(&mut self, pcm: &Path, samples: u64, text: String) -> Result<()> {
        if self.passages > 0 {
            let silence = vec![0; (GAP_SAMPLES * BYTES_PER_SAMPLE) as usize];
            self.file.write_all(&silence).await?;
            self.samples += GAP_SAMPLES;
        }
        let start = self.samples;
        let end = start + samples;
        if end > MAX_SAMPLES {
            return Err(Error::limit("The narration is longer than 60 minutes"));
        }
        let mut input = tokio::fs::File::open(pcm).await?;
        tokio::io::copy(&mut input, &mut self.file).await?;
        self.samples = end;
        self.passages += 1;
        if !text.is_empty() {
            self.cues.push(NarrationCue {
                start: sample_time(start)?,
                end: sample_time(end)?,
                text,
            });
        }
        Ok(())
    }
}
fn sample_time(samples: u64) -> Result<Rational> {
    Ok(Rat::new(i128::from(samples), i128::from(SAMPLE_RATE))?.wire())
}
impl EditorService {
    /// Writes one gap-separated track to `output` and returns its cues.
    pub(crate) async fn build_narration(
        &self,
        bundle_path: &Path,
        output: &Path,
        cancel: &CancellationToken,
    ) -> Result<Narration> {
        let path = bundle_path.to_owned();
        let bundle = blocking(move || open_bundle(&path)).await?;
        self.reserve_space(bundle.plan.audio_bytes.saturating_mul(3))?;
        let scratch = bundle_path.with_extension("scratch");
        tokio::fs::create_dir_all(&scratch).await?;
        let track_path = scratch.join("track.pcm");
        let narration = assemble_track(bundle, &scratch, &track_path, cancel).await?;
        encode_track(&track_path, output, cancel).await?;
        tokio::fs::remove_dir_all(&scratch).await?;
        tokio::fs::remove_file(bundle_path).await?;
        Ok(narration)
    }
}
async fn assemble_track(
    bundle: Bundle,
    scratch: &Path,
    track_path: &Path,
    cancel: &CancellationToken,
) -> Result<Narration> {
    let Bundle { mut archive, plan } = bundle;
    let mut skipped = plan.skipped;
    let mut track = Track::create(track_path).await?;
    let audio: PathBuf = scratch.join("passage.audio");
    let pcm = scratch.join("passage.pcm");
    for passage in plan.passages {
        let destination = audio.clone();
        let token = cancel.clone();
        let entry_name = passage.entry_name.clone();
        archive = blocking(move || {
            extract_entry(&mut archive, &entry_name, &destination, &token)?;
            Ok(archive)
        })
        .await?;
        let samples = decode_passage(&audio, &pcm, passage.number, cancel).await?;
        if samples == 0 {
            skipped += 1;
            continue;
        }
        track.append(&pcm, samples, passage.text).await?;
    }
    track.file.sync_all().await?;
    if track.passages == 0 {
        return Err(Error::invalid(
            "The narration bundle has no audible passages to import",
        ));
    }
    Ok(Narration {
        cues: track.cues,
        passage_count: track.passages,
        skipped_count: skipped,
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use zip::{write::SimpleFileOptions, CompressionMethod, ZipWriter};

    fn bundle(entries: &[(&str, Vec<u8>)]) -> (tempfile::TempDir, PathBuf) {
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("bundle.zip");
        let mut writer = ZipWriter::new(File::create(&path).unwrap());
        let options = SimpleFileOptions::default().compression_method(CompressionMethod::Deflated);
        for (name, bytes) in entries {
            writer.start_file(*name, options).unwrap();
            writer.write_all(bytes).unwrap();
        }
        writer.finish().unwrap();
        (directory, path)
    }
    fn manifest(entries: serde_json::Value) -> Vec<u8> {
        serde_json::to_vec(&serde_json::json!({"run_id":"ignored","entries":entries})).unwrap()
    }
    fn passage(index: i64, status: &str, filename: &str) -> serde_json::Value {
        serde_json::json!({"global_index":index,"status":status,"filename":filename,
            "text":format!("passage {index}"),"character_display":"Bob","duration_ms":1})
    }
    fn failure(entries: &[(&str, Vec<u8>)]) -> Error {
        let (_directory, path) = bundle(entries);
        match open_bundle(&path) {
            Ok(_) => panic!("bundle was accepted"),
            Err(error) => error,
        }
    }
    #[test]
    fn completed_passages_are_ordered_and_the_rest_are_counted_as_skipped() {
        let json = manifest(serde_json::json!([
            passage(3, "completed", "c.wav"),
            passage(1, "completed", "a.wav"),
            passage(2, "failed", "b.wav"),
            passage(4, "completed", "missing.wav"),
            {"global_index":5,"status":"cancelled"},
        ]));
        let (_directory, path) = bundle(&[
            ("audio/c.wav", b"c".to_vec()),
            ("audio/a.wav", b"a".to_vec()),
            ("audio/b.wav", b"b".to_vec()),
            ("../unlisted.txt", b"ignored".to_vec()),
            ("manifest.json", json),
        ]);
        let plan = open_bundle(&path).unwrap().plan;
        let numbers = plan.passages.iter().map(|p| p.number).collect::<Vec<_>>();
        assert_eq!(numbers, [1, 3]);
        assert_eq!(plan.skipped, 3);
        assert_eq!(plan.audio_bytes, 2);
    }
    #[test]
    fn manifest_file_names_with_path_syntax_are_rejected() {
        for name in ["../evil.wav", "..\\evil.wav", "C:evil.wav", "a/b.wav", ".."] {
            let json = manifest(serde_json::json!([passage(1, "completed", name)]));
            let entry_name = format!("audio/{name}");
            let error = failure(&[(&entry_name, b"x".to_vec()), ("manifest.json", json)]);
            assert!(
                error.message.contains("unsafe file name"),
                "{name}: {error}"
            );
        }
    }
    #[test]
    fn compression_bombs_are_rejected_before_extraction() {
        let json = manifest(serde_json::json!([passage(1, "completed", "a.wav")]));
        let zeros = vec![0; 8 * 1024 * 1024];
        let error = failure(&[("audio/a.wav", zeros), ("manifest.json", json)]);
        assert!(error.message.contains("safe limit"), "{error}");
        let spaces = vec![b' '; 4 * 1024 * 1024];
        let error = failure(&[("manifest.json", spaces)]);
        assert!(error.message.contains("safe limit"), "{error}");
    }
    #[test]
    fn missing_or_invalid_manifests_and_non_archives_have_clear_errors() {
        let error = failure(&[("audio/a.wav", b"x".to_vec())]);
        assert!(error.message.contains("no manifest.json"), "{error}");
        let error = failure(&[("manifest.json", b"{not json".to_vec())]);
        assert!(error.message.contains("not valid"), "{error}");
        let error = failure(&[("manifest.json", b"{\"entries\":3}".to_vec())]);
        assert!(error.message.contains("not valid"), "{error}");
        let json = manifest(serde_json::json!([passage(1, "failed", "a.wav")]));
        let error = failure(&[("manifest.json", json)]);
        assert!(error.message.contains("no completed passages"), "{error}");
        let directory = tempfile::tempdir().unwrap();
        let path = directory.path().join("text.zip");
        std::fs::write(&path, b"plain text").unwrap();
        assert!(open_bundle(&path)
            .err()
            .unwrap()
            .message
            .contains("readable ZIP"));
    }
    #[test]
    fn archives_with_too_many_files_are_rejected() {
        let names = (0..=MAX_ENTRIES)
            .map(|index| format!("audio/{index}"))
            .collect::<Vec<_>>();
        let entries = names
            .iter()
            .map(|name| (name.as_str(), vec![]))
            .collect::<Vec<_>>();
        assert!(failure(&entries).message.contains("more than 5000 files"));
    }
    #[test]
    fn asset_names_drop_the_archive_extension() {
        assert!(is_bundle("Scene 1.ZIP"));
        assert!(!is_bundle("scene.zip.mp4"));
        assert_eq!(asset_name("Scene 1.ZIP"), "Scene 1");
        assert_eq!(asset_name(".zip"), "Narration");
        assert_eq!(clean_text(" a\u{0}b\r\nc "), "a b \nc");
    }
}
