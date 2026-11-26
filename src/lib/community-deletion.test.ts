import { describe, expect, it } from "vitest";
import { deletedThreadIds } from "./community-deletion";

const comments = [
  { id: "parent", parent_id: null },
  { id: "reply1", parent_id: "parent" },
  { id: "reply2", parent_id: "parent" },
  { id: "other", parent_id: null },
];
describe("Permanent Community deletion", () => {
  it("removes a parent with every reply and its reactions, decreasing conversations immediately", () => {
    const ids = deletedThreadIds(comments, "parent");
    expect([...ids]).toEqual(["parent", "reply1", "reply2"]);
    expect(comments.filter(c => !ids.has(c.id) && !c.parent_id).length).toBe(1);
    expect([{ comment_id: "reply1" }, { comment_id: "parent" }, { comment_id: "other" }].filter(r => !ids.has(r.comment_id))).toEqual([{ comment_id: "other" }]);
  });
  it("deleting a reply preserves its parent and sibling without changing conversation count", () => {
    const ids = deletedThreadIds(comments, "reply1");
    expect([...ids]).toEqual(["reply1"]);
    expect(comments.filter(c => !ids.has(c.id)).map(c => c.id)).toEqual(["parent", "reply2", "other"]);
    expect(comments.filter(c => !ids.has(c.id) && !c.parent_id).length).toBe(2);
  });
});