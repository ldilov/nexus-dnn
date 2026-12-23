use super::{
    media::{command, ffargs, probe},
    subtitles::{self, TimedCue},
    types::*,
    EditorService, Error, Result,
};
use std::time::Duration;
use tokio_util::sync::CancellationToken;
fn decimal(value: f64) -> String {
    format!("{value:.12}")
}
pub(crate) fn curve_expression(
    keys: Option<&Vec<Key>>,
    property: Property,
    time: &str,
) -> Result<String> {
    let Some(keys) = keys.filter(|v| !v.is_empty()) else {
        return Ok(decimal(property.default_value()));
    };
    if keys.iter().all(|key| key.value == keys[0].value) {
        return Ok(decimal(keys[0].value));
    }
    let mut expr = decimal(keys.last().unwrap().value);
    for pair in keys.windows(2).rev() {
        let a = &pair[0];
        let b = &pair[1];
        let start = a.time.rat()?.f();
        let end = b.time.rat()?.f();
        let u = format!(
            "clip((({time})-{})/{},0,1)",
            decimal(start),
            decimal(end - start)
        );
        let factor = match a.interpolation {
            Interpolation::Hold => "0".into(),
            Interpolation::Linear => u.clone(),
            Interpolation::Ease => format!("({u})*({u})*(3-2*({u}))"),
        };
        let segment = format!(
            "({}+({})*({factor}))",
            decimal(a.value),
            decimal(b.value - a.value)
        );
        expr = format!("if(lt(({time}),{}),{segment},{expr})", decimal(end));
    }
    Ok(format!(
        "if(lt(({time}),{}),{},{expr})",
        decimal(keys[0].time.rat()?.f()),
        decimal(keys[0].value)
    ))
}
fn constant_property(clip: &Clip, property: Property) -> Option<f64> {
    match clip.curves.get(&property).filter(|keys| !keys.is_empty()) {
        Some(keys) if keys.iter().all(|key| key.value == keys[0].value) => Some(keys[0].value),
        Some(_) => None,
        None => Some(property.default_value()),
    }
}
fn finishing(clip: &Clip, asset: &Asset, canvas: &Canvas) -> Result<String> {
    let fps = canvas.fps.rat()?;
    let origin = clip.source_start.rat()?.f();
    let speed = clip.speed.rat()?.f();
    let clock = |frame: &str| {
        format!(
            "({}+{frame}/{}*{})",
            decimal(origin),
            decimal(fps.f()),
            decimal(speed)
        )
    };
    let w = f64::from(canvas.width);
    let h = f64::from(canvas.height);
    let scale = (w / f64::from(asset.width)).min(h / f64::from(asset.height));
    let sw = ((f64::from(asset.width) * scale / 2.0).floor() * 2.0).max(2.0);
    let sh = ((f64::from(asset.height) * scale / 2.0).floor() * 2.0).max(2.0);
    let left = (w - sw) / 2.0;
    let top = (h - sh) / 2.0;
    let base = match clip.fit {
        Fit::Fit => 1.0,
        Fit::Fill => (w / sw).max(h / sh),
    };
    let maximum = clip.curves.get(&Property::Zoom).map_or(1.0, |keys| {
        keys.iter().map(|key| key.value).fold(1.0, f64::max)
    });
    let staged_fill = base * maximum > 10.0;
    let time = clock("on");
    let expr = |property| curve_expression(clip.curves.get(&property), property, &time);
    let zoom = format!(
        "({})*{}",
        expr(Property::Zoom)?,
        decimal(if staged_fill { 1.0 } else { base })
    );
    let precision = 2.0;
    let mut x = format!(
        "if(lte(iw/zoom,{}),{}+({})*({}-iw/zoom),(iw-iw/zoom)/2)",
        decimal(sw * precision),
        decimal(left * precision),
        expr(Property::X)?,
        decimal(sw * precision)
    );
    let mut y = format!(
        "if(lte(ih/zoom,{}),{}+({})*({}-ih/zoom),(ih-ih/zoom)/2)",
        decimal(sh * precision),
        decimal(top * precision),
        expr(Property::Y)?,
        decimal(sh * precision)
    );
    let mut filters = format!(
        "scale={}:{},pad={}:{}:(ow-iw)/2:(oh-ih)/2:black,setsar=1,format=gbrp",
        sw * precision,
        sh * precision,
        w * precision,
        h * precision
    );
    if staged_fill {
        let cw = (w * precision / base).floor().max(2.0);
        let ch = (h * precision / base).floor().max(2.0);
        let time = clock("n");
        let px = curve_expression(clip.curves.get(&Property::X), Property::X, &time)?;
        let py = curve_expression(clip.curves.get(&Property::Y), Property::Y, &time)?;
        // Reusing normalized pan in both crops adds to x * (source - final_viewport).
        filters.push_str(&format!(",crop=w={cw}:h={ch}:x='{}+({px})*({}-out_w)':y='{}+({py})*({}-out_h)':exact=1,scale={}:{}",left*precision,sw*precision,top*precision,sh*precision,w*precision,h*precision));
        x = format!("(iw-iw/zoom)*({})", expr(Property::X)?);
        y = format!("(ih-ih/zoom)*({})", expr(Property::Y)?);
    }
    filters.push_str(&format!(
        ",zoompan=z='{zoom}':x='{x}':y='{y}':d=1:s={}x{}:fps={}/{}",
        canvas.width, canvas.height, fps.n, fps.d
    ));
    let changed = |property| constant_property(clip, property) != Some(property.default_value());
    if [
        Property::Exposure,
        Property::Contrast,
        Property::Saturation,
        Property::Opacity,
    ]
    .into_iter()
    .any(changed)
    {
        let time = clock("N");
        let expr = |property| curve_expression(clip.curves.get(&property), property, &time);
        let gain = if changed(Property::Exposure) {
            format!("pow(2,{})", expr(Property::Exposure)?)
        } else {
            "1".into()
        };
        let contrast = expr(Property::Contrast)?;
        let saturation = expr(Property::Saturation)?;
        let opacity = expr(Property::Opacity)?;
        let adjusted = |sample: &str| {
            let mut value = sample.to_owned();
            if changed(Property::Exposure) {
                value = format!("({value})*({gain})");
            }
            if changed(Property::Contrast) {
                value = format!("(({value})-128)*({contrast})+128");
            }
            value
        };
        let mask = if changed(Property::Contrast) && (sw < w || sh < h) {
            let z = format!("({})*{}", expr(Property::Zoom)?, decimal(base));
            let px = expr(Property::X)?;
            let py = expr(Property::Y)?;
            let sx = format!(
                "X/({z})+if(lte({w}/({z}),{sw}),{left}+({px})*({sw}-{w}/({z})),({w}-{w}/({z}))/2)"
            );
            let sy = format!(
                "Y/({z})+if(lte({h}/({z}),{sh}),{top}+({py})*({sh}-{h}/({z})),({h}-{h}/({z}))/2)"
            );
            Some(format!(
                "between({sx},{left},{})*between({sy},{top},{})",
                left + sw - 1.0,
                top + sh - 1.0
            ))
        } else {
            None
        };
        let render = |channel: &str, index: usize| {
            let mut expression = if changed(Property::Saturation) {
                format!("st(0,{});st(1,{});st(2,{});st(3,0.2126*ld(0)+0.7152*ld(1)+0.0722*ld(2));(ld(3)+(ld({index})-ld(3))*({saturation}))*({opacity})",adjusted("r(X,Y)"),adjusted("g(X,Y)"),adjusted("b(X,Y)"))
            } else {
                format!("({})*({opacity})", adjusted(&format!("{channel}(X,Y)")))
            };
            if let Some(mask) = &mask {
                expression = format!("if({mask},({expression}),0)");
            }
            format!("clip(({expression}),0,255)")
        };
        filters.push_str(&format!(
            ",geq=r='{}':g='{}':b='{}'",
            render("r", 0),
            render("g", 1),
            render("b", 2)
        ));
    }
    filters.push_str(",format=yuv420p");
    Ok(filters)
}
#[cfg(test)]
fn spatial_finishing(clip: &Clip, asset: &Asset, canvas: &Canvas) -> Result<String> {
    let fps = canvas.fps.rat()?.f();
    let time = format!(
        "({}+N/{}*{})",
        decimal(clip.source_start.rat()?.f()),
        decimal(fps),
        decimal(clip.speed.rat()?.f())
    );
    let expr = |p| curve_expression(clip.curves.get(&p), p, &time);
    let zoom = expr(Property::Zoom)?;
    let x = expr(Property::X)?;
    let y = expr(Property::Y)?;
    let exposure = expr(Property::Exposure)?;
    let contrast = expr(Property::Contrast)?;
    let saturation = expr(Property::Saturation)?;
    let opacity = expr(Property::Opacity)?;
    let w = canvas.width as f64;
    let h = canvas.height as f64;
    let scale = (w / asset.width as f64).min(h / asset.height as f64);
    let sw = ((asset.width as f64 * scale / 2.0).floor() * 2.0).max(2.0);
    let sh = ((asset.height as f64 * scale / 2.0).floor() * 2.0).max(2.0);
    let left = (w - sw) / 2.0;
    let top = (h - sh) / 2.0;
    let base = match clip.fit {
        Fit::Fit => 1.0,
        Fit::Fill => (w / sw).max(h / sh),
    };
    let z = format!("(({zoom})*{})", decimal(base));
    let view_w = format!("({}/{z})", decimal(w));
    let view_h = format!("({}/{z})", decimal(h));
    let cx = format!(
        "if(lte({view_w},{}),{}+{view_w}/2+({x})*({}-{view_w}),{})",
        decimal(sw),
        decimal(left),
        decimal(sw),
        decimal(w / 2.0)
    );
    let cy = format!(
        "if(lte({view_h},{}),{}+{view_h}/2+({y})*({}-{view_h}),{})",
        decimal(sh),
        decimal(top),
        decimal(sh),
        decimal(h / 2.0)
    );
    let sx = format!("(X/{z}+{cx}-{view_w}/2)");
    let sy = format!("(Y/{z}+{cy}-{view_h}/2)");
    let channel = |ch: &str| format!("(({ch}({sx},{sy})*pow(2,{exposure})-128)*({contrast})+128)");
    let r = channel("r");
    let g = channel("g");
    let b = channel("b");
    let luma = format!("(0.2126*({r})+0.7152*({g})+0.0722*({b}))");
    let mask = format!(
        "between({sx},{},{})*between({sy},{},{})",
        decimal(left),
        decimal(left + sw - 1.0),
        decimal(top),
        decimal(top + sh - 1.0)
    );
    let output = |c: &str| {
        format!("if({mask},clip((({luma})+(({c})-({luma}))*({saturation}))*({opacity}),0,255),0)")
    };
    Ok(format!("scale={}:{}:force_original_aspect_ratio=decrease:force_divisible_by=2,pad={}:{}:(ow-iw)/2:(oh-ih)/2:black,setsar=1,format=gbrp,geq=r='{}':g='{}':b='{}':interpolation=bilinear,format=yuv420p",canvas.width,canvas.height,canvas.width,canvas.height,output(&r),output(&g),output(&b)))
}
fn atempo(speed: f64) -> String {
    let mut speed = speed;
    let mut parts = vec![];
    while speed < 0.5 {
        parts.push("atempo=0.5".to_owned());
        speed /= 0.5;
    }
    while speed > 2.0 {
        parts.push("atempo=2".to_owned());
        speed /= 2.0;
    }
    parts.push(format!("atempo={}", decimal(speed)));
    parts.join(",")
}
fn video_clock(clip: &Clip, fps: Rat, stream: u32) -> Result<String> {
    let start = clip.source_start.rat()?;
    let speed = clip.speed.rat()?;
    Ok(format!("[0:{stream}]settb=AVTB,setpts=(PTS-STARTPTS-({}/{})/TB)*{}/{},fps=fps={}/{}:start_time=0:round=near,tpad=stop_mode=clone:stop_duration=1,trim=end_frame={},setpts=N/(({}/{})*TB)",start.n,start.d,speed.d,speed.n,fps.n,fps.d,clip.frame_count,fps.n,fps.d))
}
fn sound_clock(clip: &AudioClip, fps: Rat, input: usize, stored: &StoredAsset) -> Result<String> {
    let stream = stored
        .asset
        .audio_stream_index
        .ok_or_else(|| Error::invalid("Snapshot sound stream missing"))?;
    let start = clip.source_start.rat()?.f();
    let duration = Rat::new(clip.frame_count as i128, 1)?.div(fps)?.f();
    let delay = (Rat::new(clip.start_frame as i128, 1)?.div(fps)?.f() * 48000.0).round() as u64;
    let delta = stored
        .audio_start_offset
        .rat()?
        .sub(stored.start_offset.rat()?)?
        .f();
    let source_delay = (delta.max(0.0) * 48000.0).round() as u64;
    Ok(format!("[{input}:{stream}]asetpts=PTS-STARTPTS,aresample=48000:async=1:first_pts=0,adelay={source_delay}S:all=1,atrim=start={}:duration={},asetpts=PTS-STARTPTS,aformat=sample_fmts=fltp:channel_layouts=stereo,adelay={delay}S:all=1",decimal(start-delta.min(0.0)),decimal(duration)))
}
impl EditorService {
    pub(crate) async fn render_snapshot(
        &self,
        id: &str,
        scope: Option<&str>,
        snapshot: &Snapshot,
        cancel: &CancellationToken,
    ) -> Result<Vec<JobOutput>> {
        let mut doc = snapshot.project.document.clone();
        if snapshot.request.kind == "preview" {
            let start = snapshot.request.preview_start_frame.unwrap_or(0);
            let count = snapshot.request.preview_frame_count.unwrap_or(120).min(600);
            doc = preview_document(&doc, start, count)?;
        }
        if doc.clips.is_empty() {
            return Err(Error::invalid("Add clips before exporting"));
        }
        let missing = self.media_missing().await;
        if !missing.is_empty() {
            return Err(Error::unavailable(format!(
                "Missing media capabilities: {}",
                missing.join(", ")
            )));
        }
        let dir = self.0.root.join("jobs").join(id);
        tokio::fs::create_dir_all(dir.join("fonts")).await?;
        tokio::fs::write(
            dir.join("fonts/NotoSans.ttf"),
            crate::editor_font::FONT_BYTES,
        )
        .await?;
        let fps = doc.canvas.fps.rat()?;
        let seconds = Rat::new(doc.frames() as i128, 1)?.div(fps)?.f();
        let estimate =
            (seconds * doc.canvas.width as f64 * doc.canvas.height as f64 * fps.f() * 0.25)
                .ceil()
                .min(u64::MAX as f64) as u64;
        self.reserve_space(estimate.saturating_mul(2))?;
        let cues = subtitles::mapped_cues(&doc)?;
        tokio::fs::write(dir.join("captions.srt"), subtitles::sidecar(&cues, false)).await?;
        tokio::fs::write(dir.join("captions.vtt"), subtitles::sidecar(&cues, true)).await?;
        let mut manifest = String::new();
        let mut global = 0.0;
        for (index, clip) in doc.clips.iter().enumerate() {
            if cancel.is_cancelled() {
                return Err(Error::conflict("Job cancelled"));
            }
            let stored = snapshot
                .assets
                .get(&clip.asset_id)
                .ok_or_else(|| Error::invalid("Snapshot asset missing"))?;
            let source = self.confined(&stored.source).await?;
            if super::uploads::hash_file(&source).await? != stored.asset.sha256 {
                return Err(Error::conflict("Immutable source hash changed"));
            }
            let start = clip.source_start.rat()?.f();
            let end = clip.source_end(fps)?.f();
            let duration = clip.frame_count as f64 / fps.f();
            let speed = clip.speed.rat()?.f();
            let mut video = format!(
                "{},{}",
                video_clock(clip, fps, stored.video_stream_index)?,
                finishing(clip, &stored.asset, &doc.canvas)?
            );
            if snapshot.request.burn_captions.unwrap_or(false) {
                let local = cues
                    .iter()
                    .filter_map(|cue| {
                        let a = cue.start.max(global);
                        let b = cue.end.min(global + duration);
                        (b > a).then(|| TimedCue {
                            start: a - global,
                            end: b - global,
                            text: cue.text.clone(),
                        })
                    })
                    .collect::<Vec<_>>();
                let filename = format!("clip-{index}.ass");
                tokio::fs::write(dir.join(&filename), subtitles::ass(&doc, &local)?).await?;
                video.push_str(&format!(
                    ",subtitles=filename='{filename}':fontsdir='fonts'"
                ));
            }
            video.push_str("[v]");
            let audio = if let Some(stream) =
                stored.asset.audio_stream_index.filter(|_| !clip.muted)
            {
                let delta = stored
                    .audio_start_offset
                    .rat()?
                    .sub(stored.start_offset.rat()?)?
                    .f();
                format!("[0:{stream}]asetpts=PTS-STARTPTS,adelay={}:all=1,atrim=start={}:end={},asetpts=PTS-STARTPTS,{},aresample=48000:async=1:first_pts=0,aformat=sample_fmts=fltp:channel_layouts=stereo,apad,atrim=duration={}[a]",decimal(delta.max(0.0)*1000.0),decimal((start-delta.min(0.0)).max(0.0)),decimal((end-delta.min(0.0)).max(0.0)),atempo(speed),decimal(duration))
            } else {
                format!(
                    "anullsrc=r=48000:cl=stereo,atrim=duration={}[a]",
                    decimal(duration)
                )
            };
            let filter_file = format!("clip-{index}.filter");
            tokio::fs::write(dir.join(&filter_file), video).await?;
            let audio_filter = format!("clip-{index}.audio-filter");
            let audio_output = format!("clip-{index}.m4a");
            tokio::fs::write(dir.join(&audio_filter), audio).await?;
            let mut audio_args = ffargs();
            audio_args.extend([
                "-protocol_whitelist".into(),
                "file,pipe".into(),
                "-i".into(),
                source.to_string_lossy().into_owned(),
                "-filter_complex_script".into(),
                audio_filter,
                "-map".into(),
                "[a]".into(),
                "-t".into(),
                decimal(duration),
                "-c:a".into(),
                "aac".into(),
                "-ar".into(),
                "48000".into(),
                "-ac".into(),
                "2".into(),
                "-map_metadata".into(),
                "-1".into(),
                audio_output.clone(),
            ]);
            command(
                "ffmpeg",
                &audio_args,
                Some(&dir),
                cancel,
                Duration::from_secs(7200),
            )
            .await?;
            let output = format!("clip-{index}.mp4");
            let mut args = ffargs();
            args.extend([
                "-protocol_whitelist".into(),
                "file,pipe".into(),
                "-i".into(),
                source.to_string_lossy().into_owned(),
                "-i".into(),
                audio_output,
                "-filter_complex_script".into(),
                filter_file,
                "-map".into(),
                "[v]".into(),
                "-map".into(),
                "1:a:0".into(),
                "-frames:v".into(),
                clip.frame_count.to_string(),
                "-c:v".into(),
                "libx264".into(),
                "-preset".into(),
                "fast".into(),
                "-crf".into(),
                "18".into(),
                "-pix_fmt".into(),
                "yuv420p".into(),
                "-c:a".into(),
                "copy".into(),
                "-map_metadata".into(),
                "-1".into(),
                "-video_track_timescale".into(),
                "90000".into(),
                output.clone(),
            ]);
            command(
                "ffmpeg",
                &args,
                Some(&dir),
                cancel,
                Duration::from_secs(7200),
            )
            .await?;
            manifest.push_str(&format!(
                "file '{output}'\nduration {}\n",
                decimal(duration)
            ));
            global += duration;
            self.job_phase(
                id,
                scope,
                "rendering",
                (index + 1) as f64 / doc.clips.len() as f64 * 0.9,
            )
            .await?;
        }
        tokio::fs::write(dir.join("concat.txt"), manifest).await?;
        let mut args = ffargs();
        args.extend([
            "-f".into(),
            "concat".into(),
            "-safe".into(),
            "1".into(),
            "-i".into(),
            "concat.txt".into(),
        ]);
        // Clip renders already provide padded audio; padding again can stall FFmpeg's mixed graph.
        let mut mix = format!(
            "[0:a]asetpts=PTS-STARTPTS,atrim=duration={}[original]",
            decimal(seconds)
        );
        let mut inputs = "[original]".to_owned();
        let mut sounds = 0;
        for clip in &doc.audio_clips {
            let stored = snapshot
                .assets
                .get(&clip.asset_id)
                .ok_or_else(|| Error::invalid("Snapshot sound asset missing"))?;
            let source = self.confined(&stored.source).await?;
            if super::uploads::hash_file(&source).await? != stored.asset.sha256 {
                return Err(Error::conflict("Immutable source hash changed"));
            }
            if clip.muted || clip.start_frame >= doc.frames() {
                continue;
            }
            let mut cropped = clip.clone();
            cropped.frame_count = cropped.frame_count.min(doc.frames() - cropped.start_frame);
            sounds += 1;
            args.extend([
                "-protocol_whitelist".into(),
                "file,pipe".into(),
                "-i".into(),
                source.to_string_lossy().into_owned(),
            ]);
            mix.push_str(&format!(
                ";{}[sound{sounds}]",
                sound_clock(&cropped, fps, sounds, stored)?
            ));
            inputs.push_str(&format!("[sound{sounds}]"));
        }
        mix.push_str(&format!(";{inputs}amix=inputs={}:duration=first:dropout_transition=0:normalize=0,atrim=duration={}[mixed]",sounds+1,decimal(seconds)));
        tokio::fs::write(dir.join("mix.filter"), mix).await?;
        args.extend([
            "-filter_complex_script".into(),
            "mix.filter".into(),
            "-map".into(),
            "0:v:0".into(),
            "-map".into(),
            "[mixed]".into(),
            "-vf".into(),
            format!(
                "fps={}/{},trim=end_frame={},setpts=N/({}*TB)",
                fps.n,
                fps.d,
                doc.frames(),
                decimal(fps.f())
            ),
            "-c:v".into(),
            "libx264".into(),
            "-preset".into(),
            "fast".into(),
            "-crf".into(),
            "18".into(),
            "-frames:v".into(),
            doc.frames().to_string(),
            "-c:a".into(),
            "aac".into(),
            "-movflags".into(),
            "+faststart".into(),
            "-video_track_timescale".into(),
            "90000".into(),
            "output.mp4".into(),
        ]);
        command(
            "ffmpeg",
            &args,
            Some(&dir),
            cancel,
            Duration::from_secs(7200),
        )
        .await?;
        let p = probe(&dir.join("output.mp4"), cancel, true).await?;
        if p.frames != Some(doc.frames())
            || (p.duration.f() - seconds).abs() > 0.5 / fps.f() + 0.001
        {
            return Err(Error::invalid(format!(
                "Output verification failed: expected {} frames / {:.3}s, got {:?} / {:.3}s",
                doc.frames(),
                seconds,
                p.frames,
                p.duration.f()
            )));
        }
        let mut outputs = vec![];
        for (key, name, mime) in [
            ("video", "output.mp4", "video/mp4"),
            ("srt", "captions.srt", "application/x-subrip"),
            ("vtt", "captions.vtt", "text/vtt"),
        ] {
            outputs.push(JobOutput {
                id: key.into(),
                name: name.into(),
                mime: mime.into(),
                url: Self::url(&format!("jobs/{id}/outputs/{key}"), scope),
            });
        }
        for index in 0..doc.clips.len() {
            for suffix in ["mp4", "m4a", "filter", "audio-filter", "ass"] {
                let path = dir.join(format!("clip-{index}.{suffix}"));
                if tokio::fs::try_exists(&path).await? {
                    tokio::fs::remove_file(path).await?;
                }
            }
        }
        tokio::fs::remove_file(dir.join("concat.txt")).await?;
        tokio::fs::remove_file(dir.join("mix.filter")).await?;
        Ok(outputs)
    }
}
fn preview_document(document: &Document, start: u64, count: u64) -> Result<Document> {
    if count == 0 || start >= document.frames() {
        return Err(Error::invalid("Preview range is outside timeline"));
    }
    let end = start.saturating_add(count).min(document.frames());
    let fps = document.canvas.fps.rat()?;
    let mut doc = document.clone();
    doc.clips.clear();
    doc.audio_clips.clear();
    doc.captions = preview_captions(document, start, end)?;
    let mut global = 0;
    for clip in &document.clips {
        let a = start.max(global);
        let b = end.min(global + clip.frame_count);
        if b > a {
            let mut c = clip.clone();
            c.source_start = c
                .source_start
                .rat()?
                .add(
                    Rat::new((a - global) as i128, 1)?
                        .div(fps)?
                        .mul(c.speed.rat()?)?,
                )?
                .wire();
            c.frame_count = b - a;
            doc.clips.push(c);
        }
        global += clip.frame_count;
    }
    for clip in &document.audio_clips {
        let a = start.max(clip.start_frame);
        let b = end.min(clip.start_frame + clip.frame_count);
        if b > a {
            let mut c = clip.clone();
            c.source_start = c
                .source_start
                .rat()?
                .add(Rat::new((a - clip.start_frame) as i128, 1)?.div(fps)?)?
                .wire();
            c.start_frame = a - start;
            c.frame_count = b - a;
            doc.audio_clips.push(c);
        }
    }
    Ok(doc)
}
/// Moves timeline captions into a preview window that starts at zero.
fn preview_captions(document: &Document, start: u64, end: u64) -> Result<Vec<Cue>> {
    let fps = document.canvas.fps.rat()?;
    let window_start = Rat::new(start as i128, 1)?.div(fps)?;
    let window_end = Rat::new(end as i128, 1)?.div(fps)?;
    let mut captions = vec![];
    for cue in &document.captions {
        let mut from = cue.start.rat()?;
        let mut to = cue.end.rat()?;
        if from.cmp(window_start)? == std::cmp::Ordering::Less {
            from = window_start;
        }
        if to.cmp(window_end)? == std::cmp::Ordering::Greater {
            to = window_end;
        }
        if to.cmp(from)? == std::cmp::Ordering::Greater {
            captions.push(Cue {
                id: cue.id.clone(),
                start: from.sub(window_start)?.wire(),
                end: to.sub(window_start)?.wire(),
                text: cue.text.clone(),
            });
        }
    }
    Ok(captions)
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn cropped_preview_rebases_document_captions() {
        let document: Document = serde_json::from_value(serde_json::json!({
            "schema_version":1,"canvas":{"width":160,"height":90,"fps":{"n":"24","d":"1"}},
            "clips":[{"id":"video","asset_id":"asset","source_start":{"n":"0","d":"1"},"frame_count":240,"speed":{"n":"1","d":"1"},"fit":"fit"}],
            "captions":[
                {"id":"before","start":{"n":"0","d":"1"},"end":{"n":"1","d":"1"},"text":"before"},
                {"id":"crossing","start":{"n":"1","d":"1"},"end":{"n":"5","d":"2"},"text":"crossing"},
                {"id":"tail","start":{"n":"7","d":"2"},"end":{"n":"9","d":"1"},"text":"tail"}
            ],"caption_style":{"size":12,"color":"#ffffff","outline":true,"background":false,"position":"bottom"}
        })).unwrap();
        let preview = preview_document(&document, 48, 48).unwrap();
        let cues = subtitles::mapped_cues(&preview).unwrap();
        let timeline = cues
            .iter()
            .map(|cue| (cue.start, cue.end, cue.text.as_str()))
            .collect::<Vec<_>>();
        assert_eq!(timeline, [(0.0, 0.5, "crossing"), (1.5, 2.0, "tail")]);
    }
    #[test]
    fn cropped_preview_intersects_sounds_and_advances_exact_source_time() {
        let doc: Document = serde_json::from_value(serde_json::json!({
            "schema_version":1,"canvas":{"width":160,"height":90,"fps":{"n":"24000","d":"1001"}},
            "clips":[{"id":"video","asset_id":"asset","source_start":{"n":"0","d":"1"},"frame_count":100,"speed":{"n":"1","d":"1"},"fit":"fit"}],
            "audio_clips":[
                {"id":"crossing","asset_id":"sound","start_frame":10,"source_start":{"n":"7","d":"11"},"frame_count":40},
                {"id":"inside","asset_id":"sound","start_frame":35,"source_start":{"n":"0","d":"1"},"frame_count":30},
                {"id":"outside","asset_id":"sound","start_frame":60,"source_start":{"n":"0","d":"1"},"frame_count":10}
            ],"caption_style":{"size":12,"color":"#ffffff","outline":true,"background":false,"position":"bottom"}
        })).unwrap();
        let preview = preview_document(&doc, 30, 20).unwrap();
        assert_eq!(preview.frames(), 20);
        assert_eq!(preview.audio_clips.len(), 2);
        let crossing = &preview.audio_clips[0];
        assert_eq!((crossing.start_frame, crossing.frame_count), (0, 20));
        assert_eq!(
            crossing.source_start.rat().unwrap(),
            Rat::new(7, 11)
                .unwrap()
                .add(Rat::new(1001, 1200).unwrap())
                .unwrap()
        );
        assert_eq!(
            (
                preview.audio_clips[1].start_frame,
                preview.audio_clips[1].frame_count
            ),
            (5, 15)
        );
        assert_eq!(
            (
                doc.audio_clips[0].start_frame,
                doc.audio_clips[0].frame_count
            ),
            (10, 40)
        );
    }
    #[test]
    fn ease_expression_keeps_untrimmed_key_domain() {
        let keys = vec![
            Key {
                id: "a".into(),
                time: Rat::new(0, 1).unwrap().wire(),
                value: 0.0,
                interpolation: Interpolation::Ease,
            },
            Key {
                id: "b".into(),
                time: Rat::new(10, 1).unwrap().wire(),
                value: 1.0,
                interpolation: Interpolation::Linear,
            },
        ];
        let expression = curve_expression(Some(&keys), Property::Opacity, "T+3").unwrap();
        assert!(expression.contains("T+3"));
        assert!(expression.contains("10.000000000000"));
        assert!(expression.contains("3-2*"));
    }
    #[test]
    fn speed_audio_is_factored_into_supported_tempos() {
        assert_eq!(atempo(0.25), "atempo=0.5,atempo=0.500000000000");
        assert_eq!(atempo(4.0), "atempo=2,atempo=2.000000000000");
    }
}

