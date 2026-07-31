export const SITE_URL = "https://truetoearth.lovable.app";
export const SITE_NAME = "True to Earth";

/** Absolute canonical URL for a route path. */
export function canonical(path: string): string {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

/**
 * Keep a description inside the 50–160 character window search engines and
 * social platforms prefer. Truncates on a word boundary; pads short text with
 * the supplied fallback context.
 */
export function metaDescription(
  text: string,
  context = `Honest facts on sustainable brands at ${SITE_NAME}.`,
  max = 155,
): string {
  let out = text.trim().replace(/\s+/g, " ");
  if (out.length < 50 && context) out = `${out} ${context}`.trim();
  if (out.length <= max) return out;
  const cut = out.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 60 ? lastSpace : max).replace(/[,;:.\-—\s]+$/, "")}…`;
}
