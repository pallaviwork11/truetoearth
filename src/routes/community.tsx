import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SmilePlus, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { anonymousLeaf, communityIcons } from "@/components/community-icons";
import { BrandGlyph } from "@/components/BrandGlyphs";
import { canonical } from "@/lib/seo";
import { browserToken, canPost, commentSchema, extractHandle, forgetEditKey, profileUrl, reactionLabels, reactionTypes, readEditKeys, readLastPost, saveEditKey, saveLastPost, validHandle, type ProfileType, type Reaction as Vote } from "@/lib/community";
import { markOwnReactions, readOwnReactions, reactorId, reactorName, saveOwnReaction, saveReactorName, type OwnReaction } from "@/lib/named-reactions";
import { ReactionChip } from "@/components/ReactionChip";
import clay from "@/assets/discussion-clay.png";
import { deletedThreadIds } from "@/lib/community-deletion";
import { useAdminSession } from "@/components/AdminSession";

const title = "The Thread: Community | True to Earth";
const description = "An open, kind space to talk about sustainability in fashion, beauty, home and everyday life. Say hi, share a thought, a question or a brand you love.";
export const Route = createFileRoute("/community")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: canonical("/community") }] }),
  component: DiscussionPage,
});

type Comment = {
  id: string; parent_id: string | null; author_name: string | null; body: string; created_at: string;
  profile_type: string | null; profile_handle: string | null; pinned: boolean; is_creator: boolean; edited_at: string | null; deleted: boolean;
};
type ReactionCount = { comment_id: string; reaction: string; reactor_name: string; is_self: boolean; created_at: string };
type ReplyTarget = { parent: string; name: string; mention: string };
const KEY = ["community-comments"];
const SELECT = "id,parent_id,author_name,body,created_at,profile_type,profile_handle,pinned,is_creator,edited_at,deleted";
const communityQuery = {
  queryKey: KEY,
  queryFn: async () => {
    const comments = await supabase.from("discussion_comments").select(SELECT).order("pinned", { ascending: false }).order("created_at", { ascending: false }).limit(500);
    if (comments.error) throw comments.error;
    const reactions = await supabase.rpc("public_comment_reactions", { _comment_ids: comments.data.map(c => c.id) });
    if (reactions.error) throw reactions.error;
    return { comments: comments.data as Comment[], reactions: reactions.data };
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

function ReactionPicker({ mine, onToggle, id }: { mine: Vote[]; onToggle: (id: string, v: Vote) => void; id: string }) {
  const [open, setOpen] = useState(false);
  return <Popover open={open} onOpenChange={setOpen}>
    <PopoverTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-muted/60 text-muted-foreground" aria-label="Add reaction"><SmilePlus className="h-4 w-4" /></Button></PopoverTrigger>
    <PopoverContent side="top" align="start" sideOffset={4} collisionPadding={8} className="flex w-auto max-w-[calc(100vw-16px)] flex-wrap gap-0 rounded-3xl p-1.5 shadow-soft" onOpenAutoFocus={e => e.preventDefault()}>
      {reactionTypes.map(r => <Button key={r} variant="ghost" size="icon" className={`h-11 w-11 rounded-full ${mine.includes(r) ? "bg-accent" : ""}`} title={reactionLabels[r]} aria-label={`React with ${reactionLabels[r]}`} aria-pressed={mine.includes(r)} onClick={() => { onToggle(id, r); setOpen(false); }}><img src={communityIcons[r]} alt="" className="h-7 w-7 object-contain" /></Button>)}
    </PopoverContent>
  </Popover>;
}

function Avatar({ name }: { name: string | null }) {
  return <span aria-hidden className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-serif text-sm ${name ? "bg-accent text-foreground" : "bg-muted text-muted-foreground"}`}>{name ? name.charAt(0).toUpperCase() : <img src={anonymousLeaf} alt="" className="h-6 w-6 object-contain" />}</span>;
}

function CommentRow({ c, counts, mine, onToggle, onReply, onDeleted, replyCount, admin, editKey }: { c: Comment; counts: ReactionCount[]; mine: Vote[]; onToggle: (id: string, v: Vote) => void; onReply: (c: Comment) => void; onDeleted: (id: string) => void; replyCount: number; admin: boolean; editKey: string | undefined }) {
  const qc = useQueryClient();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(c.body);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const name = c.author_name || "Anonymous";
  const type = c.profile_type === "instagram" || c.profile_type === "linkedin" ? c.profile_type : null;
  const href = type && c.profile_handle && c.author_name ? profileUrl(type, c.profile_handle) : null;
  const canChange = !c.deleted && (admin || Boolean(editKey));
  const action = useMutation({
    mutationFn: async (kind: "delete" | "edit" | "pin" | "creator") => {
      if (kind === "edit") {
        const text = draft.trim();
        if (text.length < 2 || text.length > 1000) throw new Error("Comments must be 2 to 1,000 characters.");
        const { error } = await supabase.rpc("edit_comment", { _id: c.id, _key: editKey ?? "", _new_text: text });
        if (error) throw new Error("Could not save your edit.");
        return;
      }
      if (kind === "delete") {
        const { data: removed, error } = await supabase.rpc("delete_comment", { _id: c.id, _key: editKey ?? "" });
        if (error || !removed) throw new Error("Could not delete this comment.");
        forgetEditKey(c.id);
        return;
      }
      const result = await supabase.from("discussion_comments").update(kind === "pin" ? { pinned: !c.pinned } : { is_creator: !c.is_creator }).eq("id", c.id).select("id");
      if (result.error || !result.data?.length) throw new Error("This action requires admin access.");
    },
    onSuccess: (_d, kind) => { if (kind === "edit") setEditing(false); if (kind === "delete") onDeleted(c.id); void qc.invalidateQueries({ queryKey: KEY }); },
    onError: (e: Error) => toast.error(e.message),
  });
  const link = "h-9 px-0 text-xs text-muted-foreground";
  if (c.deleted) return null;
  return <article id={`comment-${c.id}`} className="flex min-w-0 scroll-mt-24 items-start gap-3 py-3" aria-label={`Comment by ${name}`}>
    <span className="mt-1"><Avatar name={c.deleted ? null : c.author_name} /></span>
    <div className="min-w-0 flex-1">
      {c.pinned && <div className="mb-1 text-xs text-muted-foreground">Pinned</div>}
      {editing ? <form className="flex flex-col gap-2" onSubmit={e => { e.preventDefault(); action.mutate("edit"); }}>
        <input value={draft} onChange={e => setDraft(e.target.value)} maxLength={1000} autoFocus aria-label="Edit comment" className="min-h-11 w-full rounded-full border border-border bg-card px-4 text-base outline-none focus:ring-1 focus:ring-primary" />
        <div className="flex gap-2"><Button type="submit" size="sm" className="min-h-9 rounded-full" disabled={action.isPending}>Save</Button><Button type="button" variant="ghost" size="sm" className="min-h-9 rounded-full" onClick={() => { setEditing(false); setDraft(c.body); }}>Cancel</Button></div>
      </form> : <p className="whitespace-pre-wrap break-words text-[15px] leading-relaxed [overflow-wrap:anywhere]">
        {href ? <a href={href} target="_blank" rel="nofollow noopener noreferrer ugc" className="font-semibold hover:text-primary">{name}</a> : <span className={`font-semibold ${c.author_name ? "" : "text-muted-foreground"}`}>{name}</span>}
        {href && type && <a href={href} target="_blank" rel="nofollow noopener noreferrer ugc"><BrandGlyph type={type} /></a>}
        {c.is_creator && <span className="mx-1 inline-block rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">Creator</span>}
        {" "}{c.body}
      </p>}
      <div className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
        <time dateTime={c.created_at}>{timeAgo(c.created_at)}</time>
        {c.edited_at && !c.deleted && <span>· edited</span>}
        {!c.deleted && <><span>·</span><Button variant="link" className={link} onClick={() => onReply(c)}>Reply</Button></>}
        {canChange && !editing && <Button variant="link" className={link} onClick={() => { setDraft(c.body); setEditing(true); }}>Edit</Button>}
        {canChange && !confirmDelete && <Button variant="link" className="h-9 px-0 text-xs text-destructive" disabled={action.isPending} onClick={() => setConfirmDelete(true)}>Delete</Button>}
        {admin && <><Button variant="link" className={link} disabled={action.isPending} onClick={() => action.mutate("pin")}>{c.pinned ? "Unpin" : "Pin"}</Button><Button variant="link" className={link} disabled={action.isPending} onClick={() => action.mutate("creator")}>{c.is_creator ? "Remove Creator" : "Creator"}</Button></>}
      </div>
      {confirmDelete && <div className="my-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs" role="group" aria-label="Confirm deletion">
        <span>Delete this comment?{replyCount > 0 && <span className="ml-1 text-muted-foreground">This also deletes {replyCount} {replyCount === 1 ? "reply" : "replies"}.</span>}</span>
        <Button variant="link" className="min-h-11 px-0 text-xs text-destructive" disabled={action.isPending} onClick={() => action.mutate("delete")}>{action.isPending ? "Deleting…" : "Delete"}</Button>
        <Button variant="link" className="min-h-11 px-0 text-xs text-muted-foreground" disabled={action.isPending} onClick={() => setConfirmDelete(false)}>Cancel</Button>
      </div>}
      {!c.deleted && <div className="flex flex-wrap items-center gap-1">
        {reactionTypes.map(r => { const reactors = counts.filter(x => x.reaction === r); return reactors.length ? <ReactionChip key={r} reaction={r} reactors={reactors} onToggle={() => onToggle(c.id, r)} /> : null; })}
        <ReactionPicker id={c.id} mine={mine} onToggle={onToggle} />
      </div>}
    </div>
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
      const { data: created, error } = await supabase.rpc("create_community_comment", { _token: browserToken(), _body: parsed.data.body, ...(parsed.data.name ? { _name: parsed.data.name } : {}), ...(target ? { _parent: target.parent } : {}), ...(namePresent && type ? { _profile_type: type, _profile_handle: extracted } : {}) });
      if (error) throw new Error(error.message.includes("20 seconds") ? "Please wait 20 seconds between comments." : "Could not post. Please try again.");
      saveLastPost(Date.now());
      saveReactorName(parsed.data.name);
      const result = created as { id?: string; edit_key?: string } | null;
      if (result?.id && result.edit_key) saveEditKey(result.id, result.edit_key);
    },
    onSuccess: () => { setBody(""); setError(""); if (inputRef.current) inputRef.current.style.height = "44px"; onPosted(); toast.success(target ? "Reply posted" : "Thanks for sharing"); },
    onError: (e: Error) => setError(e.message),
  });
  return <form onSubmit={e => { e.preventDefault(); setError(""); m.mutate(); }} className="sticky bottom-0 z-30 mt-8 rounded-2xl border border-border bg-background/95 px-3 py-3 shadow-soft backdrop-blur-sm sm:px-4" onFocus={() => setFocused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
    {target && <div className="mb-2 flex items-center justify-between pl-12 text-xs text-muted-foreground"><span>Replying to {target.name}</span><Button type="button" variant="ghost" size="icon" className="h-8 w-8" aria-label="Cancel reply" onClick={onCancel}><X /></Button></div>}
    <div className="flex items-end gap-3">
      <span className="mb-1"><Avatar name={name.trim() || null} /></span>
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
  const [keys, setKeys] = useState<Record<string, string>>({});
  const admin = useAdminSession();
  const [own, setOwn] = useState<OwnReaction[]>([]);
  const reactions = useMemo(() => markOwnReactions(data?.reactions ?? [], own), [data?.reactions, own]);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const inFlight = useRef(new Set<string>());
  useEffect(() => {
    setKeys(readEditKeys());
    setOwn(readOwnReactions());
  }, []);
  useEffect(() => {
    const followAnchor = () => {
      const id = window.location.hash.slice(1);
      if (!id.startsWith("comment-")) return;
      const comment = data?.comments.find(c => `comment-${c.id}` === id);
      if (comment?.parent_id) setOpenThreads(current => new Set(current).add(comment.parent_id ?? ""));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "center" }));
    };
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, [data?.comments]);
  const { top, byParent } = useMemo(() => {
    const byParent = new Map<string, Comment[]>();
    const top: Comment[] = [];
    for (const c of data?.comments ?? []) {
      if (c.deleted) continue;
      if (c.parent_id) byParent.set(c.parent_id, [c, ...(byParent.get(c.parent_id) ?? [])]);
      else top.push(c);
    }
    return { top, byParent };
  }, [data]);
  const toggle = async (id: string, vote: Vote) => {
    const flight = `${id}:${vote}`;
    if (inFlight.current.has(flight)) return;
    inFlight.current.add(flight);
    try {
      const mine = reactions.some(r => r.comment_id === id && r.reaction === vote && r.is_self);
      const args = { _comment_id: id, _reactor_id: reactorId(), _reaction: vote, _reactor_name: reactorName() };
      if (mine) {
        const result = await supabase.rpc("remove_reaction", args);
        if (result.error) throw result.error;
        setOwn([...saveOwnReaction(id, vote, null)]);
      } else {
        const result = await supabase.rpc("add_hashed_reaction", args);
        if (result.error) throw result.error;
        setOwn([...saveOwnReaction(id, vote, result.data)]);
      }
      await qc.invalidateQueries({ queryKey: KEY });
    } catch { toast.error("Could not react. Please try again."); } finally { inFlight.current.delete(flight); }
  };
  const reply = (c: Comment) => {
    const parent = c.parent_id ?? c.id;
    setOpenThreads(current => new Set(current).add(parent));
    setTarget({ parent, name: c.author_name || "Anonymous", mention: c.parent_id ? `@${c.author_name || "Anonymous"} ` : "" });
    inputRef.current?.focus({ preventScroll: true });
    inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const onDeleted = (id: string) => {
    const ids = deletedThreadIds(data?.comments ?? [], id);
    for (const removed of ids) forgetEditKey(removed);
    setKeys(readEditKeys());
    setOpenThreads(current => new Set([...current].filter(key => !ids.has(key))));
    setTarget(current => current && ids.has(current.parent) ? null : current);
    void qc.cancelQueries({ queryKey: KEY });
    qc.setQueryData<Awaited<ReturnType<typeof communityQuery.queryFn>>>(KEY, current => current ? {
      comments: current.comments.filter(c => !ids.has(c.id)),
      reactions: current.reactions.filter(r => !ids.has(r.comment_id)),
    } : current);
  };
  const row = (c: Comment) => <CommentRow key={c.id} c={c} counts={reactions.filter(r => r.comment_id === c.id)} mine={reactionTypes.filter(kind => reactions.some(r => r.comment_id === c.id && r.reaction === kind && r.is_self))} onToggle={(id, v) => { void toggle(id, v); }} onReply={reply} onDeleted={onDeleted} replyCount={deletedThreadIds(data?.comments ?? [], c.id).size - 1} admin={admin} editKey={keys[c.id]} />;
  return <div className="mx-auto max-w-3xl px-5 py-10 sm:px-6 md:py-16">
    <header className="flex flex-col-reverse items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0"><div className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">COMMUNITY</div><h1 className="mt-2 font-serif text-4xl leading-tight text-foreground sm:text-5xl">The Thread</h1><p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">An open, kind space to talk about sustainability in fashion, beauty, home and everyday life. Say hi, share a thought, a question or a brand you love.</p></div>
      <img src={clay} alt="" width={1024} height={1024} className="w-[125.44px] shrink-0 sm:w-[161.28px]" />
    </header>
    <section className="mt-10" aria-label="Conversations"><h2 className="font-serif text-2xl">Conversations <span className="text-base text-muted-foreground">({top.length})</span></h2>
      {isLoading && <p className="mt-6 text-sm text-muted-foreground">Loading…</p>}
      {isError && <p role="alert" className="mt-6 text-sm text-destructive">Comments could not load. Please refresh.</p>}
      {!isLoading && !isError && top.length === 0 && <p className="mt-6 text-sm text-muted-foreground">No comments yet. Be the first to start the conversation.</p>}
      <div className="mt-5 space-y-3">{top.map(c => { const replies = byParent.get(c.id) ?? []; return <div key={c.id}>{row(c)}{replies.length > 0 && <Button variant="link" className="ml-12 min-h-11 px-0 text-xs text-muted-foreground" onClick={() => setOpenThreads(current => { const next = new Set(current); if (next.has(c.id)) next.delete(c.id); else next.add(c.id); return next; })}>{openThreads.has(c.id) ? "Hide replies" : `View ${replies.length} ${replies.length === 1 ? "reply" : "replies"}`}</Button>}{openThreads.has(c.id) && <div className="ml-8 sm:ml-12">{replies.map(row)}</div>}</div>; })}</div>
    </section>
    <Composer target={target} inputRef={inputRef} onCancel={() => setTarget(null)} onPosted={() => { setTarget(null); setKeys(readEditKeys()); void qc.invalidateQueries({ queryKey: KEY }); }} />
  </div>;
}
