import { describe, expect, it, vi } from "vitest";
import { EditorError } from "../../src/editor/api";
import { defaultDocument } from "../../src/editor/model";
import { randomId } from "../../src/editor/random_id";
import { RecoveryStore } from "../../src/editor/recovery_store";
import { type Draft, type Recovery, hasSameContent, saveDraft } from "../../src/editor/session";
import type { EditorDocument, Project } from "../../src/editor/types";
import { MemoryStorage } from "./editor-memory-storage";

const DAY_MS = 24 * 60 * 60 * 1000;
const project = (id: string, revision = 1): Project => ({
  id,
  title: id,
  document: defaultDocument(),
  revision,
  deployment_id: null,
  created_at: "now",
  updated_at: "now",
});
const recovery = (title: string, dirty = true, saved: Project | null = null): Recovery => ({
  project: saved,
  draft: { title, document: defaultDocument() },
  dirty,
});
function browser() {
  const local = new MemoryStorage();
  let clock = 1000;
  let nextId = 0;
  const open = (session: MemoryStorage, scope = "one") =>
    new RecoveryStore(
      scope,
      local,
      session,
      () => `id-${++nextId}`,
      () => ++clock,
    );
  const advance = (milliseconds: number) => {
    clock += milliseconds;
  };
  return { local, open, advance };
}
function duplicate(session: MemoryStorage): MemoryStorage {
  const copy = new MemoryStorage();
  for (let index = 0; index < session.length; index++) {
    const key = session.key(index) ?? "";
    copy.setItem(key, session.getItem(key) ?? "");
  }
  return copy;
}

describe("draft recovery after refresh", () => {
  it("restores the open project and remembers whether the draft was saved", () => {
    const { open } = browser();
    const tab = new MemoryStorage();
    const store = open(tab);
    expect(store.load()).toBeNull();
    store.write(recovery("Edited", true, project("p", 3)));
    const afterEdit = open(tab).load();
    expect([afterEdit?.draft.title, afterEdit?.dirty, afterEdit?.project?.revision]).toEqual([
      "Edited",
      true,
      3,
    ]);
    store.write(recovery("Edited", false, project("p", 4)));
    expect(open(tab).load()?.dirty).toBe(false);
  });
  it("keeps deployments separate", () => {
    const { open } = browser();
    const tab = new MemoryStorage();
    open(tab, "one").write(recovery("One"));
    expect(open(tab, "two").load()).toBeNull();
    expect(open(tab, "one").load()?.draft.title).toBe("One");
  });
  it("keeps the drafts of two tabs apart", () => {
    const { open } = browser();
    const tabA = new MemoryStorage();
    const tabB = new MemoryStorage();
    const storeA = open(tabA);
    storeA.write(recovery("Unsaved in A"));
    const storeB = open(tabB);
    storeB.load();
    storeB.write(recovery("Unsaved in B"));
    storeA.write(recovery("Unsaved in A"));
    storeB.write(recovery("Unsaved in B, later"));
    expect(open(tabA).load()?.draft.title).toBe("Unsaved in A");
    expect(open(tabB).load()?.draft.title).toBe("Unsaved in B, later");
  });
  it("gives a duplicated tab its own record", () => {
    const { open } = browser();
    const tabA = new MemoryStorage();
    const storeA = open(tabA);
    storeA.write(recovery("Original"));
    const tabB = duplicate(tabA);
    const storeB = open(tabB);
    expect(storeB.load()?.draft.title).toBe("Original");
    storeB.write(recovery("Duplicate"));
    storeA.write(recovery("Original, later"));
    expect(open(tabA).load()?.draft.title).toBe("Original, later");
    expect(open(tabB).load()?.draft.title).toBe("Duplicate");
  });
  it("adopts the latest record after a browser restart without leaving copies", () => {
    const { local, open } = browser();
    open(new MemoryStorage()).write(recovery("Older"));
    open(new MemoryStorage()).write(recovery("Newer"));
    const restarted = new MemoryStorage();
    expect(open(restarted).load()?.draft.title).toBe("Newer");
    expect(open(restarted).load()?.draft.title).toBe("Newer");
    expect(local.length).toBe(2);
  });
  it("migrates the previous record and treats it as unsaved", () => {
    const { local, open } = browser();
    const legacy = { project: project("p"), draft: recovery("Legacy").draft };
    local.setItem("ltx-editor-draft-v1:one", JSON.stringify(legacy));
    const restored = open(new MemoryStorage()).load();
    expect([restored?.draft.title, restored?.dirty]).toEqual(["Legacy", true]);
    expect(local.getItem("ltx-editor-draft-v1:one")).toBeNull();
  });
  it("drops abandoned records after a month and ignores damaged ones", () => {
    const { local, open, advance } = browser();
    open(new MemoryStorage()).write(recovery("Old"));
    advance(31 * DAY_MS);
    local.setItem("ltx-editor-draft-v2:one:broken", "owner\n9999999999999\n{");
    expect(open(new MemoryStorage()).load()).toBeNull();
  });
});

