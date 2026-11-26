import { describe, expect, it } from "vitest";
import { communityRedirect, communitySignInReturn } from "./community-routing";

describe("Community address", () => {
  it("redirects old links to /community", () => {
    expect(communityRedirect("")).toBe("/community");
  });
  it("preserves the complete query string, including repeated and encoded values", () => {
    expect(communityRedirect("?topic=clay%20fashion&tag=a&tag=b&empty=")).toBe("/community?topic=clay%20fashion&tag=a&tag=b&empty=");
  });
  it("returns admin sign-ins to the same origin at /community", () => {
    expect(communitySignInReturn("https://truetoearth.app")).toBe("https://truetoearth.app/community");
  });
});