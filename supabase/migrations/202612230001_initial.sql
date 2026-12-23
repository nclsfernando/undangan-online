create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  template_id text not null default '1' check (template_id in ('1', '2', '3', '4', '5', '6')),
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  attendance text not null check (attendance in ('Hadir', 'Tidak Hadir')),
  guests integer not null default 0 check (guests between 0 and 10),
  message text not null default '' check (char_length(message) <= 300),
  submitted_at timestamptz not null default now()
);

create unique index if not exists rsvps_invitation_name_idx
  on public.rsvps(invitation_id, lower(name));

alter table public.invitations enable row level security;
alter table public.rsvps enable row level security;

drop policy if exists "organizers read own invitations" on public.invitations;
create policy "organizers read own invitations"
  on public.invitations for select
  to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "organizers insert own invitations" on public.invitations;
create policy "organizers insert own invitations"
  on public.invitations for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "organizers update own invitations" on public.invitations;
create policy "organizers update own invitations"
  on public.invitations for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "organizers delete own invitations" on public.invitations;
create policy "organizers delete own invitations"
  on public.invitations for delete
  to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "organizers read own rsvps" on public.rsvps;
create policy "organizers read own rsvps"
  on public.rsvps for select
  to authenticated
  using (
    exists (
      select 1
      from public.invitations
      where invitations.id = rsvps.invitation_id
        and invitations.owner_id = (select auth.uid())
    )
  );

drop policy if exists "organizers delete own rsvps" on public.rsvps;
create policy "organizers delete own rsvps"
  on public.rsvps for delete
  to authenticated
  using (
    exists (
      select 1
      from public.invitations
      where invitations.id = rsvps.invitation_id
        and invitations.owner_id = (select auth.uid())
    )
  );

create or replace function public.get_public_invitation(p_id uuid)
returns table (
  id uuid,
  template_id text,
  data jsonb,
  created_at timestamptz,
  updated_at timestamptz
)
language sql
security definer
set search_path = ''
as $$
  select
    invitations.id,
    invitations.template_id,
    invitations.data,
    invitations.created_at,
    invitations.updated_at
  from public.invitations
  where invitations.id = p_id
  limit 1;
$$;

create or replace function public.submit_rsvp(
  p_invitation_id uuid,
  p_name text,
  p_attendance text,
  p_guests integer,
  p_message text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
  v_name text := btrim(coalesce(p_name, ''));
  v_message text := btrim(coalesce(p_message, ''));
begin
  if not exists (
    select 1
    from public.invitations
    where invitations.id = p_invitation_id
  ) then
    raise exception 'Undangan tidak ditemukan.';
  end if;

  if char_length(v_name) < 1 or char_length(v_name) > 100 then
    raise exception 'Nama harus 1 sampai 100 karakter.';
  end if;

  if coalesce(p_attendance, '') not in ('Hadir', 'Tidak Hadir') then
    raise exception 'Status kehadiran tidak valid.';
  end if;

  if char_length(v_message) > 300 then
    raise exception 'Ucapan maksimal 300 karakter.';
  end if;

  select rsvps.id
  into v_id
  from public.rsvps
  where rsvps.invitation_id = p_invitation_id
    and lower(rsvps.name) = lower(v_name)
  limit 1;

  if v_id is not null then
    update public.rsvps
    set
      name = v_name,
      attendance = p_attendance,
      guests = case when p_attendance = 'Hadir' then greatest(1, least(coalesce(p_guests, 1), 10)) else 0 end,
      message = case when p_attendance = 'Tidak Hadir' then v_message else '' end,
      submitted_at = now()
    where rsvps.id = v_id
    returning id into v_id;
  else
    insert into public.rsvps (
      invitation_id,
      name,
      attendance,
      guests,
      message
    )
    values (
      p_invitation_id,
      v_name,
      p_attendance,
      case when p_attendance = 'Hadir' then greatest(1, least(coalesce(p_guests, 1), 10)) else 0 end,
      case when p_attendance = 'Tidak Hadir' then v_message else '' end
    )
    returning id into v_id;
  end if;

  return v_id;
end;
$$;

revoke all on function public.get_public_invitation(uuid) from public;
grant execute on function public.get_public_invitation(uuid) to anon, authenticated;

revoke all on function public.submit_rsvp(uuid, text, text, integer, text) from public;
grant execute on function public.submit_rsvp(uuid, text, text, integer, text) to anon, authenticated;

grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.invitations to authenticated;
grant select, delete on public.rsvps to authenticated;
