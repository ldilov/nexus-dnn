import { describe, expect, it } from "vitest";
import {
  type CancelState,
  STILL_STOPPING_MS,
  cancelReduce,
  canSubmitCancel,
  idleCancel,
  returnedToConfirm,
  runCancel,
  showStillStopping,
} from "../../src/studio/components/cancel_model";

const confirming: CancelState = cancelReduce(idleCancel, { type: "open" });

describe("cancelReduce", () => {
  it("opens the confirm from idle and closes it on keep", () => {
    expect(confirming.phase).toBe("confirming");
    expect(cancelReduce(confirming, { type: "keep" })).toEqual(idleCancel);
  });

  it("sends once: a second submit while sending is ignored", () => {
    const sending = cancelReduce(confirming, { type: "submit", at: 10 });
    expect(sending.phase).toBe("sending");
    expect(canSubmitCancel(confirming)).toBe(true);
    expect(canSubmitCancel(sending)).toBe(false);
    expect(cancelReduce(sending, { type: "submit", at: 20 })).toBe(sending);
  });

  it("enters stopping with the acceptance timestamp", () => {
    const sending = cancelReduce(confirming, { type: "submit", at: 10 });
    expect(cancelReduce(sending, { type: "accepted", at: 30 })).toEqual({ phase: "stopping", since: 30 });
  });

  it("restores the confirm with the error when the POST fails", () => {
    const sending = cancelReduce(confirming, { type: "submit", at: 10 });
    const failed = cancelReduce(sending, { type: "rejected", message: "boom" });
    expect(failed).toEqual({ phase: "confirming", error: "boom" });
    expect(canSubmitCancel(failed)).toBe(true);
  });

  it("keep cannot leave the stopping state", () => {
    const stopping: CancelState = { phase: "stopping", since: 1 };
    expect(cancelReduce(stopping, { type: "keep" })).toBe(stopping);
    expect(cancelReduce(stopping, { type: "open" })).toBe(stopping);
  });

  it("returns to idle when the run turns terminal", () => {
    expect(cancelReduce({ phase: "stopping", since: 1 }, { type: "terminal" })).toEqual(idleCancel);
    expect(cancelReduce(confirming, { type: "terminal" })).toEqual(idleCancel);
  });
});

describe("dismissing a long stop", () => {
  const stopping: CancelState = { phase: "stopping", since: 1000 };
  it("closes the panel only after the threshold, without an error", () => {
    expect(cancelReduce(stopping, { type: "keep", at: 1000 + STILL_STOPPING_MS - 1 })).toBe(stopping);
    expect(cancelReduce(stopping, { type: "keep", at: 1000 + STILL_STOPPING_MS })).toEqual(idleCancel);
  });

  it("reopens for a fresh stop after dismissing", () => {
    const closed = cancelReduce(stopping, { type: "keep", at: 1000 + STILL_STOPPING_MS });
    expect(canSubmitCancel(cancelReduce(closed, { type: "open" }))).toBe(true);
  });
});

describe("returnedToConfirm", () => {
  it("is true only for sending to confirming", () => {
    const sending: CancelState = { phase: "sending", at: 1 };
    expect(returnedToConfirm(sending, { phase: "confirming", error: "x" })).toBe(true);
    expect(returnedToConfirm(idleCancel, confirming)).toBe(false);
    expect(returnedToConfirm(confirming, confirming)).toBe(false);
  });
});

describe("runCancel", () => {
  const collect = () => {
    const events: string[] = [];
    return { events, dispatch: (e: { type: string }) => void events.push(e.type) };
  };

  it("dispatches submit then accepted on success", async () => {
    const { events, dispatch } = collect();
    const guard = { current: false };
    expect(await runCancel(async () => null, dispatch, guard, () => 1)).toBe(true);
    expect(events).toEqual(["submit", "accepted"]);
    expect(guard.current).toBe(false);
  });

  it("dispatches rejected on failure", async () => {
    const { events, dispatch } = collect();
    expect(await runCancel(async () => "boom", dispatch, { current: false }, () => 1)).toBe(false);
    expect(events).toEqual(["submit", "rejected"]);
  });

  it("sends exactly one POST when called twice concurrently", async () => {
    const { dispatch } = collect();
    const guard = { current: false };
    let calls = 0;
    const send = async () => {
      calls += 1;
      return null;
    };
    await Promise.all([runCancel(send, dispatch, guard, () => 1), runCancel(send, dispatch, guard, () => 1)]);
    expect(calls).toBe(1);
  });
});

describe("showStillStopping", () => {
  const stopping: CancelState = { phase: "stopping", since: 1000 };
  it("appears only after the threshold while stopping", () => {
    expect(showStillStopping(stopping, 1000 + STILL_STOPPING_MS - 1)).toBe(false);
    expect(showStillStopping(stopping, 1000 + STILL_STOPPING_MS)).toBe(true);
    expect(showStillStopping(confirming, 10 ** 12)).toBe(false);
  });
});
