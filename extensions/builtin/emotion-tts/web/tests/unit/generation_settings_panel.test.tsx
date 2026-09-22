import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { GenerationSettingsPanel } from "../../src/views/recipe/components/generation_settings_panel";

afterEach(cleanup);

function setup(generation: Record<string, unknown> = {}, experimentalModel = false): ReturnType<typeof vi.fn> {
  const change = vi.fn();
  render(<GenerationSettingsPanel outputFormat="mp3" onOutputFormatChange={vi.fn()} speedFactor={1}
    onSpeedFactorChange={vi.fn()} cachePolicy="use_cache" onCachePolicyChange={vi.fn()}
    generation={generation} onGenerationChange={change} experimentalModel={experimentalModel} phraseRendering />);
  return change;
}

describe("bounded speech controls", () => {
  it("preserves legacy chunk budgets without phrase errors or phrase input bounds", () => {
    const change = vi.fn();
    render(<GenerationSettingsPanel outputFormat="wav" onOutputFormatChange={vi.fn()} speedFactor={1}
      onSpeedFactorChange={vi.fn()} cachePolicy="use_cache" onCachePolicyChange={vi.fn()}
      generation={{ num_beams: 10, max_text_tokens_per_segment: 600 }} onGenerationChange={change} />);
    const input = screen.getByLabelText<HTMLInputElement>("Chunk size");
    expect(input.value).toBe("600");
    expect(input.max).toBe("800");
    expect(input.getAttribute("aria-invalid")).toBe("false");
    expect(screen.queryByRole("alert")).toBeNull();
    fireEvent.change(input, { target: { value: "700" } });
    expect(change).toHaveBeenCalledWith({ num_beams: 10, max_text_tokens_per_segment: 700 });
  });

  it("defaults to 80 tokens and 10 beams, keeping language exclusive to the experimental model", () => {
    setup();
    expect(screen.getByLabelText<HTMLInputElement>("Chunk size").value).toBe("80");
    expect(screen.getByLabelText<HTMLSelectElement>("Beams").value).toBe("10");
    expect(screen.queryByLabelText("Language")).toBeNull();
  });

  it("advertises only supported experimental conditioning languages", () => {
    const change = setup({}, true);
    const language = screen.getByLabelText<HTMLSelectElement>("Language");
    expect(Array.from(language.options, (option) => option.value)).toEqual(["EN", "ZH", "JA", "ES"]);
    fireEvent.change(language, { target: { value: "ES" } });
    expect(change).toHaveBeenCalledWith({ lang: "ES" });
  });

  it("preserves an existing 120-token setting and offers only integer beam choices 5–10", () => {
    setup({ max_text_tokens_per_segment: 120 });
    expect(screen.getByLabelText<HTMLInputElement>("Chunk size").value).toBe("120");
    expect(Array.from(screen.getByLabelText<HTMLSelectElement>("Beams").options, (option) => option.value))
      .toEqual(["5", "6", "7", "8", "9", "10"]);
  });

  it("rejects an invalid beam change without clamping or rewriting settings", () => {
    const change = setup();
    fireEvent.change(screen.getByLabelText("Beams"), { target: { value: "3" } });
    expect(change).not.toHaveBeenCalled();
    expect(screen.getByRole("alert").textContent).toContain("5 to 10");
  });

  it("shows invalid saved values without pretending they were corrected", () => {
    const change = setup({ num_beams: 3, max_text_tokens_per_segment: 600 });
    expect(screen.getByLabelText<HTMLSelectElement>("Beams").value).toBe("invalid");
    expect(screen.getByLabelText<HTMLInputElement>("Chunk size").value).toBe("600");
    expect(screen.getByRole("alert").textContent).toContain("Update the saved settings");
    expect(change).not.toHaveBeenCalled();
  });

  it("requires explicit numeric choices for stored numeric strings", () => {
    const change = setup({ num_beams: "5", max_text_tokens_per_segment: "80" });
    const beams = screen.getByLabelText<HTMLSelectElement>("Beams");
    expect(beams.getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByLabelText("Chunk size").getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByRole("alert").textContent).toContain("Update the saved settings");
    expect(change).not.toHaveBeenCalled();
    fireEvent.change(beams, { target: { value: "5" } });
    expect(change).toHaveBeenCalledWith({ num_beams: 5, max_text_tokens_per_segment: "80" });
  });
});
