import { afterEach, describe, expect, it, vi } from "vitest";
import { installStorage } from "./helpers/memory_storage";
import {
  getDesiredWarmup,
  setDesiredWarmup,
} from "../../src/services/worker_pref";

describe("worker_pref warmup preference", () => {
  afterEach(() => {
    setDesiredWarmup(true);
  });

  it("defaults to true", () => {
    expect(getDesiredWarmup()).toBe(true);
  });

  it("round-trips a set value", () => {
    setDesiredWarmup(false);
    expect(getDesiredWarmup()).toBe(false);
    setDesiredWarmup(true);
    expect(getDesiredWarmup()).toBe(true);
  });
});

describe("runtime start preferences across a reload", () => {
  afterEach(() => {
    vi.resetModules();
  });

  it("remembers the chosen workers and warmup", async () => {
    installStorage();
    const before = await import("../../src/services/worker_pref");
    before.setDesiredWorkers(3);
    before.setDesiredWarmup(false);
    vi.resetModules();

    const after = await import("../../src/services/worker_pref");
    after.seedDesiredWorkers(1);
    expect(after.getDesiredWorkers()).toBe(3);
    expect(after.getDesiredWarmup()).toBe(false);
  });

  it("follows the runtime until the user picks a count", async () => {
    installStorage();
    const { getChosenWorkers, getDesiredWorkers, seedDesiredWorkers } = await import(
      "../../src/services/worker_pref"
    );
    seedDesiredWorkers(2);
    expect(getDesiredWorkers()).toBe(2);
    expect(getChosenWorkers()).toBeNull();
  });
});
