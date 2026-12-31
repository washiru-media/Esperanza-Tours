-- Manual payment submissions and public brand settings for ESPERANZA TOURISM.
create table if not exists public.payment_submissions (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.booking_enquiries(id) on delete cascade,
  method text not null check (method in ('mpesa','paypal')),
  amount_kes numeric(12,2) not null check (amount_kes > 0),
  transaction_reference text not null,
  payer_name text not null,
  payer_phone text,
  payer_email text,
  notes text,
  status text not null default 'pending' check (status in ('pending','verified','rejected')),
  admin_note text,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists payment_submissions_enquiry_idx on public.payment_submissions(enquiry_id);
create index if not exists payment_submissions_status_idx on public.payment_submissions(status);
alter table public.payment_submissions enable row level security;
create or replace function public.esperanza_enquiry_exists(p_enquiry_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $ select exists(select 1 from public.booking_enquiries e where e.id = p_enquiry_id); $;
revoke all on function public.esperanza_enquiry_exists(uuid) from public;
grant execute on function public.esperanza_enquiry_exists(uuid) to anon, authenticated;
drop policy if exists "Customers can submit payment details" on public.payment_submissions;
create policy "Customers can submit payment details" on public.payment_submissions
for insert to anon, authenticated
with check (
  status = 'pending'
  and public.esperanza_enquiry_exists(enquiry_id)
);
drop policy if exists "Admins can view payment submissions" on public.payment_submissions;
create policy "Admins can view payment submissions" on public.payment_submissions
for select to authenticated using (public.is_esperanza_admin());
drop policy if exists "Admins can review payment submissions" on public.payment_submissions;
create policy "Admins can review payment submissions" on public.payment_submissions
for update to authenticated using (public.is_esperanza_admin())
with check (public.is_esperanza_admin());
grant insert on public.payment_submissions to anon, authenticated;
grant select, update on public.payment_submissions to authenticated;

-- Allow the public website to read only the branding/social configuration.
drop policy if exists "Public can read website branding" on public.site_settings;
create policy "Public can read website branding" on public.site_settings
for select to anon, authenticated using (key = 'branding');
grant select on public.site_settings to anon, authenticated;

insert into public.site_settings(key,value)
values ('branding', '{"logo_url":null,"social_links":{"facebook":"","instagram":"","tiktok":"","youtube":"","x":""}}'::jsonb)
on conflict (key) do nothing;
