import { fireEvent, render, screen } from "@testing-library/react";
import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NARRATION_HANDOFF_KEY } from "../services/narration_handoff";
import { NarrationHandoffButton } from "./narration_handoff_button";

function memoryStorage(): Storage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    key: (index) => [...values.keys()][index] ?? null,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
    removeItem: (key) => void values.delete(key),
    clear: () => values.clear(),
  };
}

beforeEach(() => vi.stubGlobal("localStorage", memoryStorage()));
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("NarrationHandoffButton", () => {
  it("renders nothing until the run has an export", () => {
    const { container } = render(<NarrationHandoffButton exportId={null} title="Scene" />);
    expect(container.childElementCount).toBe(0);
  });

  it("offers the export and still says so after a refresh", () => {
    const view = render(<NarrationHandoffButton exportId="exp_1" title="Scene" />);
    expect(screen.getByRole("status").textContent).toBe("");
    fireEvent.click(screen.getByRole("button", { name: "Use as video narration" }));
    expect(screen.getByRole("status").textContent).toContain("Ready");
    expect(localStorage.getItem(NARRATION_HANDOFF_KEY)).toContain('"title":"Scene"');
    view.unmount();
    render(<NarrationHandoffButton exportId="exp_1" title="Scene" />);
    expect(screen.getByRole("status").textContent).toContain("Ready");
  });

  it("drops the hint once another tab has imported the narration", () => {
    render(<NarrationHandoffButton exportId="exp_1" title="Scene" />);
    fireEvent.click(screen.getByRole("button"));
    localStorage.clear();
    act(() => {
      window.dispatchEvent(new Event("storage"));
    });
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("explains a blocked browser storage and respects disabled", () => {
    const view = render(<NarrationHandoffButton exportId="exp_1" title="Scene" />);
    vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota");
    });
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByRole("status").textContent).toContain("Download the ZIP");
    view.rerender(<NarrationHandoffButton exportId="exp_1" title="Scene" disabled />);
    expect(screen.getByRole("button").hasAttribute("disabled")).toBe(true);
  });
});
