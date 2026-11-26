import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Heart, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { communityIcons } from "@/components/community-icons";
import { CommunityAdmin } from "@/components/CommunityAdmin";
import { canonical } from "@/lib/seo";
import { browserToken, canPost, commentSchema, extractHandle, profileUrl, reactionTypes, readLastPost, readVotes, saveLastPost, saveVotes, validHandle, type ProfileType, type Reaction } from "@/lib/community";
import clay from "@/assets/discussion-clay.png";

const title = "Common Ground: sustainability community | True to Earth";
const description = "An open, kind space to talk about sustainability in fashion, beauty, home and everyday life. Say hi, share a thought, a question or a brand you love.";
export const Route = createFileRoute("/discussion")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: canonical("/discussion") }] }),
  component: DiscussionPage,
});

type Comment = {
  id: string; parent_id: string | null; author_name: string | null; body: string; created_at: string;
  profile_type: string | null; profile_handle: string | null; like_count: number; pinned: boolean; is_creator: boolean;
};
type ReactionCount = { comment_id: string; reaction: string; count: number };
type ReplyTarget = { parent: string; name: string; mention: string };
const KEY = ["community-comments"];
const SELECT = "id,parent_id,author_name,body,created_at,profile_type,profile_handle,like_count,pinned,is_creator";
const communityQuery = {
  queryKey: KEY,
  queryFn: async () => {
    const [comments, reactions] = await Promise.all([
      supabase.from("discussion_comments").select(SELECT).order("pinned", { ascending: false }).order("created_at", { ascending: false }).limit(500),
      supabase.from("discussion_reactions").select("comment_id,reaction,count").gt("count", 0),
    ]);
    if (comments.error) throw comments.error;
    if (reactions.error) throw reactions.error;
    return { comments: comments.data as Comment[], reactions: reactions.data as ReactionCount[] };
  },
  refetchInterval: 30_000,
};

