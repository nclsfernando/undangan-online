-- izin tabel untuk Data API
grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.invitations to authenticated;
grant select, delete on public.rsvps to authenticated;

-- semua akun boleh membuat dan mengelola undangan miliknya sendiri
create or replace function public.can_manage(p_invitation uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.invitations i where i.id = p_invitation
    and (public.my_role() = 'super_admin' or i.owner_id = auth.uid())
  )
$$;
grant execute on function public.my_role(), public.can_manage(uuid) to authenticated;

drop policy if exists "organizers read own invitations" on public.invitations;
create policy "organizers read own invitations" on public.invitations for select to authenticated
using (owner_id = auth.uid() or client_id = auth.uid() or public.my_role() = 'super_admin');

drop policy if exists "organizers insert own invitations" on public.invitations;
create policy "organizers insert own invitations" on public.invitations for insert to authenticated
with check (owner_id = auth.uid());

drop policy if exists "organizers update own invitations" on public.invitations;
create policy "organizers update own invitations" on public.invitations for update to authenticated
using (owner_id = auth.uid() or public.my_role() = 'super_admin')
with check (owner_id = auth.uid() or public.my_role() = 'super_admin');

drop policy if exists "organizers delete own invitations" on public.invitations;
create policy "organizers delete own invitations" on public.invitations for delete to authenticated
using (owner_id = auth.uid() or public.my_role() = 'super_admin');

-- hanya organizer dan super admin yang boleh memberi akses ke client
create or replace function public.set_invitation_client(p_invitation uuid, p_email text) returns void
language plpgsql security definer set search_path = '' as $$
declare v_client uuid;
begin
  if not public.can_manage(p_invitation) or public.my_role() not in ('organizer', 'super_admin') then
    raise exception 'Tidak punya akses.';
  end if;
  if btrim(coalesce(p_email, '')) <> '' then
    select id into v_client from public.profiles where lower(email) = lower(btrim(p_email)) and role = 'client';
    if v_client is null then raise exception 'Akun client dengan email itu belum ada.'; end if;
  end if;
  update public.invitations set client_id = v_client where id = p_invitation;
end; $$;

drop policy if exists "unggah foto undangan sendiri" on storage.objects;
create policy "unggah foto undangan sendiri" on storage.objects for insert to authenticated
with check (bucket_id = 'invitation-photos' and (storage.foldername(name))[1] = auth.uid()::text);

notify pgrst, 'reload schema';