describe("saving around a refresh or a second tab", () => {
  const draft: Draft = { title: "Edit", document: defaultDocument() };
  const conflict = new EditorError("Project changed", 409, "conflict");
  function api(server: Project, failure: Error) {
    return {
      create: vi.fn(async () => server),
      save: vi.fn(async () => {
        throw failure;
      }),
      project: vi.fn(async () => server),
    };
  }
  it("treats a conflict with an identical server copy as the lost reply of its own save", async () => {
    const { audio_clips, ...withoutDefaults } = draft.document;
    expect(audio_clips).toEqual([]);
    const server = {
      ...project("p", 2),
      title: "Edit",
      document: { ...withoutDefaults, audio_clips: [], captions: [], captions_hidden: false },
    };
    expect(await saveDraft(api(server, conflict), project("p", 1), draft)).toBe(server);
  });
  it("keeps a real conflict, an offline check and other failures as errors", async () => {
    const other = { ...project("p", 2), title: "Changed in another tab" };
    await expect(saveDraft(api(other, conflict), project("p"), draft)).rejects.toBe(conflict);
    const offline = api(other, conflict);
    offline.project.mockRejectedValue(new Error("Offline"));
    await expect(saveDraft(offline, project("p"), draft)).rejects.toBe(conflict);
    const failure = new EditorError("Invalid", 422, "invalid_document");
    const invalid = api(other, failure);
    await expect(saveDraft(invalid, project("p"), draft)).rejects.toBe(failure);
    expect(invalid.project).not.toHaveBeenCalled();
  });
  it("gives two tabs that share a first-save key a project each", async () => {
    const projects = new Map<string, Project>();
    const create = vi.fn(async (title: string, document: EditorDocument, key?: string) => {
      const id = key ?? `new-${projects.size}`;
      const existing = projects.get(id);
      if (existing) return existing;
      const made = { ...project(id), title, document };
      projects.set(id, made);
      return made;
    });
    const client = { ...api(project("unused"), conflict), create };
    const filmA = { ...draft, title: "Film A" };
    const filmB = { ...draft, title: "Film B" };

    const first = await saveDraft(client, null, filmA, "shared");
    const second = await saveDraft(client, null, filmB, "shared");
    const repeated = await saveDraft(client, null, filmA, "shared");

    expect([...projects.values()].map((entry) => entry.title)).toEqual(["Film A", "Film B"]);
    expect(second.id).not.toBe(first.id);
    expect(repeated.id).toBe(first.id);
    expect(client.save).not.toHaveBeenCalled();
  });
  it("makes ids without randomUUID, as on a plain HTTP address", () => {
    const native = crypto.randomUUID;
    Object.defineProperty(crypto, "randomUUID", { value: undefined, configurable: true });
    try {
      expect(randomId()).toMatch(/^[0-9a-f]{32}$/);
      expect(randomId()).not.toBe(randomId());
    } finally {
      Object.defineProperty(crypto, "randomUUID", { value: native, configurable: true });
    }
  });
  it("creates a new project and compares content independent of key order", async () => {
    const server = { ...project("new"), ...draft };
    const client = api(server, conflict);
    expect(await saveDraft(client, null, draft)).toBe(server);
    expect(client.create).toHaveBeenCalledWith("Edit", draft.document, undefined);
    const reordered = Object.fromEntries(Object.entries(draft.document).reverse());
    expect(hasSameContent(draft, { ...draft, document: reordered as typeof draft.document })).toBe(
      true,
    );
    expect(hasSameContent(draft, { ...draft, title: "Other" })).toBe(false);
  });
});
