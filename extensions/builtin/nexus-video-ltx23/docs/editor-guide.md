# Your first LTX edit

Open the LTX extension and choose **Edit**, beside **Generate** and **Legacy**. Each workspace keeps its draft when you switch tabs. Manual editing, keyframes and subtitle files do not require model inference.

## Start with a source

1. Enter a **Project title**. The default canvas is 1280 × 720 at 24 FPS; set **Width**, **Height** and **FPS (n/d)** before assembling clips.
2. Under **Library → Import video or audio**, choose SDR MP4, MOV or WebM files. Wait for preparation, then choose **Add to timeline** for each video source you want.
3. To use generated footage, choose **Edit clip** on a completed render, or enter its run ID under **Completed generation run** and choose **Import generation**. This copies the final MP4 and adds it to the timeline once ready. The original render stays intact.

Uploads use 4 MiB chunks. **Pause upload**, then choose the same file again to resume; the same action retries failed preparation. The enforced per-file upper bound is 2 GiB, but maximum-size transfer has not been stress-tested.

## Cut and arrange

- Click a timeline clip to select it and seek to its start. Scrub the ruler, use the **Frame** field, or step with the preview arrows.
- In **Clip**, enter **Source in (seconds)** plus either **Output frames** or **Source out (exclusive seconds)**, then choose **Apply trim**. Source times accept decimals or exact fractions such as `1/3`.
- Move the playhead inside the selected clip and choose **Split at playhead**. Drag clips to reorder, or use **Move earlier** and **Move later** in **Clip**.
- Use the timeline's duplicate, delete, **Undo** and **Redo** controls, or focus a shortcut surface as described below.
- Set **Speed (0.25–4×)** for constant playback speed. This changes output duration, rounded down to complete frames, while retaining the source in point. Original audio follows trim and speed; server renders preserve pitch.
- Choose **Fit with black canvas** or **Fill and crop** under **Canvas fit**.

The timeline has one video lane with each clip's original audio attached. **Mute original audio** in the clip inspector silences it in playback and export. Changing canvas FPS preserves clip frame counts and therefore changes output duration; saving checks that the resulting clips stay inside their sources.

## Add and cut sound

1. Import MP3, WAV, M4A, FLAC or Ogg through the library. Add video to the timeline first, then move the playhead where the sound should start.
2. Choose **Add sound at playhead** on a ready audio source, or on a video source with audio. Each sound appears in a separate lane below captions. Sounds can overlap.
3. Select a sound to open its inspector. Set **Timeline start (seconds)**, **Source in (seconds)** and either **Output frames** or **Source out (exclusive seconds)**, then choose **Apply trim**. **Use playhead** fills the timeline-start field; choose **Apply trim** to commit it.
4. Move the playhead inside that sound and choose **Split at playhead**, or focus its timeline button and press **S**. Duplicate and Delete target the selected sound; Undo and Redo include these edits.
5. **Mute sound** silences only that sound. **Go to sound** seeks to its start within the video.

Sounds play at normal speed and mix with unmuted original video audio in interactive playback, rendered previews and MP4 exports. Video defines the duration: sounds stay at fixed timeline positions when videos reorder; any portion outside the video is silent. Removing video retains the sounds for further editing. Up to 32 sound clips are supported. Save/recovery includes sound placement, cuts and mute state. Switching away from Edit pauses playback.

## Add narration

1. When a finished speech run is offered for video narration, Edit shows **Narration ready: …**. Choose **Import**. The offer stays after a page refresh until the import succeeds or you choose **Dismiss**.
2. If you have a narration ZIP file, choose it under **Import narration bundle (.zip)** instead.
3. The narration becomes one sound, placed after earlier narration or at the start. Its captions appear in their own lane. One **Undo** removes the sound and its captions.

If some passages of the run did not finish, the completed ones are imported and Edit tells you how many were skipped. **Add narration with captions** in the library adds a prepared narration again.

Long passages are split into captions of about two lines. The time is shared by text length, so a split inside a passage is an estimate. Edit text and times, delete captions, or clear **Show narration captions** in the **Narration captions** panel: select the narration sound, or open a clip's **Captions** tab. These captions use timeline time and do not follow the sound if you move or trim it.

The video sets the duration. If you see **Narration is … s longer than the video**, add video or trim the narration; the export stops where the video ends.

## Keyboard editing

Open **Shortcuts** in the toolbar for the command reference. Click the preview, timeline background or ruler, or reach them with Tab, to focus a keyboard surface. Timeline clip buttons also accept editing commands; Space and Enter keep their native clip-selection behavior.

| Keys | Action |
|---|---|
| Ctrl/Cmd+S | Save the committed document |
| Ctrl/Cmd+Z | Undo |
| Ctrl/Cmd+Shift+Z or Ctrl+Y | Redo |
| Space | Play/pause from the timeline, ruler or preview; restart at the end |
| Left / Right | Previous / next frame |
| Shift+Left / Shift+Right | Back / forward ten frames |
| Home / End | First / last frame |
| S | Split inside the selected clip at the playhead |
| Ctrl/Cmd+D | Duplicate selected clip |
| Delete | Delete selected clip; Undo restores it |

