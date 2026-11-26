export const ADMIN_SIGN_IN_MESSAGE = "If this email is allowed, a sign-in link has been sent.";
export function normalizeAdminEmail(email: string) { return email.trim().toLowerCase(); }
export function adminReturnOrigin(origin: string) {
  const allowed = new Set(["https://truetoearth.app", "https://www.truetoearth.app", "https://truetoearth.lovable.app", "https://id-preview--a25444c9-bed1-4299-ba30-62b2ea624964.lovable.app", "http://localhost:8080"]);
  return allowed.has(origin) ? origin : "https://truetoearth.app";
}