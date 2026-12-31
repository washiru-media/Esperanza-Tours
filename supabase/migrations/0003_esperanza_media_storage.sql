-- Public image bucket for destination and tour-package photography.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('esperanza-media', 'esperanza-media', true, 8388608, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = true, file_size_limit = 8388608,
  allowed_mime_types = array['image/jpeg','image/png','image/webp','image/avif'];

drop policy if exists "Public can view Esperanza media" on storage.objects;
create policy "Public can view Esperanza media" on storage.objects
for select to anon, authenticated using (bucket_id = 'esperanza-media');

drop policy if exists "Esperanza admins can upload media" on storage.objects;
create policy "Esperanza admins can upload media" on storage.objects
for insert to authenticated with check (bucket_id = 'esperanza-media' and public.is_esperanza_admin());

drop policy if exists "Esperanza admins can update media" on storage.objects;
create policy "Esperanza admins can update media" on storage.objects
for update to authenticated using (bucket_id = 'esperanza-media' and public.is_esperanza_admin())
with check (bucket_id = 'esperanza-media' and public.is_esperanza_admin());

drop policy if exists "Esperanza admins can delete media" on storage.objects;
create policy "Esperanza admins can delete media" on storage.objects
for delete to authenticated using (bucket_id = 'esperanza-media' and public.is_esperanza_admin());