#[cfg(test)]
mod pixel_tests {
    use super::*;
    #[tokio::test]
    async fn offcenter_zoom_uses_normalized_crop_overflow() {
        let asset:Asset=serde_json::from_value(serde_json::json!({"id":"asset","name":"gradient","deployment_id":null,"sha256":"","status":"ready","duration":{"n":"1","d":"1"},"width":160,"height":90,"fps":{"n":"24","d":"1"},"has_audio":false,"audio_stream_index":null,"origin_run_id":null,"error":null,"media_url":""})).unwrap();
        let clip:Clip=serde_json::from_value(serde_json::json!({"id":"clip","asset_id":"asset","source_start":{"n":"0","d":"1"},"frame_count":1,"speed":{"n":"1","d":"1"},"fit":"fit","curves":{"x":[{"id":"x","time":{"n":"0","d":"1"},"value":0.25,"interpolation":"linear"}],"zoom":[{"id":"z","time":{"n":"0","d":"1"},"value":2,"interpolation":"linear"}]},"captions":[]})).unwrap();
        let canvas = Canvas {
            width: 160,
            height: 90,
            fps: Rat::new(24, 1).unwrap().wire(),
        };
        let filter = finishing(&clip, &asset, &canvas).unwrap();
        let directory = tempfile::tempdir().unwrap();
        let script = directory.path().join("finishing.filter");
        tokio::fs::write(&script, filter).await.unwrap();
        let output = tokio::process::Command::new("ffmpeg")
            .args([
                "-hide_banner",
                "-loglevel",
                "error",
                "-f",
                "lavfi",
                "-i",
                "nullsrc=s=160x90:r=24,format=gbrp,geq=r='X/W*255':g=0:b=0",
                "-filter_script:v",
            ])
            .arg(script)
            .args([
                "-frames:v",
                "1",
                "-f",
                "rawvideo",
                "-pix_fmt",
                "rgb24",
                "pipe:1",
            ])
            .output()
            .await;
        if output
            .as_ref()
            .is_err_and(|e| e.kind() == std::io::ErrorKind::NotFound)
        {
            eprintln!("SKIP gradient proof: ffmpeg missing");
            return;
        }
        let output = output.unwrap();
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        let center = output.stdout[(45 * 160 + 80) * 3];
        assert!(
            (90..=102).contains(&center),
            "expected source x=60/160 (red96), got red{center}"
        );
    }
}