function timeAgo(iso: string) {
  const seconds = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} h ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function ReactionControl({ comment, counts, selected, onSelect }: { comment: Comment; counts: ReactionCount[]; selected: Reaction | undefined; onSelect: (id: string, reaction: Reaction) => void }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressed = useRef(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelTimer = () => { if (timer.current) clearTimeout(timer.current); };
  useEffect(() => () => { cancelTimer(); if (hoverTimer.current) clearTimeout(hoverTimer.current); }, []);
  return <div className="flex flex-col items-end">
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className={`h-11 w-11 rounded-full ${selected ? "text-secondary" : "text-muted-foreground"}`} aria-label={`Like comment by ${comment.author_name || "Anonymous"}`} aria-pressed={selected === "heart"}
          onPointerEnter={e => { if (e.pointerType === "mouse") { if (hoverTimer.current) clearTimeout(hoverTimer.current); setOpen(true); } }}
          onPointerLeave={() => { hoverTimer.current = setTimeout(() => setOpen(false), 200); }}
          onPointerDown={e => { if (e.pointerType !== "mouse") { longPressed.current = false; timer.current = setTimeout(() => { longPressed.current = true; setOpen(true); }, 450); } }}
          onPointerUp={cancelTimer} onPointerCancel={cancelTimer}
          onClick={e => { e.preventDefault(); if (!longPressed.current) { onSelect(comment.id, "heart"); setOpen(false); } longPressed.current = false; }}>
          <Heart className={selected === "heart" ? "fill-current" : ""} />
        </Button>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" sideOffset={4} collisionPadding={8} className="flex w-auto gap-0 rounded-full p-1.5 shadow-soft" onOpenAutoFocus={e => e.preventDefault()}
        onPointerEnter={() => { if (hoverTimer.current) clearTimeout(hoverTimer.current); }} onPointerLeave={() => setOpen(false)}>
        {reactionTypes.map(r => <Button key={r} variant="ghost" size="icon" className={`h-11 w-11 rounded-full ${selected === r ? "bg-accent" : ""}`} title={r === "clap" ? "Clapping hands" : r === "bulb" ? "Light bulb" : r} aria-label={`React with ${r}`} onClick={() => { onSelect(comment.id, r); setOpen(false); }}><img src={communityIcons[r]} alt="" className="h-7 w-7 object-contain" /></Button>)}
      </PopoverContent>
    </Popover>
    <span className="sr-only">{counts.reduce((sum, r) => sum + r.count, comment.like_count)} reactions</span>
  </div>;
}

function CommentRow({ c, counts, selected, onSelect, onReply, admin }: { c: Comment; counts: ReactionCount[]; selected: Reaction | undefined; onSelect: (id: string, r: Reaction) => void; onReply: (c: Comment) => void; admin: boolean }) {
  const qc = useQueryClient();
  const name = c.author_name || "Anonymous";
  const type = c.profile_type === "instagram" || c.profile_type === "linkedin" ? c.profile_type : null;
  const href = type && c.profile_handle && c.author_name ? profileUrl(type, c.profile_handle) : null;
  const action = useMutation({
    mutationFn: async (kind: "delete" | "pin" | "creator") => {
      const result = kind === "delete"
        ? await supabase.from("discussion_comments").delete().eq("id", c.id).select("id")
        : await supabase.from("discussion_comments").update(kind === "pin" ? { pinned: !c.pinned } : { is_creator: !c.is_creator }).eq("id", c.id).select("id");
      if (result.error || !result.data?.length) throw new Error("This action requires admin access.");
    },
    onSuccess: () => { void qc.invalidateQueries({ queryKey: KEY }); },
    onError: (e: Error) => toast.error(e.message),
  });
  return <article className="flex min-w-0 items-start gap-3 py-3" aria-label={`Comment by ${name}`}>
    <span aria-hidden className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-sm ${c.author_name ? "bg-accent text-foreground" : "bg-muted text-muted-foreground"}`}>{c.author_name ? name.charAt(0).toUpperCase() : "·"}</span>
    <div className="min-w-0 flex-1">
      {c.pinned && <div className="mb-1 text-xs text-muted-foreground">Pinned</div>}
      <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed [overflow-wrap:anywhere]">
        {href ? <a href={href} target="_blank" rel="nofollow noopener noreferrer ugc" className="font-semibold hover:text-primary">{name}</a> : <span className={`font-semibold ${c.author_name ? "" : "text-muted-foreground"}`}>{name}</span>}
        {href && type && <img src={communityIcons[type]} alt={type === "instagram" ? "Instagram profile" : "LinkedIn profile"} className="mx-1 inline-block h-4 w-4 align-middle object-contain" />}
        {c.is_creator && <span className="mx-1 inline-block rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">Creator</span>}
        {" "}{c.body}
      </p>
      <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
        <time dateTime={c.created_at}>{timeAgo(c.created_at)}</time>
        {c.like_count > 0 && <><span>·</span><span>{c.like_count} {c.like_count === 1 ? "like" : "likes"}</span></>}
        <span>·</span><Button variant="link" className="h-9 px-0 text-xs text-muted-foreground" onClick={() => onReply(c)}>Reply</Button>
        {admin && <><Button variant="link" className="h-9 px-0 text-xs text-muted-foreground" disabled={action.isPending} onClick={() => action.mutate("pin")}>{c.pinned ? "Unpin" : "Pin"}</Button><Button variant="link" className="h-9 px-0 text-xs text-muted-foreground" disabled={action.isPending} onClick={() => action.mutate("creator")}>{c.is_creator ? "Remove Creator" : "Mark Creator"}</Button><Button variant="link" className="h-9 px-0 text-xs text-destructive" disabled={action.isPending} onClick={() => { if (confirm("Delete this comment and its replies?")) action.mutate("delete"); }}>Delete</Button></>}
      </div>
      {counts.length > 0 && <div className="flex flex-wrap gap-1">{counts.map(r => reactionTypes.includes(r.reaction as Reaction) && <Button variant="ghost" key={r.reaction} className={`h-8 gap-1 rounded-full px-2 text-xs ${selected === r.reaction ? "bg-accent" : "bg-muted/60"}`} aria-label={`${r.reaction}: ${r.count}`} onClick={() => onSelect(c.id, r.reaction as Reaction)}><img src={communityIcons[r.reaction as Reaction]} alt="" className="h-5 w-5 object-contain" />{r.count}</Button>)}</div>}
    </div>
    <ReactionControl comment={c} counts={counts} selected={selected} onSelect={onSelect} />
  </article>;
}

function Composer({ target, onCancel, onPosted, inputRef }: { target: ReplyTarget | null; onCancel: () => void; onPosted: () => void; inputRef: React.RefObject<HTMLTextAreaElement | null> }) {
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [focused, setFocused] = useState(false);
  const [type, setType] = useState<ProfileType | null>(null);
  const [handle, setHandle] = useState("");
  const [error, setError] = useState("");
  const namePresent = Boolean(name.trim());
  const extracted = type ? extractHandle(type, handle) : "";
  const invalid = Boolean(namePresent && type && handle && !validHandle(type, extracted));
  const m = useMutation({
    mutationFn: async () => {
      const parsed = commentSchema.safeParse({ name, body: target?.mention ? `${target.mention}${body}` : body });
      if (!parsed.success) throw new Error(parsed.error.issues[0]?.message || "Please check your comment.");
      if (!canPost(readLastPost(), Date.now())) throw new Error("Please wait 20 seconds between comments.");
      if (namePresent && type && !validHandle(type, extracted)) throw new Error("Enter a valid profile username, or deselect the profile option.");
      const { error } = await supabase.rpc("post_community_comment", { _token: browserToken(), _body: parsed.data.body, ...(parsed.data.name ? { _name: parsed.data.name } : {}), ...(target ? { _parent: target.parent } : {}), ...(namePresent && type ? { _profile_type: type, _profile_handle: extracted } : {}) });
      if (error) throw new Error(error.message.includes("20 seconds") ? "Please wait 20 seconds between comments." : "Could not post. Please try again.");
      saveLastPost(Date.now());
    },
    onSuccess: () => { setBody(""); setError(""); if (inputRef.current) inputRef.current.style.height = "44px"; onPosted(); toast.success(target ? "Reply posted" : "Thanks for sharing"); },
    onError: (e: Error) => setError(e.message),
  });
  return <form onSubmit={e => { e.preventDefault(); setError(""); m.mutate(); }} className="sticky bottom-0 z-30 mt-8 rounded-2xl border border-border bg-background/95 px-3 py-3 shadow-soft backdrop-blur-sm sm:px-4" onFocus={() => setFocused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
    {target && <div className="mb-2 flex items-center justify-between pl-12 text-xs text-muted-foreground"><span>Replying to {target.name}</span><Button type="button" variant="ghost" size="icon" className="h-8 w-8" aria-label="Cancel reply" onClick={onCancel}><X /></Button></div>}
    <div className="flex items-end gap-3">
      <span aria-hidden className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted font-serif text-muted-foreground">{name.trim().charAt(0).toUpperCase() || "·"}</span>
      <textarea ref={inputRef} value={body} maxLength={1000 - (target?.mention.length ?? 0)} rows={1} placeholder="Add a comment…" aria-label="Add a comment" className="min-h-11 max-h-[112px] min-w-0 flex-1 resize-none overflow-y-auto bg-transparent py-3 text-base leading-[22px] outline-none placeholder:text-muted-foreground" onChange={e => { setBody(e.target.value); e.target.style.height = "44px"; e.target.style.height = `${Math.min(112, e.target.scrollHeight)}px`; }} />
      <Button variant="link" type="submit" className="mb-0 h-11 px-2 text-primary" disabled={!body.trim() || m.isPending || invalid}>{m.isPending ? "Posting…" : "Post"}</Button>
    </div>
    <div className={`grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${focused || body || target ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
      <div className="min-h-0 overflow-hidden"><div className="mt-2 flex flex-wrap items-center gap-2 sm:pl-12">
        <input value={name} onChange={e => { setName(e.target.value); if (!e.target.value.trim()) { setType(null); setHandle(""); } }} maxLength={60} placeholder="Your name (optional)" aria-label="Your name (optional)" className="min-h-11 min-w-0 flex-1 basis-44 rounded-full border border-border bg-card px-3 text-sm outline-none focus:ring-1 focus:ring-primary" />
        {namePresent && <><div className="flex gap-1">{(["instagram", "linkedin"] as const).map(p => <Button type="button" key={p} variant="outline" size="sm" className={`min-h-11 rounded-full px-3 ${type === p ? "bg-accent" : "bg-transparent"}`} aria-pressed={type === p} onClick={() => { setType(type === p ? null : p); setHandle(""); }}>{p === "instagram" ? "Instagram" : "LinkedIn"}</Button>)}</div>
        {type && <input value={handle} onChange={e => setHandle(e.target.value)} onBlur={() => { if (!invalid) setHandle(extracted); }} aria-label="Profile username" placeholder="your username" maxLength={300} className="min-h-11 min-w-0 flex-1 basis-40 rounded-full border border-border bg-card px-3 text-sm outline-none focus:ring-1 focus:ring-primary" />}</>}
      </div></div>
    </div>
    {(error || invalid) && <p role="alert" className="mt-2 text-xs text-destructive sm:pl-12">{invalid ? "Enter a valid profile username or profile link." : error}</p>}
  </form>;
}

function DiscussionPage() {
  const qc = useQueryClient();
  const { data, isLoading, isError } = useQuery(communityQuery);
  const [target, setTarget] = useState<ReplyTarget | null>(null);
  const [openThreads, setOpenThreads] = useState<Set<string>>(new Set());
  const [votes, setVotes] = useState<Record<string, Reaction>>({});
  const [admin, setAdmin] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const inFlight = useRef(new Set<string>());
  useEffect(() => {
    setVotes(readVotes());
    const check = async () => {
      const { data: session } = await supabase.auth.getSession();
      if (!session.session) { setAdmin(false); return; }
      const { data: allowed } = await supabase.rpc("has_role", { _user_id: session.session.user.id, _role: "admin" });
      setAdmin(allowed === true);
    };
    void check();
    const { data: subscription } = supabase.auth.onAuthStateChange(() => { setTimeout(() => { void check(); }, 0); });
    return () => subscription.subscription.unsubscribe();
  }, []);
  const { top, byParent } = useMemo(() => {
    const byParent = new Map<string, Comment[]>();
    const top: Comment[] = [];
    for (const c of data?.comments ?? []) {
      if (c.parent_id) byParent.set(c.parent_id, [c, ...(byParent.get(c.parent_id) ?? [])]);
      else top.push(c);
    }
    return { top, byParent };
  }, [data]);
  const select = async (id: string, reaction: Reaction) => {
    if (inFlight.current.has(id)) return;
    inFlight.current.add(id);
    try {
      const { data: selected, error } = await supabase.rpc("toggle_community_reaction", { _id: id, _token: browserToken(), _reaction: reaction });
      if (error) throw error;
      setVotes(current => { const next = { ...current }; if (selected && reactionTypes.includes(selected as Reaction)) next[id] = selected as Reaction; else delete next[id]; saveVotes(next); return next; });
      await qc.invalidateQueries({ queryKey: KEY });
    } catch { toast.error("Could not react. Please try again."); } finally { inFlight.current.delete(id); }
  };
  const reply = (c: Comment) => {
    const parent = c.parent_id ?? c.id;
    setOpenThreads(current => new Set(current).add(parent));
    setTarget({ parent, name: c.author_name || "Anonymous", mention: c.parent_id ? `@${c.author_name || "Anonymous"} ` : "" });
    inputRef.current?.focus({ preventScroll: true });
    inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const row = (c: Comment) => <CommentRow key={c.id} c={c} counts={(data?.reactions ?? []).filter(r => r.comment_id === c.id)} selected={votes[c.id]} onSelect={(id, r) => { void select(id, r); }} onReply={reply} admin={admin} />;
  return <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 md:py-16">
    <header className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0"><div className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">COMMUNITY</div><h1 className="mt-2 font-serif text-4xl leading-tight text-foreground sm:text-5xl">Common Ground</h1><p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">An open, kind space to talk about sustainability in fashion, beauty, home and everyday life.<br />Say hi, share a thought, a question or a brand you love.</p></div>
      <img src={clay} alt="" width={1024} height={1024} className="w-[125.44px] shrink-0 sm:w-[161.28px]" />
    </header>
    <section className="mt-10" aria-label="Conversations"><h2 className="font-serif text-2xl">Conversations <span className="text-base text-muted-foreground">({top.length})</span></h2>
      {isLoading && <p className="mt-6 text-sm text-muted-foreground">Loading…</p>}
      {isError && <p role="alert" className="mt-6 text-sm text-destructive">Comments could not load. Please refresh.</p>}
      {!isLoading && !isError && top.length === 0 && <p className="mt-6 text-sm text-muted-foreground">No comments yet. Be the first to start the conversation.</p>}
      <div className="mt-5 space-y-3">{top.map(c => { const replies = byParent.get(c.id) ?? []; return <div key={c.id}>{row(c)}{replies.length > 0 && <Button variant="link" className="ml-12 min-h-11 px-0 text-xs text-muted-foreground" onClick={() => setOpenThreads(current => { const next = new Set(current); if (next.has(c.id)) next.delete(c.id); else next.add(c.id); return next; })}>{openThreads.has(c.id) ? "Hide replies" : `View ${replies.length} ${replies.length === 1 ? "reply" : "replies"}`}</Button>}{openThreads.has(c.id) && <div className="ml-8 sm:ml-12">{replies.map(row)}</div>}</div>; })}</div>
    </section>
    <Composer target={target} inputRef={inputRef} onCancel={() => setTarget(null)} onPosted={() => { setTarget(null); void qc.invalidateQueries({ queryKey: KEY }); }} />
    {!admin && <CommunityAdmin />}
  </div>;
}
