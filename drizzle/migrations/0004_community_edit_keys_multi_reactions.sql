ALTER TABLE public.discussion_comments ADD COLUMN edit_key_hash text, ADD COLUMN edited_at timestamptz, ADD COLUMN deleted boolean NOT NULL DEFAULT false;
GRANT SELECT (edited_at, deleted) ON public.discussion_comments TO anon, authenticated;

ALTER TABLE public.discussion_votes DROP CONSTRAINT discussion_votes_reaction_check;
UPDATE public.discussion_votes SET reaction='like' WHERE reaction='heart';
ALTER TABLE public.discussion_votes ADD CONSTRAINT discussion_votes_reaction_check CHECK (reaction IN ('like','heart','pinkheart','seedling','clap','laugh','bulb','hug','dog','cat'));
ALTER TABLE public.discussion_votes DROP CONSTRAINT discussion_votes_pkey;
ALTER TABLE public.discussion_votes ADD PRIMARY KEY (comment_id, token_hash, reaction);
ALTER TABLE public.discussion_reactions DROP CONSTRAINT discussion_reactions_reaction_check;
ALTER TABLE public.discussion_reactions ADD CONSTRAINT discussion_reactions_reaction_check CHECK (reaction IN ('heart','pinkheart','seedling','clap','laugh','bulb','hug','dog','cat'));

CREATE OR REPLACE FUNCTION public.toggle_community_reaction(_id uuid,_token text,_reaction text) RETURNS text LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,extensions AS $$ DECLARE h text; BEGIN
IF _token IS NULL OR _token !~ '^[a-f0-9]{64}$' OR _reaction IS NULL OR _reaction NOT IN ('like','heart','pinkheart','seedling','clap','laugh','bulb','hug','dog','cat') THEN RAISE EXCEPTION 'Invalid reaction'; END IF;
PERFORM 1 FROM public.discussion_comments WHERE id=_id AND NOT deleted FOR UPDATE; IF NOT FOUND THEN RAISE EXCEPTION 'Comment no longer exists'; END IF;
h:=encode(extensions.digest(_token,'sha256'),'hex');
DELETE FROM public.discussion_votes WHERE comment_id=_id AND token_hash=h AND reaction=_reaction;
IF FOUND THEN
  IF _reaction='like' THEN UPDATE public.discussion_comments SET like_count=greatest(0,like_count-1) WHERE id=_id;
  ELSE UPDATE public.discussion_reactions SET count=greatest(0,count-1) WHERE comment_id=_id AND reaction=_reaction; END IF;
  RETURN NULL;
END IF;
INSERT INTO public.discussion_votes(comment_id,token_hash,reaction) VALUES(_id,h,_reaction);
IF _reaction='like' THEN UPDATE public.discussion_comments SET like_count=like_count+1 WHERE id=_id;
ELSE INSERT INTO public.discussion_reactions VALUES(_id,_reaction,1) ON CONFLICT(comment_id,reaction) DO UPDATE SET count=discussion_reactions.count+1; END IF;
RETURN _reaction; END $$;

CREATE FUNCTION public.create_community_comment(_token text,_body text,_name text DEFAULT NULL,_parent uuid DEFAULT NULL,_profile_type text DEFAULT NULL,_profile_handle text DEFAULT NULL) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,extensions AS $$ DECLARE new_id uuid; k text; BEGIN
new_id := public.post_community_comment(_token,_body,_name,_parent,_profile_type,_profile_handle);
k := encode(extensions.gen_random_bytes(32),'hex');
UPDATE public.discussion_comments SET edit_key_hash=encode(extensions.digest(k,'sha256'),'hex') WHERE id=new_id;
RETURN jsonb_build_object('id',new_id,'edit_key',k); END $$;
REVOKE ALL ON FUNCTION public.create_community_comment(text,text,text,uuid,text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_community_comment(text,text,text,uuid,text,text) TO anon,authenticated;
REVOKE EXECUTE ON FUNCTION public.post_community_comment(text,text,text,uuid,text,text) FROM anon,authenticated;

CREATE FUNCTION public.community_can_change(_id uuid,_key text) RETURNS boolean LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=public,extensions AS $$ BEGIN
IF auth.uid() IS NOT NULL AND public.has_role(auth.uid(),'admin') THEN RETURN true; END IF;
IF _key IS NULL OR _key !~ '^[a-f0-9]{64}$' THEN RETURN false; END IF;
RETURN EXISTS(SELECT 1 FROM public.discussion_comments WHERE id=_id AND edit_key_hash IS NOT NULL AND edit_key_hash=encode(extensions.digest(_key,'sha256'),'hex')); END $$;
REVOKE ALL ON FUNCTION public.community_can_change(uuid,text) FROM PUBLIC,anon,authenticated;

CREATE FUNCTION public.edit_comment(_id uuid,_key text,_new_text text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
IF NOT public.community_can_change(_id,_key) THEN RAISE EXCEPTION 'Not allowed'; END IF;
IF _new_text IS NULL OR length(trim(_new_text)) NOT BETWEEN 2 AND 1000 THEN RAISE EXCEPTION 'Comment must be 2 to 1000 characters'; END IF;
UPDATE public.discussion_comments SET body=trim(_new_text), edited_at=now() WHERE id=_id AND NOT deleted;
RETURN FOUND; END $$;
REVOKE ALL ON FUNCTION public.edit_comment(uuid,text,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.edit_comment(uuid,text,text) TO anon,authenticated;

CREATE FUNCTION public.delete_comment(_id uuid,_key text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
IF NOT public.community_can_change(_id,_key) THEN RAISE EXCEPTION 'Not allowed'; END IF;
IF EXISTS(SELECT 1 FROM public.discussion_comments WHERE parent_id=_id) THEN
  UPDATE public.discussion_comments SET body='Comment deleted', deleted=true, author_name=NULL, profile_type=NULL, profile_handle=NULL, is_creator=false, edit_key_hash=NULL WHERE id=_id;
ELSE DELETE FROM public.discussion_comments WHERE id=_id; END IF;
RETURN FOUND; END $$;
REVOKE ALL ON FUNCTION public.delete_comment(uuid,text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.delete_comment(uuid,text) TO anon,authenticated;