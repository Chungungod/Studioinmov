-- Studio INMOV: base de datos del panel de administración.
-- Pegar completo en Supabase > SQL Editor > New query y presionar "Run".
-- Antes de correrlo, cambia el correo de la última línea por el de la persona
-- que va a administrar el sitio.

-- 1. Contenido del sitio: cada taller, profesor/a, evento, bloque de horario
--    o tarifa es una fila. "datos" guarda sus campos; "visible" permite
--    ocultarlo sin borrarlo; "orden" define el orden en el sitio.
create table if not exists public.items (
  id          uuid primary key default gen_random_uuid(),
  seccion     text not null,
  orden       integer not null default 0,
  visible     boolean not null default true,
  datos       jsonb not null default '{}'::jsonb,
  creado      timestamptz not null default now(),
  actualizado timestamptz not null default now()
);
create index if not exists items_seccion_orden on public.items (seccion, orden);

-- 2. Quiénes pueden editar. Solo los correos de esta lista pueden
--    modificar el contenido, aunque otra persona lograra crear una cuenta.
create table if not exists public.admins (
  email text primary key
);
alter table public.admins enable row level security; -- sin reglas: nadie la lee desde el sitio

create or replace function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

-- 3. Reglas de acceso al contenido.
alter table public.items enable row level security;
grant select on public.items to anon, authenticated;
grant insert, update, delete on public.items to authenticated;

drop policy if exists "Visitantes ven lo visible" on public.items;
create policy "Visitantes ven lo visible" on public.items
  for select using (visible or public.es_admin());

drop policy if exists "Admins agregan" on public.items;
create policy "Admins agregan" on public.items
  for insert to authenticated with check (public.es_admin());

drop policy if exists "Admins editan" on public.items;
create policy "Admins editan" on public.items
  for update to authenticated using (public.es_admin()) with check (public.es_admin());

drop policy if exists "Admins borran" on public.items;
create policy "Admins borran" on public.items
  for delete to authenticated using (public.es_admin());

-- 4. Carpeta pública para las fotos que se suben desde el panel.
insert into storage.buckets (id, name, public)
values ('fotos', 'fotos', true)
on conflict (id) do nothing;

drop policy if exists "Admins suben fotos" on storage.objects;
create policy "Admins suben fotos" on storage.objects
  for insert to authenticated with check (bucket_id = 'fotos' and public.es_admin());

drop policy if exists "Admins cambian fotos" on storage.objects;
create policy "Admins cambian fotos" on storage.objects
  for update to authenticated using (bucket_id = 'fotos' and public.es_admin());

drop policy if exists "Admins borran fotos" on storage.objects;
create policy "Admins borran fotos" on storage.objects
  for delete to authenticated using (bucket_id = 'fotos' and public.es_admin());

-- 5. Correo de quien administra (cámbialo antes de correr el script).
--    Para sumar a otra persona más adelante, corre solo esta línea con su correo.
insert into public.admins (email) values ('CORREO-DE-LA-ADMIN@ejemplo.com')
on conflict do nothing;
