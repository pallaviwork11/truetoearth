export type Reactor = { reactor_name: string; is_self: boolean };
const ID_KEY = "tte-community-reactor-id";
const NAME_KEY = "tte-community-reactor-name";
let sessionId = "";
let sessionName = "Anonymous";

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

export function reactionPeople(reactors: Reactor[]) {
  const ordered = [...reactors].sort((a, b) => Number(b.is_self) - Number(a.is_self));
  const visible = ordered.slice(0, 10);
  const names: string[] = [];
  const anonymous = visible.filter(r => !r.is_self && r.reactor_name === "Anonymous").length;
  for (const r of visible) {
    if (r.is_self) names.push("You");
    else if (r.reactor_name !== "Anonymous") names.push(r.reactor_name);
  }
  if (anonymous) names.push(anonymous === 1 ? "Anonymous" : `${anonymous} Anonymous`);
  const others = ordered.length - visible.length;
  if (others) return `${names.join(", ")} and ${others} others`;
  if (names.length < 2) return names[0] ?? "Anonymous";
  return `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}