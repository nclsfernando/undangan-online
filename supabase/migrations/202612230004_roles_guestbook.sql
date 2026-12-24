-- Peran akun (super_admin, organizer, client) dan buku tamu
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null default '',
  role text not null default 'client' check (role in ('super_admin', 'organizer', 'client')),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

-- akun yang sudah ada tetap organizer, akun baru menjadi client
insert into public.profiles (id, email, role)
select id, coalesce(email, ''), 'organizer' from auth.users
on conflict (id) do nothing;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email) values (new.id, coalesce(new.email, '')) on conflict (id) do nothing;
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.my_role() returns text
language sql stable security definer set search_path = '' as $$
  select role from public.profiles where id = auth.uid()
$$;

alter table public.invitations add column if not exists client_id uuid references auth.users(id) on delete set null;
alter table public.rsvps add column if not exists checked_in_at timestamptz;
alter table public.rsvps add column if not exists checked_in_guests integer check (checked_in_guests between 1 and 20);

create or replace function public.can_manage(p_invitation uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.invitations i where i.id = p_invitation
    and (public.my_role() = 'super_admin' or (public.my_role() = 'organizer' and i.owner_id = auth.uid()))
  )
$$;

drop policy if exists "read profile" on public.profiles;
create policy "read profile" on public.profiles for select to authenticated
using (id = auth.uid() or public.my_role() = 'super_admin');

drop policy if exists "organizers read own invitations" on public.invitations;
create policy "organizers read own invitations" on public.invitations for select to authenticated
using (public.my_role() = 'super_admin' or (public.my_role() = 'organizer' and owner_id = auth.uid()) or client_id = auth.uid());

drop policy if exists "organizers insert own invitations" on public.invitations;
create policy "organizers insert own invitations" on public.invitations for insert to authenticated
with check (owner_id = auth.uid() and public.my_role() in ('organizer', 'super_admin'));

drop policy if exists "organizers update own invitations" on public.invitations;
create policy "organizers update own invitations" on public.invitations for update to authenticated
using (public.my_role() = 'super_admin' or (public.my_role() = 'organizer' and owner_id = auth.uid()))
with check (public.my_role() = 'super_admin' or (public.my_role() = 'organizer' and owner_id = auth.uid()));

drop policy if exists "organizers delete own invitations" on public.invitations;
create policy "organizers delete own invitations" on public.invitations for delete to authenticated
using (public.my_role() = 'super_admin' or (public.my_role() = 'organizer' and owner_id = auth.uid()));

drop policy if exists "organizers read own rsvps" on public.rsvps;
create policy "organizers read own rsvps" on public.rsvps for select to authenticated
using (exists (select 1 from public.invitations i where i.id = rsvps.invitation_id));

drop policy if exists "organizers delete own rsvps" on public.rsvps;
create policy "organizers delete own rsvps" on public.rsvps for delete to authenticated
using (public.can_manage(invitation_id));

create or replace function public.check_in(p_rsvp uuid, p_present boolean, p_guests integer) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.rsvps r where r.id = p_rsvp and public.can_manage(r.invitation_id)) then
    raise exception 'Tidak punya akses.';
  end if;
  update public.rsvps set
    checked_in_at = case when p_present then coalesce(checked_in_at, now()) end,
    checked_in_guests = case when p_present then greatest(1, least(coalesce(p_guests, 1), 20)) end
  where id = p_rsvp;
end; $$;

create or replace function public.set_invitation_client(p_invitation uuid, p_email text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_client uuid;
begin
  if not public.can_manage(p_invitation) then raise exception 'Tidak punya akses.'; end if;
  if btrim(coalesce(p_email, '')) <> '' then
    select id into v_client from public.profiles where lower(email) = lower(btrim(p_email)) and role = 'client';
    if v_client is null then raise exception 'Akun client dengan email itu belum ada.'; end if;
  end if;
  update public.invitations set client_id = v_client where id = p_invitation;
end; $$;

create or replace function public.set_user_role(p_user uuid, p_role text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if public.my_role() is distinct from 'super_admin' then raise exception 'Hanya super admin.'; end if;
  if p_user = auth.uid() then raise exception 'Tidak bisa mengubah peran sendiri.'; end if;
  update public.profiles set role = p_role where id = p_user;
end; $$;

revoke all on function public.check_in(uuid, boolean, integer), public.set_invitation_client(uuid, text), public.set_user_role(uuid, text) from public, anon;
grant execute on function public.check_in(uuid, boolean, integer), public.set_invitation_client(uuid, text), public.set_user_role(uuid, text) to authenticated;

-- unggah foto hanya untuk organizer dan super admin
drop policy if exists "unggah foto undangan sendiri" on storage.objects;
create policy "unggah foto undangan sendiri" on storage.objects for insert to authenticated
with check (bucket_id = 'invitation-photos' and (storage.foldername(name))[1] = auth.uid()::text
  and public.my_role() in ('organizer', 'super_admin'));
