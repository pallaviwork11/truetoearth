import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { canonical } from "@/lib/seo";
import clay from "@/assets/discussion-clay.png";

const title = "Discussion: talk sustainability and fashion | True to Earth";
const description = "An open space to share thoughts and questions on sustainability, fashion and conscious living. Post with your name or stay anonymous.";

export const Route = createFileRoute("/discussion")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: canonical("/discussion") }],
  }),
  component: DiscussionPage,
});

type Comment = { id: string; parent_id: string | null; author_name: string | null; body: string; created_at: string };

const schema = z.object({
  author_name: z.string().trim().max(60, "Name must be 60 characters or fewer"),
  body: z.string().trim().min(2, "Write at least a few words").max(2000, "Keep it under 2000 characters"),
});

const KEY = ["discussion"];
const TOKENS = "tte-discussion-tokens";
function getTokens(): Record<string, string> {
  try { return JSON.parse(localStorage.getItem(TOKENS) || "{}"); } catch { return {}; }
}
async function sha256Hex(t: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
}

function DeleteButton({ id }: { id: string }) {
  const qc = useQueryClient();
  const token = typeof window === "undefined" ? undefined : getTokens()[id];
  const m = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.rpc("delete_discussion_comment", { _id: id, _token: token! });
      if (error || !data) throw new Error("Could not delete. Please try again.");
      const t = getTokens(); delete t[id]; localStorage.setItem(TOKENS, JSON.stringify(t));
    },
    onSuccess: () => { toast.success("Deleted"); qc.invalidateQueries({ queryKey: KEY }); },
    onError: (e: Error) => toast.error(e.message),
  });
  if (!token) return null;
  return (
    <button type="button" disabled={m.isPending}
      onClick={() => { if (confirm("Delete this message? Replies under it will be removed too.")) m.mutate(); }}
      className="ml-4 min-h-9 text-sm font-medium text-muted-foreground hover:text-destructive">
      {m.isPending ? "Deleting…" : "Delete"}
    </button>
  );
}

function timeAgo(iso: string) {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function Composer({ parentId, onDone, compact, initialBody = "" }: { parentId?: string; onDone?: () => void; compact?: boolean; initialBody?: string }) {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [anon, setAnon] = useState(false);
  const [body, setBody] = useState(initialBody);
  const m = useMutation({
    mutationFn: async () => {
      const parsed = schema.safeParse({ author_name: anon ? "" : name, body });
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Check your comment");
      const token = Array.from(crypto.getRandomValues(new Uint8Array(32))).map((x) => x.toString(16).padStart(2, "0")).join("");
      const { data, error } = await supabase.from("discussion_comments").insert({
        body: parsed.data.body,
        author_name: parsed.data.author_name || null,
        parent_id: parentId ?? null,
        delete_token_hash: await sha256Hex(token),
      }).select("id").single();
      if (error || !data) throw new Error("Could not post. Please try again.");
      const t = getTokens(); t[data.id] = token; localStorage.setItem(TOKENS, JSON.stringify(t));
    },
    onSuccess: () => {
      setBody("");
      toast.success(parentId ? "Reply posted" : "Thanks for sharing");
      qc.invalidateQueries({ queryKey: KEY });
      onDone?.();
    },
    onError: (e: Error) => toast.error(e.message),
  });
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); m.mutate(); }}
      className={compact ? "mt-3 space-y-3" : "space-y-4 rounded-2xl border border-border bg-card p-5 shadow-soft sm:p-6"}
    >
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        maxLength={2000}
        rows={compact ? 3 : 4}
        placeholder={parentId ? "Write a reply…" : "Share a thought, a question, a brand you love…"}
        aria-label={parentId ? "Your reply" : "Your comment"}
        className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
      />
      <div className="flex flex-wrap items-center gap-3">
        <input
          value={anon ? "" : name}
          onChange={(e) => setName(e.target.value)}
          disabled={anon}
          maxLength={60}
          placeholder="Your name (optional)"
          aria-label="Your name"
          className="min-h-11 flex-1 basis-48 rounded-full border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50"
        />
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm text-muted-foreground">
          <input type="checkbox" checked={anon} onChange={(e) => setAnon(e.target.checked)} className="h-4 w-4 accent-primary" />
          Post anonymously
        </label>
        <Button type="submit" disabled={m.isPending} className="min-h-11 rounded-full bg-foreground px-6 text-card hover:bg-foreground/90">
          {m.isPending ? "Posting…" : parentId ? "Reply" : "Post"}
        </Button>
      </div>
    </form>
  );
}