Button tooltips show their keys. Commands are scoped to these focused surfaces; ordinary buttons, fields, caption text, sliders and native media controls retain their usual keys. Leave a field or choose **Apply trim** to commit its draft before saving from a shortcut surface. Commands pause while an open-project/recovery decision is pending. Holding a navigation key repeats seeking; holding an edit key does not repeat edits.

## Add finishing keyframes

1. Select a clip and open **Finishing**.
2. Choose **Property**: horizontal/vertical framing, zoom, exposure, contrast, saturation or opacity.
3. Move to the desired frame, set **Interpolation to next key**, then adjust the value. Committing a value creates or updates a key; the add/key button does the same.
4. Move to another frame and set a second value. **Hold** keeps the earlier value until the next key; **Linear** and **Ease in/out** transition between keys.
5. Select a key chip or use previous/next key to revisit it. **Delete key**, **Reset property** and **Fade in and out** provide quick adjustments; the fade action replaces the opacity curve.

Keys belong to original source time. Trimming and splitting retain the curve, including keys outside the visible interval; changing speed changes how quickly it plays. A selected key between output frames is edited at its exact source time.

## Add captions

Select a clip and open **Captions**. These options produce editable cues; they do not alter the source video.

- **Manual:** choose **Add at playhead**, edit text, then leave the text field to commit. **Caption start** and **Caption end** use clip-local output seconds. Use each cue's controls to seek, split at the playhead, merge with the next cue or delete. Captions cannot overlap.
- **Subtitle files:** choose **Original source times** when the SRT/VTT timestamps refer to the untrimmed footage; this is the default. Choose **Clip-local output times** for subtitles starting at this clip's in point and timed at its current speed. Import a file, review the mapped source seconds, then choose **Apply subtitle import**. Only cues overlapping the clip are retained. The optional replacement checkbox replaces this clip's captions; otherwise cues are added and overlaps are rejected. If the clip's trim, speed or FPS changes during review, import again.
- **Automatic:** check **Automatic captions** for this host's setup state. **Set up CPU captions** explicitly downloads the separate pinned Whisper small model and dependencies; opening Edit does not install or transcribe. Once **ready**, an audio-bearing source enables **Transcribe selected clip**. Leave **Speech language** empty for detection, or enter a language code. Transcription starts only when you choose that action.

The local Windows host's CPU caption setup was verified ready on 2026-10-16. No real transcription test was run; recognition accuracy and speed remain unverified. Other hosts require their own setup. Caption dependencies are isolated from the LTX generation environment.

After an automatic job completes, choose **Review transcript** in **Media jobs**, inspect the text and choose a **Destination clip** before **Apply transcript**. Applying creates an editable copy; it never silently replaces the draft. If captions already exist in that interval, review the replacement option. After a split, choose the surviving clip covering the desired source interval.

**Caption style** sets the project-wide size, color, position, outline and background. **Export SRT** and **Export VTT** export the current whole timeline, accounting for trim, order and speed.

## Save and recover

Edits autosave after a short pause; **Save** saves immediately. Check for **Saved · r…** before leaving. A local browser draft is retained for recovery when storage is available; it is separate from the saved server revision. After a refresh, the same project opens with its unsaved edits, and server jobs reappear in **Media jobs**. Each browser tab keeps its own draft. The selection, playhead and undo history start fresh. If a refresh interrupts an upload, import the same source again to continue it.

**New** and **Open project…** let you switch projects. If changes remain, choose **Save and open**, **Discard local changes and open**, or **Keep editing**. On a save error, use **Retry save**. A revision conflict preserves the local draft: **Save as copy** retains it as another project, while **Reload server revision** opens the guarded replacement flow.

## Review and export

Interactive playback approximates finishing. For final color, framing and captions, choose **Render preview**: it saves a revision and renders up to five seconds from the current playhead using the export engine.

Set **Burn captions** before rendering; it starts checked. Checked captions become permanent MP4 pixels. Uncheck it for an unburned video with separate subtitles. Choose **Export MP4** for the full timeline. Completed jobs in **Media jobs** provide **Watch preview** / **Watch export** and downloads for `output.mp4`, `captions.srt` and `captions.vtt`; sidecars are supplied with either burn setting.

Jobs render the saved revision captured when started, so later edits do not change that result. Server jobs continue when you switch tabs; use **Cancel** on queued or running work when needed.

## Current limits

Media preparation and rendering require the host's CPU FFmpeg/ffprobe tools. HDR editing, compositing lanes, variable speed ramps, per-sound volume automation and audio-only exports are deferred. Projects allow up to 60 minutes, 1,000 video clips, 32 sound clips, 10,000 keys and 10,000 cues; subtitle imports are limited to 2 MiB. One heavy editor job runs at a time, with up to eight queued. These enforced bounds are not performance guarantees.
