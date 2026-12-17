create table public.admins (email text primary key);
create table public.content (id int primary key check (id = 1), data jsonb not null);
alter table public.admins enable row level security;
alter table public.content enable row level security;

-- Quem pode editar (adicione a liderança aqui, e-mail em minúsculas)
insert into public.admins values ('gui.ff3rnand3s@gmail.com');

create policy "ver proprio acesso" on public.admins for select using (email = auth.jwt()->>'email');
create policy "todos leem" on public.content for select using (true);
create policy "admins editam" on public.content for all to authenticated
  using (exists (select 1 from public.admins where email = auth.jwt()->>'email'))
  with check (exists (select 1 from public.admins where email = auth.jwt()->>'email'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site', 'site', true, 5242880, '{image/jpeg,image/png,image/webp}');
create policy "admins enviam imagens" on storage.objects for insert
  with check (bucket_id = 'site' and exists (select 1 from public.admins where email = auth.jwt()->>'email'));

-- Projetos novos não liberam as tabelas para a API automaticamente
grant select on public.content to anon;
grant select, insert, update on public.content to authenticated;
grant select on public.admins to authenticated;
