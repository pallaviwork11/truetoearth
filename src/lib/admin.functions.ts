import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { ADMIN_SIGN_IN_MESSAGE, adminReturnOrigin, normalizeAdminEmail } from "./admin-access";

export const requestAdminSignIn = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => z.object({ email: z.string().email().max(255), origin: z.string() }).parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const email = normalizeAdminEmail(data.email);
    const { data: allowed, error } = await supabaseAdmin.from("admin_users").select("user_id").eq("email", email).maybeSingle();
    if (!error && allowed) {
      await supabaseAdmin.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: `${adminReturnOrigin(data.origin)}/community` } });
    }
    return { message: ADMIN_SIGN_IN_MESSAGE };
  });