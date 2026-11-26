import { describe, expect, it } from "vitest";
import { canPost, commentSchema, extractHandle, profileUrl, validHandle } from "./community";

describe("Community rules", () => {
  it("permits anonymous posts with an empty name", () => {
    expect(commentSchema.parse({name:" ",body:"Hello everyone"}).name).toBe("");
  });
  it("limits posts to 1,000 characters", () => {
    expect(commentSchema.safeParse({name:"",body:"x".repeat(1000)}).success).toBe(true);
    expect(commentSchema.safeParse({name:"",body:"x".repeat(1001)}).success).toBe(false);
  });
  it("requires 20 seconds between browser posts", () => {
    expect(canPost(1000,20999)).toBe(false);
    expect(canPost(1000,21000)).toBe(true);
  });
  it("extracts only the LinkedIn slug from a pasted profile URL", () => {
    expect(extractHandle("linkedin","https://www.linkedin.com/in/pallavi-b/?trk=public")).toBe("pallavi-b");
  });
  it("builds a safe Instagram profile URL", () => {
    expect(profileUrl("instagram",extractHandle("instagram","https://instagram.com/pallavi.b/"))).toBe("https://www.instagram.com/pallavi.b/");
  });
  it("enforces Instagram and LinkedIn character and length limits", () => {
    expect(validHandle("instagram","a".repeat(30))).toBe(true);
    expect(validHandle("instagram","a".repeat(31))).toBe(false);
    expect(validHandle("linkedin","ab")).toBe(false);
    expect(validHandle("linkedin","a".repeat(100))).toBe(true);
    expect(validHandle("linkedin","a".repeat(101))).toBe(false);
    expect(validHandle("linkedin","hello.world")).toBe(false);
  });
  it("rejects external and lookalike profile URLs", () => {
    expect(extractHandle("instagram","https://instagram.com.evil.example/pallavi")).toBe("");
    expect(extractHandle("linkedin","https://evil.example/in/pallavi")).toBe("");
    expect(profileUrl("instagram","javascript:alert(1)")).toBeNull();
  });
});
describe("Community reactions", () => {
  it("lets one browser add heart, dog and cat, and removes dog on a second click", async () => {
    const { toggleVote } = await import("./community");
    let v = toggleVote({}, "c1", "heart");
    v = toggleVote(v, "c1", "dog");
    v = toggleVote(v, "c1", "cat");
    expect(v["c1"]).toEqual(["heart", "dog", "cat"]);
    v = toggleVote(v, "c1", "dog");
    expect(v["c1"]).toEqual(["heart", "cat"]);
  });
});
