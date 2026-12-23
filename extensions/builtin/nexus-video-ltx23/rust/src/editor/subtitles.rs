use super::{types::*, Error, Result};
#[derive(Clone, Debug)]
pub(crate) struct TimedCue {
    pub start: f64,
    pub end: f64,
    pub text: String,
}
pub(crate) fn mapped_cues(document: &Document) -> Result<Vec<TimedCue>> {
    let fps = document.canvas.fps.rat()?;
    let mut output = vec![];
    let mut frame = 0_u64;
    for clip in &document.clips {
        let start = clip.source_start.rat()?;
        let end = clip.source_end(fps)?;
        let speed = clip.speed.rat()?;
        let offset = Rat::new(frame as i128, 1)?.div(fps)?;
        for cue in &clip.captions {
            let mut a = cue.start.rat()?;
            let mut b = cue.end.rat()?;
            if a.cmp(start)? == std::cmp::Ordering::Less {
                a = start;
            }
            if b.cmp(end)? == std::cmp::Ordering::Greater {
                b = end;
            }
            if b.cmp(a)? == std::cmp::Ordering::Greater {
                output.push(TimedCue {
                    start: offset.add(a.sub(start)?.div(speed)?)?.f(),
                    end: offset.add(b.sub(start)?.div(speed)?)?.f(),
                    text: cue.text.clone(),
                });
            }
        }
        frame += clip.frame_count;
    }
    Ok(output)
}
fn timestamp(seconds: f64, vtt: bool) -> String {
    let ms = (seconds * 1000.0).round().max(0.0) as u64;
    format!(
        "{:02}:{:02}:{:02}{}{:03}",
        ms / 3_600_000,
        (ms / 60_000) % 60,
        (ms / 1000) % 60,
        if vtt { '.' } else { ',' },
        ms % 1000
    )
}
pub(crate) fn sidecar(cues: &[TimedCue], vtt: bool) -> String {
    let mut text = if vtt {
        "WEBVTT\n\n".into()
    } else {
        String::new()
    };
    for (index, cue) in cues.iter().enumerate() {
        if !vtt {
            text.push_str(&format!("{}\n", index + 1));
        }
        text.push_str(&format!(
            "{} --> {}\n{}\n\n",
            timestamp(cue.start, vtt),
            timestamp(cue.end, vtt),
            cue.text
        ));
    }
    text
}
fn ass_time(seconds: f64) -> String {
    let cs = (seconds * 100.0).round().max(0.0) as u64;
    format!(
        "{}:{:02}:{:02}.{:02}",
        cs / 360_000,
        (cs / 6000) % 60,
        (cs / 100) % 60,
        cs % 100
    )
}
pub(crate) fn ass(document: &Document, cues: &[TimedCue]) -> Result<String> {
    let font = ttf_parser::Face::parse(crate::editor_font::FONT_BYTES, 0)
        .map_err(|_| Error::unavailable("Bundled caption font is invalid"))?;
    for cue in cues {
        for c in cue.text.chars().filter(|c| !c.is_whitespace()) {
            if font.glyph_index(c).is_none() {
                return Err(Error::invalid(format!("Bundled caption font does not cover U+{:04X}; export sidecars or choose supported text",c as u32)));
            }
        }
    }
    let style = &document.caption_style;
    let color = format!(
        "&H00{}{}{}",
        &style.color[5..7],
        &style.color[3..5],
        &style.color[1..3]
    );
    let alignment = match style.position {
        Position::Bottom => 2,
        Position::Center => 5,
        Position::Top => 8,
    };
    let outline = if style.outline { 2 } else { 0 };
    let border = if style.background { 3 } else { 1 };
    let mut out=format!("[Script Info]\nScriptType: v4.00+\nPlayResX: {}\nPlayResY: {}\nWrapStyle: 0\nScaledBorderAndShadow: yes\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Default,{}, {},{},&H000000FF,&H00000000,&H90000000,0,0,0,0,100,100,0,0,{border},{outline},0,{alignment},48,48,36,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n",document.canvas.width,document.canvas.height,crate::editor_font::FONT_NAME,style.size,color);
    for cue in cues {
        let escaped = cue
            .text
            .replace('\\', "\\\u{2060}")
            .replace('{', "\\{")
            .replace('}', "\\}")
            .replace('\n', "\\N");
        out.push_str(&format!(
            "Dialogue: 0,{},{},Default,,0,0,0,,{}\n",
            ass_time(cue.start),
            ass_time(cue.end),
            escaped
        ));
    }
    Ok(out)
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn sidecars_keep_unicode_and_plain_metacharacters() {
        let cues = vec![TimedCue {
            start: 0.125,
            end: 2.5,
            text: "Здравей <b>plain</b> {\\pos(1,2)}\nsecond".into(),
        }];
        assert!(sidecar(&cues, false).contains("00:00:00,125 --> 00:00:02,500"));
        assert!(sidecar(&cues, true).starts_with("WEBVTT\n"));
        assert!(sidecar(&cues, true).contains(&cues[0].text));
    }
}
