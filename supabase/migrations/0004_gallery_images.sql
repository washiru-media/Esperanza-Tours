-- Admin-managed public gallery for Esperanza Tourism.
create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text,
  caption text,
  image_url text not null,
  is_published boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.gallery_images enable row level security;
drop policy if exists "Public can view published gallery images" on public.gallery_images;
create policy "Public can view published gallery images" on public.gallery_images
for select to anon, authenticated using (is_published = true);
drop policy if exists "Admins can manage gallery images" on public.gallery_images;
create policy "Admins can manage gallery images" on public.gallery_images
for all to authenticated using (public.is_esperanza_admin())
with check (public.is_esperanza_admin());
grant select on public.gallery_images to anon, authenticated;
grant insert, update, delete on public.gallery_images to authenticated;
