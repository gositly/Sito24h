drop policy if exists "Allow assistance submissions" on public.assistance_requests;
drop policy if exists "Allow anonymous inserts" on public.assistance_requests;
drop policy if exists "Allow assistance file uploads" on storage.objects;
drop policy if exists "Allow public reads on assistance files" on storage.objects;