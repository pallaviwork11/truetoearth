DROP POLICY IF EXISTS "Read public reaction totals" ON public.discussion_reactions;
REVOKE ALL ON public.discussion_reactions, public.comment_reactions FROM anon, authenticated;
ALTER TABLE public.comment_reactions ADD COLUMN reactor_key_hash text;
UPDATE public.comment_reactions SET reactor_key_hash=encode(extensions.digest(reactor_id::text,'sha256'),'hex'), reactor_id=id;
CREATE UNIQUE INDEX comment_reactions_hash_identity ON public.comment_reactions(comment_id,reaction,reactor_key_hash);
COMMENT ON COLUMN public.comment_reactions.reactor_id IS 'DEPRECATED: non-secret row surrogate only; browser ownership uses reactor_key_hash.';
DROP TRIGGER IF EXISTS legacy_reaction_rows ON public.discussion_reactions;
REVOKE EXECUTE ON FUNCTION public.toggle_community_reaction(uuid,text,text), public.list_comment_reactions(uuid[],uuid) FROM PUBLIC,anon,authenticated;
CREATE FUNCTION public.protect_reaction_key() RETURNS trigger LANGUAGE plpgsql SET search_path=public AS $$ BEGIN
 IF NEW.reactor_key_hash IS NULL THEN NEW.reactor_key_hash:=encode(extensions.digest(NEW.reactor_id::text,'sha256'),'hex'); END IF;
 NEW.reactor_id:=NEW.id;
 RETURN NEW;
END $$;
CREATE TRIGGER protect_reaction_key BEFORE INSERT OR UPDATE ON public.comment_reactions FOR EACH ROW EXECUTE FUNCTION public.protect_reaction_key();
CREATE FUNCTION public.public_comment_reactions(_comment_ids uuid[]) RETURNS TABLE(comment_id uuid,reaction text,reactor_name text,created_at timestamptz) LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT r.comment_id,r.reaction,r.reactor_name,r.created_at FROM public.comment_reactions r JOIN public.discussion_comments c ON c.id=r.comment_id WHERE r.comment_id=ANY(_comment_ids[1:500]) AND NOT c.deleted ORDER BY r.created_at,r.id;
$$;
REVOKE ALL ON FUNCTION public.public_comment_reactions(uuid[]) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.public_comment_reactions(uuid[]) TO anon,authenticated,service_role;
CREATE FUNCTION public.add_hashed_reaction(_comment_id uuid,_reaction text,_reactor_id uuid,_reactor_name text DEFAULT 'Anonymous') RETURNS timestamptz LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE h text; stamp timestamptz; BEGIN
 IF _reactor_id IS NULL OR _reactor_id='00000000-0000-0000-0000-000000000000'::uuid THEN RAISE EXCEPTION 'Invalid browser identifier'; END IF;
 IF _reaction IS NULL OR _reaction NOT IN ('heart','pinkheart','seedling','clap','laugh','bulb','hug','dog','cat') THEN RAISE EXCEPTION 'Invalid reaction'; END IF;
 PERFORM 1 FROM public.discussion_comments WHERE id=_comment_id AND NOT deleted FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Comment no longer exists'; END IF;
 h:=encode(extensions.digest(_reactor_id::text,'sha256'),'hex');
 INSERT INTO public.comment_reactions(comment_id,reaction,reactor_id,reactor_key_hash,reactor_name) VALUES(_comment_id,_reaction,gen_random_uuid(),h,coalesce(nullif(trim(_reactor_name),''),'Anonymous')) ON CONFLICT(comment_id,reaction,reactor_key_hash) DO UPDATE SET reactor_name=excluded.reactor_name RETURNING created_at INTO stamp;
 RETURN stamp;
END $$;
CREATE OR REPLACE FUNCTION public.add_reaction(_comment_id uuid,_reaction text,_reactor_id uuid,_reactor_name text DEFAULT 'Anonymous') RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 PERFORM public.add_hashed_reaction(_comment_id,_reaction,_reactor_id,_reactor_name); RETURN true;
END $$;
CREATE FUNCTION public.remove_reaction(_comment_id uuid,_reaction text,_reactor_id uuid,_reactor_name text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 IF _reactor_id IS NULL THEN RAISE EXCEPTION 'Invalid browser identifier'; END IF;
 PERFORM 1 FROM public.discussion_comments WHERE id=_comment_id FOR UPDATE;
 DELETE FROM public.comment_reactions WHERE comment_id=_comment_id AND reaction=_reaction AND (reactor_key_hash=encode(extensions.digest(_reactor_id::text,'sha256'),'hex') OR (auth.uid() IS NOT NULL AND public.has_role(auth.uid(),'admin')));
 RETURN FOUND;
END $$;
CREATE OR REPLACE FUNCTION public.remove_reaction(_comment_id uuid,_reaction text,_reactor_id uuid) RETURNS boolean LANGUAGE sql SECURITY DEFINER SET search_path=public AS $$ SELECT public.remove_reaction(_comment_id,_reaction,_reactor_id,'Anonymous'); $$;
REVOKE ALL ON FUNCTION public.add_hashed_reaction(uuid,text,uuid,text),public.remove_reaction(uuid,text,uuid,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.add_hashed_reaction(uuid,text,uuid,text),public.remove_reaction(uuid,text,uuid,text) TO anon,authenticated,service_role;
CREATE OR REPLACE FUNCTION public.list_comment_reactions(_comment_ids uuid[],_reactor_id uuid) RETURNS TABLE(comment_id uuid,reaction text,reactor_name text,is_self boolean,created_at timestamptz) LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$ SELECT p.comment_id,p.reaction,p.reactor_name,false,p.created_at FROM public.public_comment_reactions(_comment_ids) p; $$;
COMMENT ON FUNCTION public.list_comment_reactions(uuid[],uuid) IS 'DEPRECATED: client reads public_comment_reactions and tracks its own reactions locally; this function is not publicly executable.';