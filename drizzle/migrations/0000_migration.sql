CREATE TABLE public.studio_drafts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  template_id text NOT NULL,
  title text NOT NULL DEFAULT '',
  fields jsonb NOT NULL DEFAULT '{}'::jsonb,
  caption text NOT NULL DEFAULT '',
  thumbnail text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.studio_drafts TO authenticated;
GRANT ALL ON public.studio_drafts TO service_role;
ALTER TABLE public.studio_drafts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins manage studio drafts" ON public.studio_drafts FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE TRIGGER studio_drafts_updated BEFORE UPDATE ON public.studio_drafts
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();