import { describe, expect, it, vi } from "vitest";
import {
  adjacentKey,
  applyTranscript,
  canonicalCues,
  changeCaptions,
  defaultDocument,
  deleteKey,
  fadeKeys,
  historyCommit,
  outputFrame,
  selectedKey,
} from "../../src/editor/model";
import {
  type Draft,
  copyProject,
  decodeRecovery,
  encodeRecovery,
  openProject,
} from "../../src/editor/session";
import { parseSubtitles } from "../../src/editor/subtitles";
import { compare, rational } from "../../src/editor/time";
import type { Asset, Clip, Cue, Project, Transcript } from "../../src/editor/types";

const cue = (id: string, start: number, end: number): Cue => ({
  id,
  start: rational(start),
  end: rational(end),
  text: id,
});
const clip = (): Clip => ({
  id: "clip",
  asset_id: "asset",
  source_start: rational(0),
  frame_count: 240,
  speed: rational(1),
  fit: "fit",
  curves: {},
  captions: [],
});
function document() {
  return { ...defaultDocument(), clips: [clip()] };
}
function present<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("Missing test fixture");
  return value;
}
const asset: Asset = {
  id: "asset",
  sha256: "sha",
  deployment_id: null,
  name: "test",
  status: "ready",
  duration: rational(10),
  width: 1280,
  height: 720,
  fps: rational(24),
  has_audio: true,
  audio_stream_index: 0,
  origin_run_id: null,
  error: null,
  media_url: "/media",
};
const project = (title: string, document = defaultDocument()): Project => ({
  id: "copy",
  title,
  document,
  revision: 1,
  deployment_id: null,
  created_at: "now",
  updated_at: "now",
});

describe("caption edit invariants", () => {
  it("sorts reverse-time additions and rejects add/import/time-edit overlap before committing", () => {
    let doc = document();
    doc = changeCaptions(doc, "clip", () => [cue("later", 5, 7)]);
    doc = changeCaptions(doc, "clip", (cues) => [...cues, cue("earlier", 0, 2)]);
    expect(present(doc.clips[0]).captions.map((value) => value.id)).toEqual(["earlier", "later"]);
    expect(() => changeCaptions(doc, "clip", (cues) => [...cues, cue("overlap", 1, 3)])).toThrow(
      "overlap",
    );
    expect(() =>
      changeCaptions(doc, "clip", (cues) =>
        cues.map((value) => (value.id === "earlier" ? { ...value, end: rational(6) } : value)),
      ),
    ).toThrow("overlap");
    expect(() =>
      parseSubtitles(
        "1\n00:00:00,000 --> 00:00:02,000\nFirst\n\n2\n00:00:01,000 --> 00:00:03,000\nSecond",
        present(doc.clips[0]),
        doc.canvas.fps,
      ),
    ).toThrow("overlap");
    expect(present(doc.clips[0]).captions.map((value) => value.id)).toEqual(["earlier", "later"]);
  });
  it("canonically orders partial transcript replacement and rejects overlapping segments", () => {
    const doc = document();
    present(doc.clips[0]).captions = [cue("corrected", 0, 8)];
    const transcript: Transcript = {
      target: {
        asset_id: asset.id,
        asset_sha256: asset.sha256,
        clip_id: "clip",
        project_revision: 1,
        source_start: rational(2),
        source_end: rational(4),
      },
      language: "en",
      model: "mock",
      segments: [{ start: rational(2), end: rational(4), text: "Replacement", words: [] }],
    };
    const result = applyTranscript(doc, transcript, asset, "clip", true);
    expect(present(result.clips[0]).captions.map((value) => [value.start.n, value.end.n])).toEqual([
      ["0", "2"],
      ["2", "4"],
      ["4", "8"],
    ]);
    expect(() =>
      applyTranscript(
        doc,
        {
          ...transcript,
          segments: [
            ...transcript.segments,
            { start: rational(3), end: rational(4), text: "Overlap", words: [] },
          ],
        },
        asset,
        "clip",
        true,
      ),
    ).toThrow("overlap");
  });
  it("permits exact adjacent cues after split/merge but rejects invalid timing", () => {
    expect(canonicalCues([cue("right", 2, 4), cue("left", 0, 2)]).map((value) => value.id)).toEqual(
      ["left", "right"],
    );
    expect(() => canonicalCues([cue("bad", 4, 2)])).toThrow("end after");
    expect(canonicalCues([cue("merged", 0, 4), cue("next", 5, 6)])).toHaveLength(2);
  });
});

