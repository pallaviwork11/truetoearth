export type Reactor = { reactor_name: string; is_self: boolean };
export type PublicReaction = { comment_id: string; reaction: string; reactor_name: string; created_at: string };
export type OwnReaction = { comment_id: string; reaction: string; created_at: string };
const ID_KEY = "tte-community-reactor-id";
const NAME_KEY = "tte-community-reactor-name";
const OWN_KEY = "tte-community-own-reactions";
let sessionId = "";
let sessionName = "Anonymous";
let sessionOwn: OwnReaction[] = [];

/** A private browser capability; never returned by the public reaction read RPC. */
export function reactorId() {
  try {
    const saved = localStorage.getItem(ID_KEY);
    if (saved && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(saved)) return saved;
  } catch { /* Keep a session identity when storage is unavailable. */ }
  if (!sessionId) sessionId = crypto.randomUUID();
  try { localStorage.setItem(ID_KEY, sessionId); } catch { /* Optional storage. */ }
  return sessionId;
}

export function saveReactorName(name: string) {
  sessionName = name.trim() || "Anonymous";
  try { localStorage.setItem(NAME_KEY, sessionName); } catch { /* Session fallback. */ }
}

export function reactorName() {
  try { return localStorage.getItem(NAME_KEY)?.trim() || sessionName; } catch { return sessionName; }
}

export function readOwnReactions(): OwnReaction[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(OWN_KEY) || "[]");
    if (Array.isArray(value)) sessionOwn = value.filter((r): r is OwnReaction => typeof r === "object" && r !== null && typeof r.comment_id === "string" && typeof r.reaction === "string" && typeof r.created_at === "string");
  } catch { /* Session fallback; ownership is still checked on the server. */ }
  return sessionOwn;
}

export function saveOwnReaction(comment_id: string, reaction: string, created_at: string | null) {
  sessionOwn = readOwnReactions().filter(r => r.comment_id !== comment_id || r.reaction !== reaction);
  if (created_at) sessionOwn.push({ comment_id, reaction, created_at });
  try { localStorage.setItem(OWN_KEY, JSON.stringify(sessionOwn)); } catch { /* Session fallback. */ }
  return sessionOwn;
}

export function markOwnReactions(rows: PublicReaction[], own: OwnReaction[]) {
  return rows.map(r => ({ ...r, is_self: own.some(o => o.comment_id === r.comment_id && o.reaction === r.reaction && o.created_at === r.created_at) }));
}

export function reactionPeople(reactors: Reactor[]) {
  const names = reactors.filter(r => r.is_self || r.reactor_name.toLowerCase() !== "anonymous")
    .sort((a, b) => Number(b.is_self) - Number(a.is_self)).map(r => r.is_self ? "You" : r.reactor_name);
  const anonymous = reactors.filter(r => !r.is_self && r.reactor_name.toLowerCase() === "anonymous").length;
  if (names.length > 10) return `${names.slice(0, 10).join(", ")} and ${names.length - 10 + anonymous} others`;
  const named = names.join(", ");
  if (anonymous) {
    const group = anonymous === 1 ? (named ? "1 anonymous person" : "Someone") : `${anonymous} anonymous people`;
    return named ? `${named} and ${group}` : group;
  }
  return named || "Someone";
}