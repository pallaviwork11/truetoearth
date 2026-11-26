import { useState } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { requestAdminSignIn } from "@/lib/admin.functions";
import { ADMIN_SIGN_IN_MESSAGE } from "@/lib/admin-access";

export function CommunityAdmin() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  return <div className="mx-auto max-w-sm px-5 py-16">
    <h1 className="font-serif text-3xl">Admin sign in</h1>
    <p className="mb-6 mt-2 text-sm text-muted-foreground">Enter your email to receive a sign-in link.</p>
    <form className="space-y-3" onSubmit={async e => {
      e.preventDefault();
      const parsed = z.email().max(255).safeParse(email.trim());
      if (!parsed.success) { setMessage("Enter a valid email address."); return; }
      setBusy(true);
      try {
        await requestAdminSignIn({ data: { email: parsed.data, origin: window.location.origin } });
        setMessage(ADMIN_SIGN_IN_MESSAGE);
      } catch { setMessage(ADMIN_SIGN_IN_MESSAGE); } finally { setBusy(false); }
    }}><input type="email" value={email} onChange={e => setEmail(e.target.value)} required maxLength={255} aria-label="Admin email" placeholder="Your email" className="min-h-11 w-full rounded-full border border-border bg-card px-4 text-base outline-none focus:ring-1 focus:ring-primary" /><Button type="submit" disabled={busy} className="min-h-11 w-full rounded-full">{busy ? "Sending…" : "Send sign-in link"}</Button>{message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}</form>
  </div>;
}