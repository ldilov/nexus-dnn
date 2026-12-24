import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { listTakes, type Take } from "../../../services/takes_client";
import { useTakes } from "./use_takes";

vi.mock("../../../services/takes_client", () => ({ listTakes: vi.fn() }));

const listMock = vi.mocked(listTakes);
const RETRY_MS = 3000;

function takesNamed(...ids: string[]): Take[] {
  return ids.map((utteranceId) => ({ utteranceId }) as Take);
}

beforeEach(() => listMock.mockReset());
afterEach(() => vi.useRealTimers());

describe("useTakes", () => {
  it("retries a failed load and is not loaded until one succeeds", async () => {
    vi.useFakeTimers();
    listMock.mockRejectedValueOnce(new Error("down")).mockResolvedValue(takesNamed("t1"));
    const { result } = renderHook(() => useTakes("dep"));
    await act(async () => vi.advanceTimersByTimeAsync(0));
    expect(result.current.isLoaded).toBe(false);
    await act(async () => vi.advanceTimersByTimeAsync(RETRY_MS));
    expect(result.current).toMatchObject({ isLoaded: true, takes: takesNamed("t1") });
  });

  it("keeps the known takes when a refresh fails", async () => {
    listMock.mockResolvedValueOnce(takesNamed("t1"));
    const { result } = renderHook(() => useTakes("dep"));
    await waitFor(() => expect(result.current.isLoaded).toBe(true));
    listMock.mockImplementationOnce(() => Promise.reject(new Error("down")));
    await act(async () => result.current.refresh());
    expect(listMock).toHaveBeenCalledTimes(2);
    expect(result.current).toMatchObject({ isLoaded: true, takes: takesNamed("t1") });
  });

  it("is not up to date from a refresh until it succeeds", async () => {
    vi.useFakeTimers();
    listMock.mockResolvedValueOnce(takesNamed("t1"));
    const { result } = renderHook(() => useTakes("dep"));
    await act(async () => vi.advanceTimersByTimeAsync(0));
    expect(result.current.isUpToDate).toBe(true);
    listMock.mockImplementationOnce(() => Promise.reject(new Error("down")));
    listMock.mockResolvedValue(takesNamed("t2"));
    await act(async () => result.current.refresh());
    expect(result.current).toMatchObject({ isLoaded: true, isUpToDate: false });
    await act(async () => vi.advanceTimersByTimeAsync(RETRY_MS));
    expect(result.current).toMatchObject({ isUpToDate: true, takes: takesNamed("t2") });
  });

  it("reloads when another tab starts or finishes a run of this deployment", async () => {
    listMock.mockResolvedValue(takesNamed("t1"));
    const { result } = renderHook(() => useTakes("dep"));
    await waitFor(() => expect(result.current.isLoaded).toBe(true));
    await act(async () => {
      window.dispatchEvent(new StorageEvent("storage", { key: "emotion-tts.runs.other" }));
      window.dispatchEvent(new StorageEvent("storage", { key: "emotion-tts.runs.dep" }));
    });
    expect(listMock).toHaveBeenCalledTimes(2);
  });

  it("joins refreshes made during a load into one more load", async () => {
    let answer = (_takes: Take[]): void => undefined;
    listMock.mockImplementationOnce(() => new Promise((resolve) => (answer = resolve)));
    listMock.mockResolvedValue(takesNamed("t2"));
    const { result } = renderHook(() => useTakes("dep"));
    act(() => {
      result.current.refresh();
      result.current.refresh();
      result.current.refresh();
    });
    await act(async () => answer(takesNamed("t1")));
    await waitFor(() => expect(result.current.takes).toEqual(takesNamed("t2")));
    expect(listMock).toHaveBeenCalledTimes(2);
  });
});
