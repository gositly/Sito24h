-- Create storage bucket for assistance file uploads
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('assistance-files', 'assistance-files', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']);

-- Create assistance_requests table
CREATE TABLE public.assistance_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  site_url TEXT NOT NULL,
  description TEXT NOT NULL,
  file_urls TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.assistance_requests ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (public form, no auth required)
CREATE POLICY "Allow anonymous inserts" ON public.assistance_requests
  FOR INSERT TO anon WITH CHECK (true);

-- Storage policies: allow anonymous uploads and public reads
CREATE POLICY "Allow anonymous uploads" ON storage.objects
  FOR INSERT TO anon WITH CHECK (bucket_id = 'assistance-files');

CREATE POLICY "Allow public reads on assistance files" ON storage.objects
  FOR SELECT TO anon USING (bucket_id = 'assistance-files');