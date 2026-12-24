# Emotion TTS storyboard: lines and takes

**Goal:** Every storyboard line has its own identity. Casts follow their words, finished lines stay on
the board, Generate renders only what changed, and each line keeps its takes.

**Scope:** `extensions/builtin/emotion-tts` only. No host code, no new packages.

## Why

| Problem today | Cause | Evidence |
|---|---|---|
| Typing a word near the top moves casts onto other words | A cast stores word positions (`p0s5`) | Tested |
| Deleting text silently deletes casts, on every keystroke | Casts whose positions vanish are dropped | Read |
| A cast across two paragraphs is sent as `red.Kael` | Words are joined without the paragraph break | Tested |
| Finished lines leave the board | `recipe.view.tsx` removes produced jobs | Read |
| Retaking one line changes its reading by accident | Seed = 42 + the line's place in the run | Read |
| The seed setting does nothing | It edits `generation.seed`; the back end overwrites it with `base_seed` | Read |
| Generate with nothing cast speaks the Quick script | The run falls back to `script` | Read |

## Decisions

1. **A line is a character range in the story text**, not a list of word ids. Text is sliced from the
   story, so paragraph breaks survive and the quadratic lookups go away.
2. **Casts move in one place:** the story text setter in `recipe.view.tsx`. Story mode edits the same
   text while the storyboard is unmounted, so the storyboard component cannot own this.
3. **A line that loses its text is detached, never deleted.** It re-attaches when the text returns
   (select all, delete, paste) or the user removes it.
4. **The server stores takes; the browser decides whether one is current.** Rendering sends the line id
   and the inputs used. The server keeps both and returns them unread. Takes therefore survive reloads
   and follow the user to another device.
5. **A take is current when text and inputs match.** Inputs: voice audio refs, resolved emotion and
   intensity, generation settings without the seed, speed, output format, model family. App and model
   updates do not outdate takes.
6. **Each line owns a random seed.** A retake draws a new one. The seed setting keeps governing the
   other modes and is wired up for real; its default of 42 gives the same result as today.
7. **The scene gets its own export.** A run now holds only changed lines, so its ZIP is no longer the
   scene. Download and "Use as video narration" must use the new scene export.

Out of scope: pauses between lines, whole-scene playback, replacing the carousel, automatic casting,
microphone direction, linking a line to a character instead of a voice.

## Contracts

```ts
type LineAnchor =
  | { kind: "placed"; start: number; end: number }
  | { kind: "detached"; text: string };

interface Line {
  id: string;
  anchor: LineAnchor;
  voiceId: string;
  emotion: string;
  seed: number;
  keptTakeId: string | null;
}

interface Take {
  utteranceId: string;
  lineId: string;
  text: string;
  seed: number;
  inputs: string;
  durationMs: number | null;
  finishedAt: number;
}

type LineState = "new" | "changed" | "ready" | "rendering" | "failed";
```

**Playing take:** the kept take if current, else the newest current take, else the newest outdated take,
marked as changed. "Keep" pins a take; a retake adds one and never replaces a pinned one.

| Endpoint | Change |
|---|---|
| `POST /deployments/{id}/runs` | `prebuiltSegments[]` gains optional `line_id`, `seed`, `inputs`. Absent = today's behaviour. |
| `GET /deployments/{id}/takes` | New. Completed takes that still have audio, newest first, at most 100 per line. |
| `POST /deployments/{id}/scene-exports` | New. `{ utteranceIds }` in script order returns `{ exportId }` for the existing download route. |

Limits: `line_id` 64 characters, `inputs` 64 KB, `seed` 0 to 2^31-1, 4,998 ids per export (the video importer
takes 5,000 files, two of which are the manifest and index). Ids from another deployment return 404, a take
whose file is gone 409. Deleting an artifact also removes the take.

**Storage, migration 027:** add `line_id` and `line_inputs_json` to utterances, with an index on `line_id`.
Start filling the existing `resolved_seed` column, which is always NULL today.

**Saved recipes:** write `lines`; read old `castJobs` when `lines` is absent and convert them using the story
text saved beside them. One-way: an older build will not see casts saved by this one.

## How a cast follows an edit

The new text is compared word by word (Myers diff) with the last text in which every line was whole, never with
the previous keystroke. Half-typed words therefore decide nothing, and undo is exact. A first version tracked
character ranges per keystroke; review showed it absorbing words typed before a line, so it was replaced.

| The edit is | The line |
|---|---|
| before or after it | stays on its words |
| inside it | takes the new words; its state becomes "changed" |
| over one end, with words outside the line | keeps the words that survive |
| over all of it, with words outside the line | detaches and keeps its words |

