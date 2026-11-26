import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useNavigate, useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const AdminContext = createContext(false);
export function useAdminSession() { return useContext(AdminContext); }

export function AdminSession({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const router = useRouter();
  const qc = useQueryClient();
  useEffect(() => {
    let active = true;
    let revision = 0;
    const refresh = async () => {
      const version = ++revision;
      const { data: user } = await supabase.auth.getUser();
      if (!user.user) { if (active && version === revision) setEmail(null); return; }
      const { data: allowed } = await supabase.rpc("has_role", { _user_id: user.user.id, _role: "admin" });
      if (active && version === revision) setEmail(allowed === true ? user.user.email ?? null : null);
    };
    void refresh();
    const { data: listener } = supabase.auth.onAuthStateChange(event => {
      if (!["SIGNED_IN", "SIGNED_OUT", "USER_UPDATED"].includes(event)) return;
      if (event === "SIGNED_OUT") { ++revision; setEmail(null); }
      else setTimeout(() => { if (active) void refresh(); }, 0);
      void router.invalidate();
    });
    return () => { active = false; listener.subscription.unsubscribe(); };
  }, [router]);
  const signOut = async () => {
    setBusy(true);
    await qc.cancelQueries();
    qc.clear();
    const { error } = await supabase.auth.signOut();
    if (error) { toast.error("Could not sign out. Please try again."); setBusy(false); return; }
    setEmail(null);
    await navigate({ to: "/community", replace: true });
    setBusy(false);
  };
  return <AdminContext.Provider value={Boolean(email)}>
    {children}
    {email && <div aria-label="Admin session" className="fixed bottom-3 left-3 z-50 flex max-w-[calc(100vw-24px)] flex-wrap items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs text-card-foreground shadow-soft">
      <span aria-hidden className="h-2 w-2 rounded-full bg-eco" />
      <span>Admin · {email} ·</span>
      <Button variant="link" className="h-8 px-0 text-xs text-card-foreground" disabled={busy} onClick={() => { void signOut(); }}>{busy ? "Signing out…" : "Sign out"}</Button>
    </div>}
  </AdminContext.Provider>;
}