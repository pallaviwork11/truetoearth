CREATE TABLE public.discussion_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id uuid REFERENCES public.discussion_comments(id) ON DELETE CASCADE,
  author_name text CHECK (author_name IS NULL OR char_length(author_name) BETWEEN 1 AND 60),
  body text NOT NULL CHECK (char_length(trim(body)) BETWEEN 2 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT ON public.discussion_comments TO anon, authenticated;
GRANT ALL ON public.discussion_comments TO service_role;
ALTER TABLE public.discussion_comments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read comments" ON public.discussion_comments FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can post comments" ON public.discussion_comments FOR INSERT TO anon, authenticated WITH CHECK (char_length(trim(body)) BETWEEN 2 AND 2000);
CREATE INDEX discussion_comments_created_idx ON public.discussion_comments (created_at DESC);