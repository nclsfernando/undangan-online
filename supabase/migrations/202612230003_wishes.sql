-- ucapan bisa dilihat tamu (hanya nama dan pesan), pesan disimpan untuk semua status, maksimal 4 tamu
create or replace function public.get_public_wishes(p_invitation_id uuid)
returns table (name text, message text)
language sql security definer set search_path = '' as $$
  select r.name, r.message from public.rsvps r
  where r.invitation_id = p_invitation_id and r.message <> ''
  order by r.submitted_at desc limit 100;
$$;
revoke all on function public.get_public_wishes(uuid) from public;
grant execute on function public.get_public_wishes(uuid) to anon, authenticated;

create or replace function public.submit_rsvp(p_invitation_id uuid, p_name text, p_attendance text, p_guests integer, p_message text)
returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_name text := btrim(coalesce(p_name, ''));
  v_message text := btrim(coalesce(p_message, ''));
  v_guests integer := case when p_attendance = 'Hadir' then greatest(1, least(coalesce(p_guests, 1), 4)) else 0 end;
begin
  if not exists (select 1 from public.invitations i where i.id = p_invitation_id) then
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
  select r.id into v_id from public.rsvps r
  where r.invitation_id = p_invitation_id and lower(r.name) = lower(v_name) limit 1;
  if v_id is not null then
    update public.rsvps set name = v_name, attendance = p_attendance, guests = v_guests,
      message = v_message, submitted_at = now() where rsvps.id = v_id;
  else
    insert into public.rsvps (invitation_id, name, attendance, guests, message)
    values (p_invitation_id, v_name, p_attendance, v_guests, v_message)
    returning id into v_id;
  end if;
  return v_id;
end;
$$;
