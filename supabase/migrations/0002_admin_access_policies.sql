-- ESPERANZA TOURISM: administrator management access.
-- The helper is SECURITY DEFINER to avoid recursive admin_users RLS checks.
create or replace function public.is_esperanza_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users au
    where au.user_id = (select auth.uid())
      and au.role in ('super_admin', 'admin', 'staff')
  );
$$;

revoke all on function public.is_esperanza_admin() from public;
grant execute on function public.is_esperanza_admin() to authenticated;

drop policy if exists "Admins can manage destinations" on public.destinations;
create policy "Admins can manage destinations" on public.destinations
for all to authenticated using (public.is_esperanza_admin())
with check (public.is_esperanza_admin());

drop policy if exists "Admins can manage tour packages" on public.tour_packages;
create policy "Admins can manage tour packages" on public.tour_packages
for all to authenticated using (public.is_esperanza_admin())
with check (public.is_esperanza_admin());

drop policy if exists "Admins can view booking enquiries" on public.booking_enquiries;
create policy "Admins can view booking enquiries" on public.booking_enquiries
for select to authenticated using (public.is_esperanza_admin());

drop policy if exists "Admins can update booking enquiries" on public.booking_enquiries;
create policy "Admins can update booking enquiries" on public.booking_enquiries
for update to authenticated using (public.is_esperanza_admin())
with check (public.is_esperanza_admin());

drop policy if exists "Admins can view bookings" on public.bookings;
create policy "Admins can view bookings" on public.bookings
for select to authenticated using (public.is_esperanza_admin());

drop policy if exists "Admins can update bookings" on public.bookings;
create policy "Admins can update bookings" on public.bookings
for update to authenticated using (public.is_esperanza_admin())
with check (public.is_esperanza_admin());

drop policy if exists "Admins can view payments" on public.payments;
create policy "Admins can view payments" on public.payments
for select to authenticated using (public.is_esperanza_admin());

drop policy if exists "Admins can manage site settings" on public.site_settings;
create policy "Admins can manage site settings" on public.site_settings
for all to authenticated using (public.is_esperanza_admin())
with check (public.is_esperanza_admin());

grant select, insert, update, delete on public.destinations, public.tour_packages to authenticated;
grant select, update on public.booking_enquiries, public.bookings to authenticated;
grant select on public.payments to authenticated;
grant select, insert, update, delete on public.site_settings to authenticated;
