CREATE OR REPLACE FUNCTION public.delete_comment(_id uuid, _key text) RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ BEGIN
PERFORM 1 FROM public.discussion_comments WHERE id=_id FOR UPDATE;
IF NOT public.community_can_change(_id,_key) THEN RAISE EXCEPTION 'Not allowed'; END IF;
DELETE FROM public.discussion_comments WHERE id=_id;
RETURN FOUND;
END $$;
COMMENT ON COLUMN public.discussion_comments.deleted IS 'DEPRECATED: comments now delete permanently with cascading replies and reactions; retained for schema compatibility.';