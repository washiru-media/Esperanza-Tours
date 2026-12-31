-- ESPERANZA TOURISM starter schema
-- Review all policies and business rules before production use.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'admin' check (role in ('super_admin','admin','staff')),
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  region text,
  description text,
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.tour_packages (
  id uuid primary key default gen_random_uuid(),
  destination_id uuid references public.destinations(id) on delete set null,
  name text not null,
  slug text unique,
  description text,
  duration_days integer check (duration_days is null or duration_days > 0),
  price_kes numeric(12,2) not null default 0 check (price_kes >= 0),
  capacity integer check (capacity is null or capacity >= 0),
  image_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.booking_enquiries (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default ('EST-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,10))),
  customer_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  phone text not null,
  service text not null,
  destination text,
  travel_date date,
  travellers integer not null default 1 check (travellers > 0),
  notes text,
  status text not null default 'new' check (status in ('new','contacted','quoted','awaiting_payment','confirmed','cancelled','completed')),
  created_at timestamptz not null default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique default ('ESB-' || upper(substr(replace(gen_random_uuid()::text,'-',''),1,10))),
  customer_id uuid references auth.users(id) on delete set null,
  package_id uuid references public.tour_packages(id) on delete set null,
  customer_name text not null,
  customer_email text not null,
  customer_phone text not null,
  total_kes numeric(12,2) not null check (total_kes >= 0),
  deposit_percent numeric(5,2) not null default 30 check (deposit_percent >= 0 and deposit_percent <= 100),
  amount_paid_kes numeric(12,2) not null default 0 check (amount_paid_kes >= 0),
  status text not null default 'awaiting_payment' check (status in ('awaiting_payment','payment_processing','confirmed','partially_paid','fully_paid','cancelled','refund_pending','refunded','completed')),
  travel_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  provider text not null check (provider in ('mpesa','card','paypal','bank_transfer','manual')),
  provider_reference text,
  amount_kes numeric(12,2) not null check (amount_kes > 0),
  status text not null default 'pending' check (status in ('pending','processing','successful','failed','refunded')),
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.admin_users enable row level security;
alter table public.site_settings enable row level security;
alter table public.destinations enable row level security;
alter table public.tour_packages enable row level security;
alter table public.booking_enquiries enable row level security;
alter table public.bookings enable row level security;
alter table public.payments enable row level security;

create policy "Profiles can view own profile" on public.profiles
for select to authenticated using (auth.uid() = id);
create policy "Profiles can update own profile" on public.profiles
for update to authenticated using (auth.uid() = id) with check (auth.uid() = id);

create policy "Admins can view own admin record" on public.admin_users
for select to authenticated using (auth.uid() = user_id);

create policy "Public can read active destinations" on public.destinations
for select to anon, authenticated using (is_active = true);
create policy "Public can read active packages" on public.tour_packages
for select to anon, authenticated using (is_active = true);

-- Public enquiries are intentionally insert-only from the browser.
-- Admin read/update policies must be added after securely defining the admin role check.
create policy "Anyone can submit booking enquiry" on public.booking_enquiries
for insert to anon, authenticated with check (status = 'new');

-- Customers can view their own bookings and payment records.
create policy "Customers can view own bookings" on public.bookings
for select to authenticated using (customer_id = auth.uid());
create policy "Customers can view payments for own bookings" on public.payments
for select to authenticated using (
  exists (select 1 from public.bookings b where b.id = payments.booking_id and b.customer_id = auth.uid())
);

grant select on public.destinations, public.tour_packages to anon, authenticated;
grant insert on public.booking_enquiries to anon, authenticated;
grant select on public.profiles, public.bookings, public.payments, public.admin_users to authenticated;

insert into public.site_settings(key, value)
values ('booking', '{"currency":"KES","deposit_percent":30,"payment_methods":["mpesa","card","paypal","bank_transfer"]}'::jsonb)
on conflict (key) do nothing;
