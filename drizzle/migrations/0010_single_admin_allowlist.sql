CREATE TABLE public.admin_users (user_id uuid PRIMARY KEY, email text NOT NULL UNIQUE);
GRANT SELECT ON public.admin_users TO authenticated;
GRANT ALL ON public.admin_users TO service_role;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admin reads own allowlist entry" ON public.admin_users FOR SELECT TO authenticated USING(user_id=auth.uid());
INSERT INTO public.admin_users(user_id,email) SELECT id,lower(email) FROM auth.users WHERE lower(email)='pallaviwork11@gmail.com' AND email_confirmed_at IS NOT NULL;
CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid,_role public.app_role) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT EXISTS(SELECT 1 FROM public.user_roles r WHERE r.user_id=_user_id AND r.role=_role AND (_role<>'admin' OR EXISTS(SELECT 1 FROM public.admin_users a JOIN auth.users u ON u.id=a.user_id WHERE a.user_id=_user_id AND lower(u.email)=a.email AND u.email_confirmed_at IS NOT NULL)));
$$;