describe("copy request races and draft recovery", () => {
  it("adopts copy identity while retaining edits/history made during a deferred request", async () => {
    const original: Draft = { title: "Original", document: document() };
    let latest = { epoch: 7, draft: original };
    let history = { past: [] as Draft[], present: original, future: [] as Draft[] };
    let active: Project | null = null;
    let resolve: (project: Project) => void = () => {
      throw new Error("Deferred request not created");
    };
    const request = new Promise<Project>((done) => {
      resolve = done;
    });
    const create = vi.fn(() => request);
    let cleanResult = true;
    const pending = copyProject(
      latest,
      create,
      () => latest,
      (result, draft, clean) => {
        active = result;
        latest = { ...latest, draft };
        history = { ...history, present: draft };
        cleanResult = clean;
      },
    );
    const edited = {
      title: "Renamed while copying",
      document: { ...original.document, clips: [{ ...clip(), frame_count: 72 }] },
    };
    latest = { ...latest, draft: edited };
    history = historyCommit(history, edited);
    expect(decodeRecovery(encodeRecovery(null, latest.draft))?.draft).toEqual(edited);
    resolve(project("Original copy", original.document));
    await pending;
    expect(create).toHaveBeenCalledWith("Original copy", original.document);
    expect(latest.draft).toEqual(edited);
    expect(history.past).toEqual([original]);
    expect(cleanResult).toBe(false);
    const recovered = decodeRecovery(encodeRecovery(active, latest.draft));
    expect(recovered?.project?.id).toBe("copy");
    expect(recovered?.draft).toEqual(edited);
  });
  it("ignores a completed copy after another project is opened", async () => {
    const original = { epoch: 1, draft: { title: "Original", document: document() } };
    let latest = original;
    let resolve: (project: Project) => void = () => undefined;
    const request = new Promise<Project>((done) => {
      resolve = done;
    });
    const adopt = vi.fn();
    const pending = copyProject(
      original,
      () => request,
      () => latest,
      adopt,
    );
    latest = { epoch: 2, draft: { title: "Other project", document: defaultDocument() } };
    resolve(project("Original copy"));
    await pending;
    expect(adopt).not.toHaveBeenCalled();
    expect(latest.draft.title).toBe("Other project");
  });
  it("marks an unchanged copy clean and leaves failed copy drafts recoverable", async () => {
    const state = { epoch: 3, draft: { title: "Original", document: document() } };
    const adopt = vi.fn();
    const result = project("Original copy", state.draft.document);
    await copyProject(
      state,
      async () => result,
      () => state,
      adopt,
    );
    expect(adopt).toHaveBeenCalledWith(
      result,
      { title: "Original copy", document: result.document },
      true,
    );
    await expect(
      copyProject(
        state,
        async () => {
          throw new Error("Offline");
        },
        () => state,
        adopt,
      ),
    ).rejects.toThrow("Offline");
    expect(decodeRecovery(encodeRecovery(null, state.draft))?.draft).toEqual(state.draft);
  });
});