#[cfg(test)]
mod clock_tests {
    use super::*;
    async fn raw_clip(
        source: &std::path::Path,
        clip: &Clip,
        dir: &std::path::Path,
        label: &str,
    ) -> Vec<u8> {
        let script = dir.join(format!("{label}.filter"));
        tokio::fs::write(
            &script,
            format!(
                "{}[v]",
                video_clock(clip, Rat::new(24, 1).unwrap(), 0).unwrap()
            ),
        )
        .await
        .unwrap();
        let output = tokio::process::Command::new("ffmpeg")
            .args(["-hide_banner", "-loglevel", "error", "-i"])
            .arg(source)
            .arg("-filter_complex_script")
            .arg(script)
            .args(["-map", "[v]", "-frames:v"])
            .arg(clip.frame_count.to_string())
            .args(["-an", "-pix_fmt", "gray", "-f", "rawvideo", "pipe:1"])
            .output()
            .await
            .unwrap();
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        assert_eq!(output.stdout.len(), clip.frame_count as usize * 16 * 16);
        output.stdout
    }
    #[tokio::test]
    async fn mixed_fps_fractional_speed_split_keeps_source_sampling_phase() {
        let dir = tempfile::tempdir().unwrap();
        let source = dir.path().join("clock.mkv");
        let output = tokio::process::Command::new("ffmpeg")
            .args([
                "-hide_banner",
                "-loglevel",
                "error",
                "-y",
                "-f",
                "lavfi",
                "-i",
                "nullsrc=s=16x16:r=30:d=3,geq=lum='N*3':cb=128:cr=128",
                "-c:v",
                "ffv1",
            ])
            .arg(&source)
            .output()
            .await;
        if output
            .as_ref()
            .is_err_and(|e| e.kind() == std::io::ErrorKind::NotFound)
        {
            eprintln!("SKIP source-clock proof: ffmpeg missing");
            return;
        }
        let output = output.unwrap();
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        for (n, d) in [(1, 1), (3, 2), (4, 5)] {
            for origin in [Rat::new(0, 1).unwrap(), Rat::new(1, 13).unwrap()] {
                let original = Clip {
                    id: "whole".into(),
                    asset_id: "clock".into(),
                    source_start: origin.wire(),
                    frame_count: 24,
                    speed: Rat::new(n, d).unwrap().wire(),
                    fit: Fit::Fit,
                    muted: false,
                    curves: Default::default(),
                    captions: vec![],
                };
                let whole = raw_clip(&source, &original, dir.path(), "whole").await;
                for k in [1, 7, 13] {
                    let mut a = original.clone();
                    a.frame_count = k;
                    let mut b = original.clone();
                    b.frame_count = 24 - k;
                    b.source_start = origin
                        .add(
                            Rat::new(k as i128, 1)
                                .unwrap()
                                .div(Rat::new(24, 1).unwrap())
                                .unwrap()
                                .mul(original.speed.rat().unwrap())
                                .unwrap(),
                        )
                        .unwrap()
                        .wire();
                    let mut split = raw_clip(&source, &a, dir.path(), "a").await;
                    split.extend(raw_clip(&source, &b, dir.path(), "b").await);
                    assert_eq!(
                        split, whole,
                        "sampling changed at split{k}, speed{n}/{d}, origin{origin:?}"
                    );
                }
            }
        }
    }
}

