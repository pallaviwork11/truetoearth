import { describe, expect, it, vi } from "vitest";
import { reactionPeople, reactorId, reactorName, saveReactorName } from "./named-reactions";

describe("Named reactions", () => {
  it("lists the current browser first", () => {
    expect(reactionPeople([{ reactor_name: "Pallavi", is_self: false }, { reactor_name: "Anonymous", is_self: true }])).toBe("You and Pallavi");
  });
  it("groups anonymous visitors without grouping the current browser", () => {
    expect(reactionPeople([{ reactor_name: "Pallavi", is_self: false }, ...Array.from({ length: 3 }, () => ({ reactor_name: "Anonymous", is_self: false }))])).toBe("Pallavi and 3 Anonymous");
    expect(reactionPeople([{ reactor_name: "Pallavi", is_self: true }, { reactor_name: "Anonymous", is_self: false }])).toBe("You and Anonymous");
  });
  it("shows ten people then the remaining count", () => {
    expect(reactionPeople(Array.from({ length: 12 }, (_, i) => ({ reactor_name: `Person ${i + 1}`, is_self: false })))).toBe("Person 1, Person 2, Person 3, Person 4, Person 5, Person 6, Person 7, Person 8, Person 9, Person 10 and 2 others");
  });
  it("persists the browser UUID and last posted name, defaulting empty names to Anonymous", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("localStorage", { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => store.set(key, value) });
    const id = reactorId();
    expect(id).toMatch(/^[0-9a-f-]{36}$/);
    expect(reactorId()).toBe(id);
    saveReactorName(" Pallavi ");
    expect(reactorName()).toBe("Pallavi");
    saveReactorName(" ");
    expect(reactorName()).toBe("Anonymous");
    vi.unstubAllGlobals();
  });
  it("continues reacting when browser storage is blocked", () => {
    vi.stubGlobal("localStorage", { getItem: () => { throw new Error("Blocked"); }, setItem: () => { throw new Error("Blocked"); } });
    expect(reactorId()).toBe(reactorId());
    saveReactorName("Anna");
    expect(reactorName()).toBe("Anna");
    vi.unstubAllGlobals();
  });
});