describe("delayed project opening", () => {
  it("retains edits and recovery when a delayed load finishes after the draft changed", async () => {
    const original = { epoch: 1, request: 1, draft: { title: "Original", document: document() } };
    let latest = original;
    let resolve: (project: Project) => void = () => undefined;
    const load = new Promise<Project>((done) => {
      resolve = done;
    });
    const adopt = vi.fn();
    const pending = openProject(
      original,
      () => latest,
      () => load,
      adopt,
    );
    latest = {
      ...latest,
      draft: {
        title: "Edited during load",
        document: { ...latest.draft.document, clips: [{ ...clip(), frame_count: 48 }] },
      },
    };
    resolve(project("Other"));
    expect(await pending).toBe("changed");
    expect(adopt).not.toHaveBeenCalled();
    expect(decodeRecovery(encodeRecovery(null, latest.draft))?.draft.title).toBe(
      "Edited during load",
    );
  });
  it("guards edits made while Save and open is still saving", async () => {
    const original = { epoch: 2, request: 3, draft: { title: "Original", document: document() } };
    let latest = original;
    let resolve: () => void = () => undefined;
    const saving = new Promise<void>((done) => {
      resolve = done;
    });
    const adopt = vi.fn();
    const load = vi.fn(async () => project("Other"));
    const pending = openProject(
      original,
      () => latest,
      load,
      adopt,
      () => saving,
    );
    latest = { ...latest, draft: { ...original.draft, title: "Typed during save" } };
    resolve();
    expect(await pending).toBe("changed");
    expect(load).not.toHaveBeenCalled();
    expect(adopt).not.toHaveBeenCalled();
    expect(latest.draft.title).toBe("Typed during save");
  });
  it("ignores superseded/cancelled loads and adopts an unchanged load once", async () => {
    const original = { epoch: 5, request: 9, draft: { title: "Original", document: document() } };
    let latest = original;
    let resolve: (project: Project) => void = () => undefined;
    const loading = new Promise<Project>((done) => {
      resolve = done;
    });
    const adopt = vi.fn();
    const pending = openProject(
      original,
      () => latest,
      () => loading,
      adopt,
    );
    latest = { ...latest, request: 10 };
    resolve(project("Old request"));
    expect(await pending).toBe("superseded");
    expect(adopt).not.toHaveBeenCalled();
    const loaded = project("Current request");
    expect(
      await openProject(
        latest,
        () => latest,
        async () => loaded,
        adopt,
      ),
    ).toBe("opened");
    expect(adopt).toHaveBeenCalledOnce();
    expect(adopt).toHaveBeenCalledWith(loaded);
  });
});

describe("subtitle import timing selection", () => {
  it("defaults to original source time for trimmed clips and supports clip-local offsets", () => {
    const item = { ...clip(), source_start: rational(10), frame_count: 240 };
    const source = parseSubtitles(
      "1\n00:00:10,000 --> 00:00:11,000\nOriginal times",
      item,
      rational(24),
    );
    expect(source[0]?.start).toEqual(rational(10));
    expect(source[0]?.end).toEqual(rational(11));
    const local = parseSubtitles(
      "1\n00:00:00,000 --> 00:00:01,000\nOffset",
      item,
      rational(24),
      "clip_local",
    );
    expect(local[0]?.start).toEqual(rational(10));
    expect(local[0]?.end).toEqual(rational(11));
    const faster = parseSubtitles(
      "1\n00:00:00,000 --> 00:00:01,000\nSpeed",
      { ...item, speed: rational(2) },
      rational(24),
      "clip_local",
    );
    expect(faster[0]?.start).toEqual(rational(10));
    expect(faster[0]?.end).toEqual(rational(12));
    expect(item.captions).toEqual([]);
  });
});

describe("source key selection and short fades", () => {
  it("generates unique ordered fade keys for every short frame count", () => {
    for (let frames = 3; frames <= 65; frames++) {
      const keys = fadeKeys({ ...clip(), frame_count: frames }, rational(24));
      expect(keys.length).toBeGreaterThanOrEqual(3);
      for (let index = 1; index < keys.length; index++)
        expect(compare(present(keys[index - 1]).time, present(keys[index]).time)).toBe(-1);
      expect(keys[0]?.value).toBe(0);
      expect(keys.at(-1)?.value).toBe(0);
      expect(new Set(keys.map((key) => `${key.time.n}/${key.time.d}`)).size).toBe(keys.length);
    }
  });
  it("navigates and deletes distinct off-grid keys by identity after a 2x retime", () => {
    let doc = document();
    const item = present(doc.clips[0]);
    item.speed = rational(2);
    item.frame_count = 120;
    item.curves.zoom = [1, 2, 3].map((frame) => ({
      id: `k${frame}`,
      time: rational(frame, 24),
      value: 1 + frame / 10,
      interpolation: "linear",
    }));
    const keys = item.curves.zoom;
    const first = present(keys[0]);
    expect(outputFrame(item, first.time, doc.canvas.fps)).toBe(0);
    const playhead = rational(0);
    expect(selectedKey(keys, first.id, playhead)?.id).toBe("k1");
    const next = adjacentKey(keys, first.id, playhead, 1);
    expect(next?.id).toBe("k2");
    expect(adjacentKey(keys, present(next).id, rational(1, 12), 1)?.id).toBe("k3");
    doc = deleteKey(doc, item.id, "zoom", first.id);
    expect(present(doc.clips[0]).curves.zoom?.map((key) => key.id)).toEqual(["k2", "k3"]);
  });
});