function CommentItem({ c, replies }: { c: Comment; replies: Comment[] }) {
  const [replying, setReplying] = useState(false);
  const [open, setOpen] = useState(false);
  const [mention, setMention] = useState("");
  const startReply = (to?: Comment) => {
    setMention(to && to.id !== c.id ? `@${to.author_name || "Anonymous"} ` : "");
    setReplying(true);
    setOpen(true);
  };
  return (
    <article className="border-b border-border/60 py-6 last:border-0">
      <Meta c={c} />
      <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-foreground/90">{c.body}</p>
      <button type="button" onClick={() => (replying ? setReplying(false) : startReply())} className="mt-2 min-h-9 text-sm font-medium text-primary hover:underline">
        {replying ? "Cancel" : "Reply"}
      </button>
      <DeleteButton id={c.id} />
      {replies.length > 0 && (
        <button type="button" onClick={() => setOpen((v) => !v)} className="mt-1 flex min-h-9 items-center gap-3 text-sm font-medium text-muted-foreground hover:text-foreground">
          <span aria-hidden className="h-px w-8 bg-border" />
          {open ? "Hide replies" : `View ${replies.length === 1 ? "1 reply" : `all ${replies.length} replies`}`}
        </button>
      )}
      {open && replies.length > 0 && (
        <div className="mt-3 space-y-4 border-l-2 border-secondary/50 pl-4 sm:pl-6">
          {replies.map((r) => (
            <div key={r.id}>
              <Meta c={r} />
              <p className="mt-1.5 whitespace-pre-line text-[15px] leading-relaxed text-foreground/90">{r.body}</p>
              <button type="button" onClick={() => startReply(r)} className="mt-1 min-h-9 text-sm font-medium text-primary hover:underline">Reply</button>
              <DeleteButton id={r.id} />
            </div>
          ))}
        </div>
      )}
      {replying && <Composer key={mention} parentId={c.id} initialBody={mention} compact onDone={() => setReplying(false)} />}
    </article>
  );
}

function Meta({ c }: { c: Comment }) {
  const name = c.author_name || "Anonymous";
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-serif text-sm text-foreground">
        {name.charAt(0).toUpperCase()}
      </span>
      <div className="leading-tight">
        <div className={`text-sm font-medium ${c.author_name ? "text-foreground" : "italic text-muted-foreground"}`}>{name}</div>
        <div className="text-xs text-muted-foreground">{timeAgo(c.created_at)}</div>
      </div>
    </div>
  );
}

function DiscussionPage() {
  const { data, isLoading, isError } = useQuery({
    queryKey: KEY,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("discussion_comments")
        .select("id,parent_id,author_name,body,created_at")
        .order("created_at", { ascending: false })
        .limit(500);
      if (error) throw error;
      return data as Comment[];
    },
  });
  const { top, byParent } = useMemo(() => {
    const byParent = new Map<string, Comment[]>();
    const top: Comment[] = [];
    for (const c of data ?? []) {
      if (c.parent_id) byParent.set(c.parent_id, [c, ...(byParent.get(c.parent_id) ?? [])]);
      else top.push(c);
    }
    return { top, byParent };
  }, [data]);

  return (
    <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 md:py-16">
      <header className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">Community</div>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-foreground sm:text-5xl">Discussion</h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            An open, kind space to talk about sustainability, fashion and living a little lighter. Ask questions, share what you've learned, or tell us about a brand that got it right. Use your name or stay anonymous.
          </p>
        </div>
        <img src={clay} alt="" width={1024} height={1024} className="w-28 shrink-0 sm:w-36" />
      </header>

      <section className="mt-10">
        <Composer />
      </section>

      <section className="mt-10" aria-label="Comments">
        <h2 className="font-serif text-2xl text-foreground">
          Conversations{data ? <span className="ml-2 text-base text-muted-foreground">({data.length})</span> : null}
        </h2>
        {isLoading && <p className="mt-6 text-sm text-muted-foreground">Loading…</p>}
        {isError && <p className="mt-6 text-sm text-destructive">Comments could not load. Please refresh.</p>}
        {!isLoading && !isError && top.length === 0 && (
          <p className="mt-6 text-sm text-muted-foreground">No comments yet. Be the first to start the conversation.</p>
        )}
        <div className="mt-2">
          {top.map((c) => <CommentItem key={c.id} c={c} replies={byParent.get(c.id) ?? []} />)}
        </div>
      </section>
    </div>
  );
}
