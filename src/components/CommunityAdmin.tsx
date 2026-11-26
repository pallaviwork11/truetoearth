import { useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function CommunityAdmin() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return <Dialog><DialogTrigger asChild><Button variant="link" className="mt-3 h-11 px-0 text-xs text-muted-foreground">Admin sign in</Button></DialogTrigger><DialogContent className="max-w-sm rounded-2xl">
    <DialogTitle className="font-serif text-2xl">Admin sign in</DialogTitle>
    <DialogDescription>Enter your email to receive a sign-in link.</DialogDescription>
    <form className="space-y-3" onSubmit={async e => {
      e.preventDefault();
      const parsed = z.email().max(255).safeParse(email.trim());
      if (!parsed.success) { setMessage("Enter a valid email address."); return; }
      setBusy(true);
      try {
        const { error } = await supabase.auth.signInWithOtp({ email: parsed.data, options: { emailRedirectTo: `${window.location.origin}/discussion` } });
        setMessage(error ? "Could not send a sign-in link. Please try again." : "Check your email for your sign-in link.");
      } catch { setMessage("Could not send a sign-in link. Please try again."); } finally { setBusy(false); }
    }}><input type="email" value={email} onChange={e => setEmail(e.target.value)} required maxLength={255} aria-label="Admin email" placeholder="Your email" className="min-h-11 w-full rounded-full border border-border bg-card px-4 text-base outline-none focus:ring-1 focus:ring-primary" /><Button type="submit" disabled={busy} className="min-h-11 w-full rounded-full">{busy ? "Sending…" : "Send sign-in link"}</Button>{message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}</form>
  </DialogContent></Dialog>;
}