- An edit is finished when every line is whole again, a lost line returns, or the next change is somewhere else.
  Earlier states are kept (up to 500), so undo restores lines exactly.
- Known limit: after a whole line is rewritten, text typed directly beside it in the same go still joins the line.
- Changed spellings count as the same word; repeated words are read the way that disturbs the fewest lines.
- A detached line returns when its exact words are written again, but only if they appear exactly as often as
  there are such lines. Otherwise the user casts them again, which revives the same line with its takes.

## Tasks

Stage A is web-only, fixes the data bug and can ship alone. Finished lines still leave the board until
Stage B, because without takes they would all render again. Until then recasting still issues a new line id,
so a render already running cannot remove the line that was just changed.

| Id | Outcome | After | Writes |
|---|---|---|---|
| A1 | Pure line module: words, ranges, edit tracking, conversion of old casts | – | `web/src/views/recipe/lib/lines.ts` + test |
| A2 | Lines wired into draft, recipe view and storyboard; voice colour by creation order; empty storyboard blocks Generate | A1 | `recipe_draft.ts`, `recipe.view.tsx`, `script_section.tsx`, `storyboard/*`, related tests |
| B1 | Line id, inputs and seed stored; takes endpoint | – | migration 027, `lib.rs`, `prepare.rs`, `run_loop.rs`, `utterances_repo.rs`, `repo_traits.rs`, `router/takes.rs`, `router/mod.rs`, tests |
| B2 | Scene export endpoint | B1 | `dispatcher/scene_export.rs`, `dispatcher/mod.rs`, `router/scene_exports.rs`, `router/mod.rs`, tests |
| B3 | Pure take rules: inputs, current or not, which lines to render, split across workers by text length | A1 | `lib/line_takes.ts`, `services/takes_client.ts` + tests |
| B4 | Run panel renders only new and changed lines, reloads takes when done, exports the scene; seed setting wired | A2, B2, B3 | `run_panel*.ts(x)`, `run_tracker.ts`, `run_session.ts`, `run_record.ts`, `recipe.view.tsx`, tests |
| B5 | Cards keep their place and show state, takes, Retake, 3 takes, Keep; card moves to its own file | B4 | `storyboard/*` + tests |
| B6 | Bundle rebuilt, checked in the running app, docs updated | B5 | `web/dist/`, `README.md` |

A1 and B1 can run together, then A2, B2 and B3. The rest is sequential. `storyboard.tsx` is 1,047 lines, over
the 800 limit, hence the split in B5.

## Acceptance

**Stage A**
- Every row of the edit table has a test, plus the random-edit check.
- A saved recipe with old casts opens with the same words cast to the same voices and emotions.
- Editing in Story mode, then returning to Storyboard, keeps casts on their words.
- A cast across two paragraphs is sent with the paragraph break.
- Removing a cast offers Undo.
- Uploading a voice does not change other voices' colours. Deleting an older voice still can.

**Stage B**
- Ten lines rendered, one edited: Generate sends exactly one segment and says so on the button.
- Undoing that edit makes the old take current again, with nothing to render.
- Three takes send three segments with three different seeds; the pinned take survives a reload.
- Editing a line while it renders keeps the result as an outdated take and leaves the line "changed".
- With several workers, the scene export still holds every line once, in script order.
- The video editor imports that export without changes on its side.
- A run without the new fields behaves as before, including resume.
- Seed "random" gives different seeds between runs; "fixed" 42 gives the same seeds as today.

**Must not happen:** weakened or deleted tests without a replacement for the same behaviour, new
dependencies, changes outside the listed files, storyboard names in host code.

## Checks

```bash
# Install the web packages first in a fresh worktree; both just recipes need them.
just web-verify extensions/builtin/emotion-tts/web
cargo test -p emotion-tts-extension
just ext-build emotion-tts
just dist-check      # after the rebuilt bundle is committed
```

A final listening check needs a GPU: render, edit one line, render again, export, import into the video editor.

## Risks

| Risk | Handling |
|---|---|
| Existing casts lost on upgrade | Conversion tested on real saved recipes before A2 merges |
| A setting that affects sound is missing from the inputs, so a stale take looks current | One function builds both the request and the inputs; "Render all" stays available |
| Users relied on the board emptying after a run (added on purpose in June) | Finished cards read "Ready" and cost nothing to leave |
| Many retakes fill the disk | Takes appear in Artifacts and are deleted there, as today |
