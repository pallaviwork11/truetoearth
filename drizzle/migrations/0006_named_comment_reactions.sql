CREATE TABLE public.comment_reactions (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 comment_id uuid NOT NULL REFERENCES public.discussion_comments(id) ON DELETE CASCADE,
 reaction text NOT NULL CHECK (reaction IN ('heart','pinkheart','seedling','clap','laugh','bulb','hug','dog','cat')),
 reactor_id uuid NOT NULL,
 reactor_name text NOT NULL DEFAULT 'Anonymous' CHECK (length(trim(reactor_name)) BETWEEN 1 AND 60),
 created_at timestamptz NOT NULL DEFAULT now(),
 UNIQUE(comment_id,reaction,reactor_id)
);
GRANT ALL ON public.comment_reactions TO service_role;
ALTER TABLE public.comment_reactions ENABLE ROW LEVEL SECURITY;
INSERT INTO public.comment_reactions(comment_id,reaction,reactor_id,reactor_name)
 SELECT r.comment_id,r.reaction,gen_random_uuid(),'Anonymous' FROM public.discussion_reactions r CROSS JOIN LATERAL generate_series(1,r.count) n WHERE r.reaction IN ('heart','pinkheart','seedling','clap','laugh','bulb','hug','dog','cat');
CREATE FUNCTION public.add_reaction(_comment_id uuid, _reaction text, _reactor_id uuid, _reactor_name text DEFAULT 'Anonymous') RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 IF _reactor_id IS NULL OR _reactor_id='00000000-0000-0000-0000-000000000000'::uuid THEN RAISE EXCEPTION 'Invalid browser identifier'; END IF;
 PERFORM 1 FROM public.discussion_comments WHERE id=_comment_id AND NOT deleted FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'Comment no longer exists'; END IF;
 INSERT INTO public.comment_reactions(comment_id,reaction,reactor_id,reactor_name) VALUES(_comment_id,_reaction,_reactor_id,coalesce(nullif(trim(_reactor_name),''),'Anonymous')) ON CONFLICT(comment_id,reaction,reactor_id) DO NOTHING;
 RETURN FOUND; END $$;
CREATE FUNCTION public.remove_reaction(_comment_id uuid, _reaction text, _reactor_id uuid) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
 IF _reactor_id IS NULL THEN RAISE EXCEPTION 'Invalid browser identifier'; END IF;
 DELETE FROM public.comment_reactions WHERE comment_id=_comment_id AND reaction=_reaction AND reactor_id=_reactor_id;
 RETURN FOUND; END $$;
CREATE FUNCTION public.list_comment_reactions(_comment_ids uuid[], _reactor_id uuid) RETURNS TABLE(comment_id uuid,reaction text,reactor_name text,is_self boolean,created_at timestamptz) LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT r.comment_id,r.reaction,r.reactor_name,r.reactor_id=_reactor_id,r.created_at FROM public.comment_reactions r JOIN public.discussion_comments c ON c.id=r.comment_id WHERE r.comment_id=ANY(_comment_ids[1:500]) AND NOT c.deleted ORDER BY r.created_at,r.id;
$$;
REVOKE ALL ON FUNCTION public.add_reaction(uuid,text,uuid,text), public.remove_reaction(uuid,text,uuid), public.list_comment_reactions(uuid[],uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.add_reaction(uuid,text,uuid,text), public.remove_reaction(uuid,text,uuid), public.list_comment_reactions(uuid[],uuid) TO anon,authenticated,service_role;
CREATE FUNCTION public.sync_named_reaction_totals() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE cid uuid; kind text; BEGIN
 IF pg_trigger_depth()>1 THEN RETURN NULL; END IF;
 IF TG_OP='DELETE' THEN cid:=OLD.comment_id; kind:=OLD.reaction; ELSE cid:=NEW.comment_id; kind:=NEW.reaction; END IF;
 IF NOT EXISTS(SELECT 1 FROM public.discussion_comments WHERE id=cid) THEN RETURN NULL; END IF;
 INSERT INTO public.discussion_reactions(comment_id,reaction,count) SELECT cid,kind,count(*)::integer FROM public.comment_reactions WHERE comment_id=cid AND reaction=kind ON CONFLICT(comment_id,reaction) DO UPDATE SET count=excluded.count;
 RETURN NULL; END $$;
CREATE TRIGGER named_reaction_totals AFTER INSERT OR DELETE ON public.comment_reactions FOR EACH ROW EXECUTE FUNCTION public.sync_named_reaction_totals();
CREATE FUNCTION public.sync_legacy_reaction_rows() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE delta integer; BEGIN
 IF pg_trigger_depth()>1 THEN RETURN NULL; END IF;
 IF TG_OP='INSERT' THEN delta:=NEW.count; ELSE delta:=NEW.count-OLD.count; END IF;
 IF delta>0 THEN INSERT INTO public.comment_reactions(comment_id,reaction,reactor_id) SELECT NEW.comment_id,NEW.reaction,gen_random_uuid() FROM generate_series(1,delta);
 ELSIF delta<0 THEN DELETE FROM public.comment_reactions WHERE id IN (SELECT id FROM public.comment_reactions WHERE comment_id=NEW.comment_id AND reaction=NEW.reaction AND reactor_name='Anonymous' ORDER BY created_at LIMIT -delta); END IF;
 RETURN NULL; END $$;
CREATE TRIGGER legacy_reaction_rows AFTER INSERT OR UPDATE ON public.discussion_reactions FOR EACH ROW EXECUTE FUNCTION public.sync_legacy_reaction_rows();
COMMENT ON COLUMN public.discussion_comments.like_count IS 'DEPRECATED: separate likes removed from The Thread UI; retained for older published versions.';