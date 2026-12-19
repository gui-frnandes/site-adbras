-- Programação do ano: um registro por culto, com a congregação
create table public.cultos (
  id uuid primary key default gen_random_uuid(),
  dia date not null,
  hora time,
  nome text not null,
  congregacao text not null default 'Sede',
  nota text,
  destaque boolean not null default false
);
create index on public.cultos (dia);
alter table public.cultos enable row level security;

create policy "todos leem cultos" on public.cultos for select using (true);
create policy "admins editam cultos" on public.cultos for all to authenticated
  using (exists (select 1 from public.admins where email = auth.jwt()->>'email'))
  with check (exists (select 1 from public.admins where email = auth.jwt()->>'email'));

grant select on public.cultos to anon;
grant select, insert, update, delete on public.cultos to authenticated;
