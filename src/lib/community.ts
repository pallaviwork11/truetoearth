import { z } from "zod";

export const reactionTypes = ["heart", "pinkheart", "seedling", "clap", "laugh", "bulb", "hug", "dog", "cat"] as const;
export const reactionLabels: Record<Reaction, string> = { heart: "Heart", pinkheart: "Pink heart", seedling: "Seedling", clap: "Clapping hands", laugh: "Laugh", bulb: "Light bulb", hug: "Hug", dog: "Dog", cat: "Cat" };
/** The separate like button, tracked alongside reactions. */
export type Vote = Reaction | "like";
export type Reaction = typeof reactionTypes[number];
export type ProfileType = "instagram" | "linkedin";
export const COMMENT_LIMIT = 1000;
export const POST_INTERVAL = 20_000;

export function extractHandle(type: ProfileType, input: string): string {
  const value = input.trim();
  if (!/[/:]/.test(value)) return value;
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    if (type === "instagram" && host === "instagram.com") {
      return /^\/([A-Za-z0-9._]+)\/?$/.exec(url.pathname)?.[1] ?? "";
    }
    if (type === "linkedin" && host === "linkedin.com") {
      return /^\/in\/([A-Za-z0-9-]+)\/?$/.exec(url.pathname)?.[1] ?? "";
    }
  } catch { /* An invalid URL is not a profile handle. */ }
  return "";
}

export function validHandle(type: ProfileType, handle: string) {
  return (type === "instagram" ? /^[A-Za-z0-9._]{1,30}$/ : /^[A-Za-z0-9-]{3,100}$/).test(handle);
}

export function profileUrl(type: ProfileType, handle: string) {
  if (!validHandle(type, handle)) return null;
  return type === "instagram" ? `https://www.instagram.com/${handle}/` : `https://www.linkedin.com/in/${handle}/`;
}

export const commentSchema = z.object({
  name: z.string().trim().max(60, "Name must be 60 characters or fewer"),
  body: z.string().trim().min(2, "Write at least two characters").max(COMMENT_LIMIT, "Keep it under 1,000 characters"),
});

const BROWSER_KEY = "tte-community-browser";
const VOTES_KEY = "tte-community-votes";
const LAST_POST_KEY = "tte-community-last-post";
let fallbackToken = "";

export function browserToken() {
  try {
    const saved = localStorage.getItem(BROWSER_KEY);
    if (saved && /^[a-f0-9]{64}$/.test(saved)) return saved;
  } catch { /* Storage may be disabled. Keep a session-scoped token. */ }
  if (!fallbackToken) fallbackToken = Array.from(crypto.getRandomValues(new Uint8Array(32)), x => x.toString(16).padStart(2, "0")).join("");
  try { localStorage.setItem(BROWSER_KEY, fallbackToken); } catch { /* Optional storage. */ }
  return fallbackToken;
}

const isVote = (v: unknown): v is Vote => v === "like" || reactionTypes.some(r => r === v);

/** Each browser may add several different reactions to a comment, but only one of each kind. */
export function toggleVote(votes: Record<string, Vote[]>, id: string, vote: Vote): Record<string, Vote[]> {
  const current = votes[id] ?? [];
  const next = current.includes(vote) ? current.filter(v => v !== vote) : [...current, vote];
  const result = { ...votes };
  if (next.length) result[id] = next; else delete result[id];
  return result;
}

export function readVotes(): Record<string, Vote[]> {
  try {
    const result: Record<string, Vote[]> = {};
    const raw: unknown = JSON.parse(localStorage.getItem(VOTES_KEY) ?? "{}");
    if (raw && typeof raw === "object") {
      for (const [key, value] of Object.entries(raw)) {
        const list = (Array.isArray(value) ? value : [value]).map(v => v === "heart" && !Array.isArray(value) ? "like" : v).filter(isVote);
        if (list.length) result[key] = [...new Set(list)];
      }
    }
    return result;
  } catch { return {}; }
}

export function saveVotes(votes: Record<string, Vote[]>) {
  try { localStorage.setItem(VOTES_KEY, JSON.stringify(votes)); } catch { /* Server deduplication still applies. */ }
}

const KEYS_KEY = "tte-community-edit-keys";
export function readEditKeys(): Record<string, string> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEYS_KEY) ?? "{}");
    const result: Record<string, string> = {};
    if (raw && typeof raw === "object") for (const [k, v] of Object.entries(raw)) if (typeof v === "string" && /^[a-f0-9]{64}$/.test(v)) result[k] = v;
    return result;
  } catch { return {}; }
}
export function saveEditKey(id: string, key: string) {
  try { localStorage.setItem(KEYS_KEY, JSON.stringify({ ...readEditKeys(), [id]: key })); } catch { /* Without storage, editing is unavailable after reload. */ }
}
export function forgetEditKey(id: string) {
  try { const keys = readEditKeys(); delete keys[id]; localStorage.setItem(KEYS_KEY, JSON.stringify(keys)); } catch { /* Optional storage. */ }
}
export function canPost(lastPost: number, now: number) { return now - lastPost >= POST_INTERVAL; }
export function readLastPost() {
  try { return Number(localStorage.getItem(LAST_POST_KEY) ?? 0); } catch { return 0; }
}
export function saveLastPost(now: number) {
  try { localStorage.setItem(LAST_POST_KEY, String(now)); } catch { /* Server guard still applies. */ }
}