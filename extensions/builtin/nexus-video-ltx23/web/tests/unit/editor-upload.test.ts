import { afterEach, describe, expect, it, vi } from "vitest";
import { EDITOR_BASE, editorApi } from "../../src/editor/api";

afterEach(() => vi.unstubAllGlobals());
function environment() {
  const saved = new Map<string, string>();
  vi.stubGlobal("window", { location: { origin: "http://localhost" } });
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
    removeItem: (key: string) => saved.delete(key),
  });
  return saved;
}
const json = (value: unknown, status = 200) =>
  new Response(JSON.stringify(value), { status, headers: { "Content-Type": "application/json" } });

describe("upload preparation retry", () => {
  it("retains the upload after202 and retries failed ingestion without allocating/uploading again", async () => {
    const saved = environment();
    const file = new File(["abcdefgh"], "clip.mp4", { lastModified: 1234, type: "video/mp4" });
    let state = "accepting";
    let creates = 0;
    let chunks = 0;
    let completions = 0;
    const received: number[] = [];
    const summary = () => ({
      id: "original-upload",
      chunk_bytes: 4,
      byte_length: file.size,
      status: state,
      received: [...received],
    });
    const requests: { path: string; method: string }[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string, init: RequestInit) => {
        const url = new URL(input, "http://localhost");
        const method = init.method ?? "GET";
        expect(url.searchParams.get("deployment_id")).toBe("deployment one");
        requests.push({ path: url.pathname, method });
        if (method === "POST" && url.pathname === `${EDITOR_BASE}/uploads`) {
          creates++;
          return json(summary());
        }
        if (method === "GET" && url.pathname === `${EDITOR_BASE}/uploads/original-upload`)
          return json(summary());
        if (method === "PUT") {
          const index = Number(url.pathname.split("/").at(-1));
          chunks++;
          received.push(index);
          return json(summary());
        }
        if (url.pathname.endsWith("/complete")) {
          completions++;
          if (state !== "completed") state = "finalizing";
          return json({ id: "original-upload", job_id: "ingest", asset_id: "source" }, 202);
        }
        throw new Error(`Unexpected ${method} ${url.pathname}`);
      }),
    );
    const api = editorApi("deployment one");
    const progress = vi.fn();
    const first = await api.upload(file, progress);
    expect(first).toEqual({ uploadId: "original-upload", assetId: "source" });
    expect(state).toBe("finalizing");
    expect([...saved.values()]).toEqual(["original-upload"]);
    expect(creates).toBe(1);
    expect(chunks).toBe(2);
    state = "failed";
    await api.upload(file, progress);
    expect(creates).toBe(1);
    expect(chunks).toBe(2);
    expect(completions).toBe(2);
    expect(requests.at(-2)?.method).toBe("GET");
    expect(requests.at(-1)?.path).toBe(`${EDITOR_BASE}/uploads/original-upload/complete`);
    expect([...saved.values()]).toEqual(["original-upload"]);
    state = "completed";
    expect(await api.upload(file, progress)).toEqual(first);
    expect(creates).toBe(1);
    expect(chunks).toBe(2);
    expect(completions).toBe(3);
    expect(progress).toHaveBeenLastCalledWith(100);
    expect([...saved.values()]).toEqual(["original-upload"]);
  });
  it("starts fresh only when a previous upload has expired or was explicitly aborted", async () => {
    for (const previous of ["expired", "aborted"]) {
      const saved = environment();
      const file = new File(["abc"], "retry.mp4", { lastModified: 20 });
      saved.set(
        `ltx-editor-upload:unassigned:${file.name}:${file.size}:${file.lastModified}`,
        previous,
      );
      let creates = 0;
      vi.stubGlobal(
        "fetch",
        vi.fn(async (input: string, init: RequestInit) => {
          const url = new URL(input, "http://localhost");
          expect(url.searchParams.has("deployment_id")).toBe(false);
          const summary = { id: "fresh", chunk_bytes: 4, status: "accepting", received: [] };
          if (init.method === "GET")
            return previous === "expired"
              ? json({ error: { code: "missing", message: "Expired" } }, 404)
              : json({ ...summary, id: previous, status: "aborted" });
          if (init.method === "POST" && url.pathname.endsWith("/uploads")) {
            creates++;
            return json(summary);
          }
          if (init.method === "PUT") return json({ ...summary, received: [0] });
          return json({ id: "fresh", job_id: "job", asset_id: "asset" }, 202);
        }),
      );
      await editorApi(null).upload(file, () => undefined);
      expect(creates).toBe(1);
      expect([...saved.values()]).toEqual(["fresh"]);
    }
  });
});
