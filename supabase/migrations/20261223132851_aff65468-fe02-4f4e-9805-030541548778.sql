DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.content_leads;

CREATE POLICY "Anyone can submit a lead"
ON public.content_leads
FOR INSERT
TO anon, authenticated
WITH CHECK (
  email ~ '^[A-Za-z0-9._%%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$'
  AND char_length(email) BETWEEN 6 AND 320
  AND (name IS NULL OR char_length(name) <= 120)
  AND (source IS NULL OR char_length(source) <= 120)
  AND (tool IS NULL OR char_length(tool) <= 120)
  AND jsonb_typeof(payload) = 'object'
  AND pg_column_size(payload) <= 8192
);