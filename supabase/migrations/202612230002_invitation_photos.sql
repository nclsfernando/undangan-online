insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('invitation-photos', 'invitation-photos', true, 5242880, array['image/jpeg'])
on conflict (id) do nothing;

drop policy if exists "unggah foto undangan sendiri" on storage.objects;
create policy "unggah foto undangan sendiri" on storage.objects
for insert to authenticated
with check (bucket_id = 'invitation-photos' and (storage.foldername(name))[1] = auth.uid()::text);
