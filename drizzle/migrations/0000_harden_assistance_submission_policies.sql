drop policy if exists "Allow anonymous inserts" on public.assistance_requests;

create policy "Allow assistance submissions"
on public.assistance_requests
for insert
to anon, authenticated
with check (
  site_url ~* '^https?://'
  and char_length(site_url) between 8 and 500
  and email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
  and char_length(email) <= 254
  and btrim(description) <> ''
  and char_length(description) <= 5000
  and cardinality(file_urls) <= 5
);

drop policy if exists "Allow anonymous uploads" on storage.objects;

create policy "Allow assistance file uploads"
on storage.objects
for insert
to anon, authenticated
with check (
  bucket_id = 'assistance-files'
  and (storage.foldername(name))[1] = 'uploads'
  and name ~* '\.(jpe?g|png|webp|gif|pdf|docx?)$'
);