#[cfg(test)]
mod framing_equivalence_tests {
    use super::*;
    async fn render(
        filter: String,
        root: &std::path::Path,
        label: &str,
        canvas: &Canvas,
    ) -> Vec<u8> {
        let script = root.join(format!("{label}.filter"));
        tokio::fs::write(&script, filter).await.unwrap();
        let output = tokio::process::Command::new("ffmpeg")
            .args([
                "-hide_banner",
                "-loglevel",
                "error",
                "-f",
                "lavfi",
                "-i",
                "nullsrc=s=160x90:r=24:d=0.25,format=gbrp,geq=r='X/W*200':g='Y/H*200':b=40",
                "-filter_script:v",
            ])
            .arg(script)
            .args([
                "-frames:v",
                "6",
                "-f",
                "rawvideo",
                "-pix_fmt",
                "rgb24",
                "pipe:1",
            ])
            .output()
            .await
            .unwrap();
        assert!(
            output.status.success(),
            "{}",
            String::from_utf8_lossy(&output.stderr)
        );
        assert_eq!(
            output.stdout.len(),
            canvas.width as usize * canvas.height as usize * 3 * 6
        );
        output.stdout
    }
    #[tokio::test]
    async fn framed_eased_source_curves_match_spatial_reference_with_pixel_tolerance() {
        if tokio::process::Command::new("ffmpeg")
            .arg("-version")
            .output()
            .await
            .as_ref()
            .is_err_and(|e| e.kind() == std::io::ErrorKind::NotFound)
        {
            eprintln!("SKIP framing equivalence: ffmpeg missing");
            return;
        }
        let root = tempfile::tempdir().unwrap();
        let asset:Asset=serde_json::from_value(serde_json::json!({"id":"asset","name":"gradient","deployment_id":null,"sha256":"","status":"ready","duration":{"n":"1","d":"1"},"width":160,"height":90,"fps":{"n":"24","d":"1"},"has_audio":false,"audio_stream_index":null,"origin_run_id":null,"error":null,"media_url":""})).unwrap();
        for (width, height) in [(80, 80), (96, 160)] {
            let canvas = Canvas {
                width,
                height,
                fps: Rat::new(24, 1).unwrap().wire(),
            };
            for fit in [Fit::Fit, Fit::Fill] {
                for origin in [Rat::new(1, 4).unwrap(), Rat::new(3, 4).unwrap()] {
                    let mut clip = Clip {
                        id: "clip".into(),
                        asset_id: "asset".into(),
                        source_start: origin.wire(),
                        frame_count: 6,
                        speed: Rat::new(3, 2).unwrap().wire(),
                        fit: fit.clone(),
                        muted: false,
                        curves: Default::default(),
                        captions: vec![],
                    };
                    for (property, a, b) in [
                        (Property::Zoom, 1.2, 4.0),
                        (Property::X, 0.1, 0.9),
                        (Property::Y, 0.85, 0.15),
                    ] {
                        clip.curves.insert(
                            property,
                            vec![
                                Key {
                                    id: "a".into(),
                                    time: Rat::new(0, 1).unwrap().wire(),
                                    value: a,
                                    interpolation: Interpolation::Ease,
                                },
                                Key {
                                    id: "b".into(),
                                    time: Rat::new(1, 1).unwrap().wire(),
                                    value: b,
                                    interpolation: Interpolation::Linear,
                                },
                            ],
                        );
                    }
                    if width == 80
                        && matches!(clip.fit, Fit::Fill)
                        && origin == Rat::new(3, 4).unwrap()
                    {
                        for (property, a, b) in [
                            (Property::Exposure, 0.3, 0.7),
                            (Property::Contrast, 0.8, 1.3),
                            (Property::Saturation, 1.4, 0.4),
                            (Property::Opacity, 0.9, 0.5),
                        ] {
                            clip.curves.insert(
                                property,
                                vec![
                                    Key {
                                        id: "color-a".into(),
                                        time: Rat::new(0, 1).unwrap().wire(),
                                        value: a,
                                        interpolation: Interpolation::Ease,
                                    },
                                    Key {
                                        id: "color-b".into(),
                                        time: Rat::new(1, 1).unwrap().wire(),
                                        value: b,
                                        interpolation: Interpolation::Linear,
                                    },
                                ],
                            );
                        }
                    }
                    let actual = render(
                        finishing(&clip, &asset, &canvas).unwrap(),
                        root.path(),
                        "fast",
                        &canvas,
                    )
                    .await;
                    let reference = render(
                        spatial_finishing(&clip, &asset, &canvas).unwrap(),
                        root.path(),
                        "reference",
                        &canvas,
                    )
                    .await;
                    let mut errors = actual
                        .iter()
                        .zip(&reference)
                        .map(|(a, b)| a.abs_diff(*b) as u32)
                        .collect::<Vec<_>>();
                    let mean = errors.iter().sum::<u32>() as f64 / errors.len() as f64;
                    errors.sort_unstable();
                    let p95 = errors[errors.len() * 95 / 100];
                    eprintln!(
                        "{width}x{height} {:?} origin{origin:?}: meanRGBerror{mean:.3},p95{p95}",
                        clip.fit
                    );
                    assert!(
                        mean < 5.0 && p95 <= 10,
                        "{:?} mean absolute RGBerror{mean:.3},p95{p95}",
                        clip.fit
                    );
                }
            }
        }
    }
}
