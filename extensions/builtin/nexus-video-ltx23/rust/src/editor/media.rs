use super::{narration, types::*, uploads::hash_file, EditorService, Error, Result};
use serde_json::Value;
use std::{collections::VecDeque, path::Path, process::Stdio, time::Duration};
use tokio::{
    io::{AsyncRead, AsyncReadExt},
    process::Command,
};
use tokio_util::sync::CancellationToken;
#[derive(Clone, Debug)]
pub(crate) struct Probe {
    pub kind: AssetKind,
    pub duration: Rat,
    pub width: u32,
    pub height: u32,
    pub fps: Rat,
    pub video_index: u32,
    pub audio_index: Option<u32>,
    pub start: Rat,
    pub audio_start: Rat,
    pub container_duration: Rat,
    pub audio_duration: Option<Rat>,
    pub transfer: String,
    pub rotation: i32,
    pub frames: Option<u64>,
}
async fn bounded_tail(
    mut reader: impl AsyncRead + Unpin,
    limit: usize,
) -> std::io::Result<Vec<u8>> {
    let mut tail = VecDeque::new();
    let mut chunk = [0; 8192];
    loop {
        let n = reader.read(&mut chunk).await?;
        if n == 0 {
            break;
        }
        for byte in &chunk[..n] {
            if tail.len() == limit {
                tail.pop_front();
            }
            tail.push_back(*byte);
        }
    }
    Ok(tail.into())
}
pub(crate) async fn command(
    program: &str,
    args: &[String],
    cwd: Option<&Path>,
    cancel: &CancellationToken,
    timeout: Duration,
) -> Result<Vec<u8>> {
    if cancel.is_cancelled() {
        return Err(Error::conflict("Job cancelled"));
    }
    let mut bounded_args = args.to_vec();
    if program == "ffmpeg" && bounded_args.iter().any(|a| a == "-i") {
        let index = bounded_args.len().saturating_sub(1);
        bounded_args.splice(index..index, ["-threads".to_owned(), "4".to_owned()]);
    }
    let mut cmd = Command::new(program);
    cmd.args(&bounded_args)
        .stdin(Stdio::null())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .kill_on_drop(true);
    if let Some(dir) = cwd {
        cmd.current_dir(dir);
    }
    #[cfg(unix)]
    {
        use std::os::unix::process::CommandExt;
        cmd.as_std_mut().process_group(0);
    }
    let mut child = cmd.spawn().map_err(|error| {
        Error::unavailable(format!("Could not start {program}: {}", error.kind()))
    })?;
    let pid = child.id();
    let stdout = child
        .stdout
        .take()
        .ok_or_else(|| Error::internal("Missing media stdout"))?;
    let stderr = child
        .stderr
        .take()
        .ok_or_else(|| Error::internal("Missing media stderr"))?;
    let out = tokio::spawn(bounded_tail(stdout, 2 * 1024 * 1024));
    let err = tokio::spawn(bounded_tail(stderr, 64 * 1024));
    let status = tokio::select! {result=child.wait()=>Some(result?),_=cancel.cancelled()=>None,_=tokio::time::sleep(timeout)=>None};
    if status.is_none() {
        if let Some(pid) = pid {
            #[cfg(windows)]
            {
                let _ = Command::new("taskkill")
                    .args(["/PID", &pid.to_string(), "/T", "/F"])
                    .stdin(Stdio::null())
                    .stdout(Stdio::null())
                    .stderr(Stdio::null())
                    .status()
                    .await;
            }
            #[cfg(unix)]
            {
                let _ = Command::new("kill")
                    .args(["-KILL", "--", &format!("-{pid}")])
                    .stdin(Stdio::null())
                    .stdout(Stdio::null())
                    .stderr(Stdio::null())
                    .status()
                    .await;
            }
        }
        let _ = child.kill().await;
        let _ = child.wait().await;
    }
    let output = out
        .await
        .map_err(|_| Error::internal("Media stdout task failed"))??;
    let diagnostics = err
        .await
        .map_err(|_| Error::internal("Media stderr task failed"))??;
    match status {
        Some(s) if s.success() => Ok(output),
        Some(_) => {
            let text = String::from_utf8_lossy(&diagnostics);
            tracing::warn!(program,diagnostics=%text,"editor subprocess failed");
            Err(Error::invalid(format!(
                "{program} rejected the media: {}",
                text.chars()
                    .rev()
                    .take(800)
                    .collect::<String>()
                    .chars()
                    .rev()
                    .collect::<String>()
            )))
        }
        None if cancel.is_cancelled() => Err(Error::conflict("Job cancelled")),
        None => Err(Error::unavailable(format!(
            "{program} exceeded its processing timeout"
        ))),
    }
}
pub(crate) fn ffargs() -> Vec<String> {
    [
        "-hide_banner",
        "-nostdin",
        "-y",
        "-threads",
        "4",
        "-filter_threads",
        "4",
        "-filter_complex_threads",
        "4",
    ]
    .into_iter()
    .map(str::to_owned)
    .collect()
}
pub(crate) async fn probe(path: &Path, cancel: &CancellationToken, count: bool) -> Result<Probe> {
    let mut args = vec![
        "-v".into(),
        "error".into(),
        "-protocol_whitelist".into(),
        "file,pipe".into(),
        "-format_whitelist".into(),
        "mov,matroska,webm,mp3,wav,flac,ogg".into(),
        "-show_streams".into(),
        "-show_format".into(),
        "-of".into(),
        "json".into(),
    ];
    if count {
        args.push("-count_frames".into());
    }
    args.push(path.to_string_lossy().into_owned());
    let output = command(
        "ffprobe",
        &args,
        None,
        cancel,
        Duration::from_secs(if count { 7200 } else { 30 }),
    )
    .await?;
    let value: Value = serde_json::from_slice(&output)
        .map_err(|_| Error::invalid("ffprobe returned invalid metadata"))?;
    let container = value["format"]["format_name"].as_str().unwrap_or("");
    if !container.split(',').any(|name| {
        matches!(
            name,
            "mov" | "mp4" | "matroska" | "webm" | "mp3" | "wav" | "flac" | "ogg"
        )
    }) {
        return Err(Error::invalid(
            "Import MP4, MOV, WebM, MP3, WAV, M4A, FLAC, or Ogg; external references are unsupported",
        ));
    }
    let streams = value["streams"]
        .as_array()
        .ok_or_else(|| Error::invalid("No media streams"))?;
    let video = streams
        .iter()
        .find(|s| s["codec_type"] == "video" && s["disposition"]["attached_pic"] != 1);
    let audio = streams.iter().find(|s| s["codec_type"] == "audio");
    if video.is_none() {
        let audio = audio.ok_or_else(|| Error::invalid("No video or audio stream"))?;
        let duration = audio["duration"]
            .as_str()
            .or_else(|| value["format"]["duration"].as_str())
            .and_then(|s| s.parse::<f64>().ok())
            .filter(|s| s.is_finite() && *s > 0.0 && *s <= 86400.0)
            .ok_or_else(|| Error::invalid("Source has no bounded duration"))?;
        let start = Rat::seconds(
            audio["start_time"]
                .as_str()
                .and_then(|s| s.parse().ok())
                .unwrap_or(0.0),
        )?;
        let duration = Rat::seconds(duration)?;
        let container_duration = value["format"]["duration"]
            .as_str()
            .and_then(|s| s.parse().ok())
            .map(Rat::seconds)
            .transpose()?
            .unwrap_or(duration);
        return Ok(Probe {
            kind: AssetKind::Audio,
            duration,
            width: 0,
            height: 0,
            fps: Rat::new(1, 1)?,
            video_index: 0,
            audio_index: audio["index"].as_u64().map(|v| v as u32),
            start,
            audio_start: start,
            container_duration,
            audio_duration: Some(duration),
            transfer: "unspecified".into(),
            rotation: 0,
            frames: None,
        });
    }
    let video = video.unwrap();
    let width = video["width"]
        .as_u64()
        .filter(|v| *v > 0 && *v <= 16384)
        .ok_or_else(|| Error::invalid("Unsupported video width"))? as u32;
    let height = video["height"]
        .as_u64()
        .filter(|v| *v > 0 && *v <= 16384)
        .ok_or_else(|| Error::invalid("Unsupported video height"))? as u32;
    if u64::from(width) * u64::from(height) > 67_108_864 {
        return Err(Error::invalid("Source geometry exceeds decoder limit"));
    }
    let duration = video["duration"]
        .as_str()
        .or_else(|| value["format"]["duration"].as_str())
        .and_then(|s| s.parse::<f64>().ok())
        .filter(|s| *s > 0.0 && *s <= 86400.0)
        .ok_or_else(|| Error::invalid("Source has no bounded duration"))?;
    let fps = video["avg_frame_rate"]
        .as_str()
        .and_then(|s| s.split_once('/'))
        .and_then(|(n, d)| Rat::new(n.parse().ok()?, d.parse().ok()?).ok())
        .filter(|v| v.n > 0)
        .ok_or_else(|| Error::invalid("Source has no valid frame rate"))?;
    let transfer = video["color_transfer"]
        .as_str()
        .unwrap_or("unspecified")
        .to_owned();
    if ![
        "unspecified",
        "unknown",
        "bt709",
        "smpte170m",
        "bt470m",
        "bt470bg",
        "gamma22",
        "gamma28",
        "iec61966-2-1",
    ]
    .contains(&transfer.as_str())
    {
        return Err(Error::invalid(format!(
            "Unsupported HDR/color transfer {transfer}; import SDR footage"
        )));
    }
    let rotation = video["side_data_list"]
        .as_array()
        .and_then(|v| v.iter().find_map(|s| s["rotation"].as_i64()))
        .or_else(|| {
            video["tags"]["rotate"]
                .as_str()
                .and_then(|s| s.parse().ok())
        })
        .unwrap_or(0) as i32;
    if rotation % 90 != 0 {
        return Err(Error::invalid("Unsupported non-right-angle orientation"));
    }
    let seconds = |v: &Value| {
        Rat::seconds(
            v.as_str()
                .and_then(|s| s.parse::<f64>().ok())
                .unwrap_or(0.0),
        )
    };
    let start = seconds(&video["start_time"])?;
    let audio_start = audio.map_or(Ok(start), |a| seconds(&a["start_time"]))?;
    let container_duration = seconds(&value["format"]["duration"])?;
    let audio_duration = audio
        .and_then(|a| a["duration"].as_str())
        .and_then(|v| v.parse::<f64>().ok())
        .map(Rat::seconds)
        .transpose()?;
    Ok(Probe {
        kind: AssetKind::Video,
        duration: Rat::seconds(duration)?,
        width,
        height,
        fps,
        video_index: video["index"].as_u64().unwrap_or(0) as u32,
        audio_index: audio.and_then(|a| a["index"].as_u64()).map(|v| v as u32),
        start,
        audio_start,
        container_duration,
        audio_duration,
        transfer,
        rotation,
        frames: video["nb_read_frames"]
            .as_str()
            .or_else(|| video["nb_frames"].as_str())
            .and_then(|s| s.parse().ok()),
    })
}
impl EditorService {
    pub(crate) async fn media_missing(&self) -> Vec<String> {
        let token = CancellationToken::new();
        let mut missing = vec![];
        for (program, args, needles) in [
            (
                "ffmpeg",
                vec!["-hide_banner", "-encoders"],
                vec!["libx264", "aac"],
            ),
            (
                "ffmpeg",
                vec!["-hide_banner", "-filters"],
                vec!["subtitles", "zoompan", "geq", "eq", "atempo"],
            ),
            ("ffprobe", vec!["-version"], vec!["ffprobe version"]),
        ] {
            match command(
                program,
                &args.into_iter().map(str::to_owned).collect::<Vec<_>>(),
                None,
                &token,
                Duration::from_secs(15),
            )
            .await
            {
                Ok(bytes) => {
                    let text = String::from_utf8_lossy(&bytes);
                    for needle in needles {
                        if !text.contains(needle) {
                            missing.push(format!("{program}: {needle}"));
                        }
                    }
                }
                Err(_) => missing.push(program.into()),
            }
        }
        if !tokio::fs::try_exists(self.0.root.join("fonts/NotoSans.ttf"))
            .await
            .unwrap_or(false)
        {
            missing.push("bundled Noto Sans font".into());
        }
        missing
    }
    async fn assemble_upload(
        &self,
        upload_id: &str,
        scope: Option<&str>,
        destination: &Path,
        cancel: &CancellationToken,
    ) -> Result<()> {
        let upload = self.upload(upload_id, scope).await?;
        let chunks = self.0.root.join("uploads").join(upload_id);
        let partial = destination.with_extension("part");
        let mut out = tokio::fs::OpenOptions::new()
            .create_new(true)
            .write(true)
            .open(&partial)
            .await?;
        for index in 0..upload.byte_length.div_ceil(super::uploads::CHUNK_BYTES) {
            if cancel.is_cancelled() {
                return Err(Error::conflict("Job cancelled"));
            }
            let mut chunk = tokio::fs::File::open(chunks.join(format!("{index}.chunk"))).await?;
            tokio::io::copy(&mut chunk, &mut out).await?;
        }
        out.sync_all().await?;
        drop(out);
        if tokio::fs::metadata(&partial).await?.len() != upload.byte_length {
            return Err(Error::invalid("Assembled source length mismatch"));
        }
        tokio::fs::rename(partial, destination).await?;
        Ok(())
    }
    pub(crate) async fn ingest_asset(
        &self,
        id: &str,
        scope: Option<&str>,
        upload_id: Option<&str>,
        cancel: &CancellationToken,
    ) -> Result<()> {
        let mut asset = self.asset(id, scope).await?;
        let source = self.0.root.join(&asset.source);
        if let Some(upload) = upload_id {
            if narration::is_bundle(&asset.asset.name) {
                let bundle = source.with_file_name("bundle.zip");
                self.assemble_upload(upload, scope, &bundle, cancel).await?;
                let narration = self.build_narration(&bundle, &source, cancel).await?;
                asset.asset.name = narration::asset_name(&asset.asset.name);
                asset.asset.narration = Some(narration);
            } else {
                self.assemble_upload(upload, scope, &source, cancel).await?;
            }
        }
        let p = probe(&source, cancel, false).await?;
        asset.asset.kind = p.kind.clone();
        asset.asset.sha256 = hash_file(&source).await?;
        asset.video_stream_index = p.video_index;
        asset.start_offset = p.start.wire();
        asset.audio_start_offset = p.audio_start.wire();
        asset.rotation = p.rotation;
        asset.color_transfer = p.transfer;
        asset.asset.duration = p.duration.wire();
        let rotated = p.rotation.rem_euclid(180) != 0;
        asset.asset.width = if rotated { p.height } else { p.width };
        asset.asset.height = if rotated { p.width } else { p.height };
        asset.asset.fps = p.fps.wire();
        asset.asset.has_audio = p.audio_index.is_some();
        asset.asset.audio_stream_index = p.audio_index;
        self.reserve_space(tokio::fs::metadata(&source).await?.len().saturating_mul(3))?;
        let audio_only = matches!(p.kind, AssetKind::Audio);
        let proxy_relative = format!(
            "assets/{id}/proxy.{}",
            if audio_only { "m4a" } else { "mp4" }
        );
        let proxy = self.0.root.join(&proxy_relative);
        let normalized_audio = self
            .0
            .root
            .join(format!("assets/{id}/normalized-audio.m4a"));
        let audio_filter = if p.audio_index.is_some() {
            let delta = p.audio_start.sub(p.start)?.f();
            Some(format!("asetpts=PTS-STARTPTS,atrim=start={},asetpts=PTS-STARTPTS,adelay={}:all=1,apad,atrim=duration={},asetpts=N/SR/TB",(-delta).max(0.0),delta.max(0.0)*1000.0,p.duration.f()))
        } else {
            None
        };
        if !audio_only {
            if let (Some(stream), Some(filter)) = (p.audio_index, &audio_filter) {
                // Normalize audio separately so padding cannot block video decoder backpressure.
                let mut audio_args = ffargs();
                audio_args.extend([
                    "-protocol_whitelist".into(),
                    "file,pipe".into(),
                    "-i".into(),
                    source.to_string_lossy().into_owned(),
                    "-map".into(),
                    format!("0:{stream}"),
                    "-af".into(),
                    filter.clone(),
                    "-t".into(),
                    p.duration.f().to_string(),
                    "-c:a".into(),
                    "aac".into(),
                    "-ar".into(),
                    "48000".into(),
                    "-map_metadata".into(),
                    "-1".into(),
                    normalized_audio.to_string_lossy().into_owned(),
                ]);
                command(
                    "ffmpeg",
                    &audio_args,
                    None,
                    cancel,
                    Duration::from_secs(7200),
                )
                .await?;
            }
        }
        let mut args = ffargs();
        args.extend([
            "-protocol_whitelist".into(),
            "file,pipe".into(),
            "-i".into(),
            source.to_string_lossy().into_owned(),
        ]);
        if !audio_only && p.audio_index.is_some() {
            args.extend([
                "-protocol_whitelist".into(),
                "file,pipe".into(),
                "-i".into(),
                normalized_audio.to_string_lossy().into_owned(),
            ]);
        }
        if !audio_only {
            args.extend(["-map".into(), format!("0:{}", p.video_index)]);
        }
        if let Some(a) = p.audio_index {
            args.extend([
                "-map".into(),
                if audio_only {
                    format!("0:{a}")
                } else {
                    "1:a:0".into()
                },
            ]);
        }
        if audio_only {
            if let Some(filter) = audio_filter {
                args.extend(["-af".into(), filter, "-ar".into(), "48000".into()]);
            }
        }
        if !audio_only {
            args.extend(["-vf".into(),"setpts=PTS-STARTPTS,scale=w='min(1920,iw)':h='min(1920,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1,format=yuv420p".into(),"-fps_mode".into(),"passthrough".into(),"-c:v".into(),"libx264".into(),"-preset".into(),"fast".into(),"-crf".into(),"20".into()]);
        }
        args.extend([
            "-t".into(),
            p.duration.f().to_string(),
            "-c:a".into(),
            if audio_only {
                "aac".into()
            } else {
                "copy".into()
            },
            "-movflags".into(),
            "+faststart".into(),
            "-map_metadata".into(),
            "-1".into(),
            proxy.to_string_lossy().into_owned(),
        ]);
        command("ffmpeg", &args, None, cancel, Duration::from_secs(7200)).await?;
        if !audio_only && p.audio_index.is_some() {
            tokio::fs::remove_file(normalized_audio).await?;
        }
        let normalized = probe(&proxy, cancel, false).await?;
        if normalized.start.f().abs() > 0.001
            || (normalized.duration.f() - p.duration.f()).abs() > 0.1
            || (normalized.container_duration.f() - p.duration.f()).abs() > 0.1
            || (p.audio_index.is_some()
                && (normalized.audio_start.f().abs() > 0.025
                    || normalized
                        .audio_duration
                        .is_none_or(|duration| (duration.f() - p.duration.f()).abs() > 0.1)))
        {
            return Err(Error::invalid("Proxy timing does not match source"));
        }
        asset.proxy = Some(proxy_relative);
        asset.asset.status = "processing".into();
        asset.asset.error = None;
        self.put_asset(&asset).await?;
        Ok(())
    }
}
