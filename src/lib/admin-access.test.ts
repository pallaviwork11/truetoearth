import { expect, it } from "vitest";
import { adminReturnOrigin, normalizeAdminEmail } from "./admin-access";
it("normalizes owner email before checking the private allowlist", () => {
  expect(normalizeAdminEmail(" PallaviWork11@gmail.com ")).toBe("pallaviwork11@gmail.com");
});
it("never sends a sign-in token to an unapproved origin", () => {
  expect(adminReturnOrigin("https://attacker.example")).toBe("https://truetoearth.app");
  expect(adminReturnOrigin("https://truetoearth.app")).toBe("https://truetoearth.app");
});