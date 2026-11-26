CREATE TABLE public.community_admin_reservations (email text PRIMARY KEY);
GRANT ALL ON public.community_admin_reservations TO service_role;
ALTER TABLE public.community_admin_reservations ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.assign_community_admin() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN IF NEW.email_confirmed_at IS NOT NULL AND EXISTS(SELECT 1 FROM public.community_admin_reservations WHERE lower(email)=lower(NEW.email)) THEN INSERT INTO public.user_roles(user_id,role) VALUES(NEW.id,'admin') ON CONFLICT DO NOTHING; END IF; RETURN NEW; END $$;
REVOKE ALL ON FUNCTION public.assign_community_admin() FROM PUBLIC;
CREATE TRIGGER community_admin_on_confirmation AFTER INSERT OR UPDATE OF email_confirmed_at ON auth.users FOR EACH ROW EXECUTE FUNCTION public.assign_community_admin();
CREATE FUNCTION public.validate_community_profile() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN
IF NEW.profile_type IS NULL AND NEW.profile_handle IS NULL THEN RETURN NEW; END IF;
IF NEW.author_name IS NULL OR length(trim(NEW.author_name))=0 OR NOT coalesce((NEW.profile_type='instagram' AND NEW.profile_handle ~ '^[A-Za-z0-9._]{1,30}$') OR (NEW.profile_type='linkedin' AND NEW.profile_handle ~ '^[A-Za-z0-9-]{3,100}$'),false) THEN RAISE EXCEPTION 'Invalid profile'; END IF;
RETURN NEW; END $$;
CREATE TRIGGER validate_community_profile BEFORE INSERT OR UPDATE ON public.discussion_comments FOR EACH ROW EXECUTE FUNCTION public.validate_community_profile();