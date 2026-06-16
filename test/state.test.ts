import { describe, expect, it } from "vitest";
import { createMemorySessionStateStore } from "../src/index.js";

describe("MemorySessionStateStore", () => {
  it("supports get, set, has, delete and clear", async () => {
    const state = createMemorySessionStateStore();

    expect(await state.has("session")).toBe(false);
    await state.set("session", { step: 1 });

    expect(await state.has("session")).toBe(true);
    expect(await state.get<{ step: number }>("session")).toEqual({ step: 1 });
    expect(await state.delete("session")).toBe(true);
    expect(await state.get("session")).toBeUndefined();

    await state.set("another", true);
    await state.clear();

    expect(await state.has("another")).toBe(false);
  });

  it("keeps instances isolated for tests", async () => {
    const first = createMemorySessionStateStore();
    const second = createMemorySessionStateStore();

    await first.set("key", "value");

    expect(await second.get("key")).toBeUndefined();
  });
});
