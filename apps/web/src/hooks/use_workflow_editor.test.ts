import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import type { WorkflowDto } from "../api/client";
import { useWorkflowEditor } from "./use_workflow_editor";

const workflow: WorkflowDto = {
  id: "draft-guard",
  title: "Draft guard",
  name: "Draft guard",
  version: "1.0.0",
  inputs: [],
  outputs: [],
  nodes: [],
  edges: [],
  stages: [],
  created_at: "2026-10-13T00:00:00Z",
  updated_at: "2026-10-13T00:00:00Z",
  user_edited_at: null,
  extension_id: null,
  extension_version: null,
  extension_version_first_seen: null,
  status: "user",
  node_count: 0,
  stage_count: 0,
};

function refreshAllowed(): boolean {
  return window.dispatchEvent(
    new Event("nexus.extension-ui.before-reload", { cancelable: true }),
  );
}

function edit(editor: ReturnType<typeof useWorkflowEditor>): void {
  editor.addNode({ id: "new-node", operator: "test@1", stage: null, inputs: {}, config: null });
}

afterEach(cleanup);

describe("workflow draft protection during extension UI updates", () => {
  it("defers refresh while a draft is dirty and permits it after saving", () => {
    const { result } = renderHook(() => useWorkflowEditor(workflow, new Map()));
    expect(refreshAllowed()).toBe(true);
    act(() => edit(result.current));
    expect(result.current.dirty).toBe(true);
    expect(refreshAllowed()).toBe(false);
    expect(result.current.draft?.nodes[0]?.id).toBe("new-node");
    act(() => result.current.load({ ...workflow, nodes: result.current.draft?.nodes ?? [] }));
    expect(result.current.dirty).toBe(false);
    expect(refreshAllowed()).toBe(true);
  });

  it("permits refresh after a dirty draft is reset", () => {
    const { result } = renderHook(() => useWorkflowEditor(workflow, new Map()));
    act(() => edit(result.current));
    expect(refreshAllowed()).toBe(false);
    act(() => result.current.reset());
    expect(refreshAllowed()).toBe(true);
  });

  it("removes the draft guard when the editor unmounts", () => {
    const { result, unmount } = renderHook(() => useWorkflowEditor(workflow, new Map()));
    act(() => edit(result.current));
    expect(refreshAllowed()).toBe(false);
    unmount();
    expect(refreshAllowed()).toBe(true);
  });
});
