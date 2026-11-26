ALTER POLICY "Read public reaction totals" ON public.discussion_reactions
USING (
 count > 0
 AND EXISTS (
  SELECT 1 FROM public.discussion_comments AS c
  WHERE c.id = discussion_reactions.comment_id AND NOT c.deleted
 )
);
