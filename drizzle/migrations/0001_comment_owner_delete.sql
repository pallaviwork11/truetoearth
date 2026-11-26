ALTER TABLE public.discussion_comments ADD COLUMN delete_token_hash text;
REVOKE SELECT ON public.discussion_comments FROM anon, authenticated;
GRANT SELECT (id, parent_id, author_name, body, created_at) ON public.discussion_comments TO anon, authenticated;
ALTER TABLE public.discussion_comments DROP CONSTRAINT discussion_comments_parent_id_fkey;
ALTER TABLE public.discussion_comments ADD CONSTRAINT discussion_comments_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES public.discussion_comments(id) ON DELETE CASCADE;
CREATE OR REPLACE FUNCTION public.delete_discussion_comment(_id uuid, _token text)
RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, extensions AS $$
DECLARE n int;
BEGIN
  IF _token IS NULL OR length(_token) < 32 THEN RETURN false; END IF;
  DELETE FROM public.discussion_comments
   WHERE id = _id AND delete_token_hash IS NOT NULL
     AND delete_token_hash = encode(extensions.digest(_token, 'sha256'), 'hex');
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n > 0;
END $$;
REVOKE ALL ON FUNCTION public.delete_discussion_comment(uuid, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.delete_discussion_comment(uuid, text) TO anon, authenticated;