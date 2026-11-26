import { describe, expect, it, vi } from "vitest";
import { markOwnReactions, reactionPeople, readOwnReactions, reactorId, reactorName, saveOwnReaction, saveReactorName } from "./named-reactions";

describe("Named reactions", () => {
  it("lists the current browser first", () => {
    expect(reactionPeople([{ reactor_name: "Pallavi", is_self: false }, { reactor_name: "Anonymous", is_self: true }])).toBe("You, Pallavi");
  });
  it("groups anonymous visitors without grouping the current browser", () => {
    expect(reactionPeople([{ reactor_name: "Pallavi", is_self: false }, ...Array.from({ length: 3 }, () => ({ reactor_name: "Anonymous", is_self: false }))])).toBe("Pallavi and 3 anonymous people");
    expect(reactionPeople([{ reactor_name: "Pallavi", is_self: true }, { reactor_name: "Anonymous", is_self: false }])).toBe("You and 1 anonymous person");
  });
  it("groups four anonymous visitors", () => {
    expect(reactionPeople(Array.from({ length: 4 }, () => ({ reactor_name: "Anonymous", is_self: false })))).toBe("4 anonymous people");
  });
  it("labels a single anonymous visitor Someone", () => {
    expect(reactionPeople([{ reactor_name: "Anonymous", is_self: false }])).toBe("Someone");
  });
  it("marks only the locally recorded timestamp without any public browser key", () => {
    const rows = [{ comment_id: "comment", reaction: "heart", reactor_name: "Pallavi", created_at: "2026-11-26T12:00:00Z" }, { comment_id: "comment", reaction: "heart", reactor_name: "Pallavi", created_at: "2026-11-26T12:01:00Z" }];
    expect(markOwnReactions(rows, [rows[0] ?? { comment_id: "", reaction: "", created_at: "" }]).map(r => r.is_self)).toEqual([true, false]);
    expect(markOwnReactions(rows, []).map(r => r.is_self)).toEqual([false, false]);
  });
  it("persists several reaction kinds independently and removes only the selected local entry", () => {
    const store = new Map<string, string>();
    vi.stubGlobal("localStorage", { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => store.set(key, value) });
    saveOwnReaction("comment", "heart", "stamp1");
    saveOwnReaction("comment", "dog", "stamp2");
    expect(readOwnReactions().map(r => r.reaction)).toEqual(["heart", "dog"]);
    saveOwnReaction("comment", "heart", null);
    expect(readOwnReactions().map(r => r.reaction)).toEqual(["dog"]);
    vi.unstubAllGlobals();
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