-- ==========================================================================
-- EpopeYa - Esquema inicial
-- Principios: solo usuarios autenticados con cuenta; el cliente SOLO LEE
-- (excepto columnas de perfil/mascota); toda escritura de economia,
-- progreso y recompensas pasa por funciones RPC validadas en el servidor.
-- Requisito de proyecto: desactivar "Anonymous sign-ins" en Auth.
-- ==========================================================================

-- Schema privado (no expuesto por la Data API): respuestas correctas y helpers
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- ==========================================
-- 1. PERFIL DE USUARIO Y MASCOTA
-- ==========================================
create table public.info_user (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text check (nombre is null or char_length(nombre) between 1 and 50),
  monedas integer not null default 0 check (monedas >= 0),
  boletos integer not null default 3 check (boletos >= 0),
  racha_actual integer not null default 0 check (racha_actual >= 0),
  racha_maxima integer not null default 0 check (racha_maxima >= 0),
  ultima_actividad_at timestamptz,
  zona_horaria text not null default 'America/La_Paz',
  hora_recordatorio time,
  created_at timestamptz not null default now(),
  check (racha_maxima >= racha_actual)
);

create table public.mascota (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.info_user(id) on delete cascade,
  nombre text not null default 'Ñawi' check (char_length(nombre) between 1 and 30),
  emocion_actual text not null default 'feliz'
    check (emocion_actual in ('feliz', 'enojada', 'curiosa')),
  created_at timestamptz not null default now()
);

-- Valida que zona_horaria exista (un check no puede consultar pg_timezone_names)
create or replace function private.validar_zona_horaria()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not exists (
    select 1 from pg_catalog.pg_timezone_names where name = new.zona_horaria
  ) then
    raise exception 'Zona horaria invalida: %', new.zona_horaria using errcode = '22023';
  end if;
  return new;
end;
$$;

create trigger info_user_validar_zona_horaria
  before insert or update of zona_horaria on public.info_user
  for each row execute function private.validar_zona_horaria();

-- ==========================================
-- 2. CATALOGO DE ROPA Y ESTADO POR MASCOTA
-- ==========================================
create table public.ropa (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (char_length(nombre) between 1 and 80),
  categoria text not null check (categoria in ('cabeza', 'torso', 'piernas', 'pies', 'accesorio')),
  precio integer not null default 0 check (precio >= 0),
  asset_url text
);

create table public.mascota_ropa (
  id uuid primary key default gen_random_uuid(),
  mascota_id uuid not null references public.mascota(id) on delete cascade,
  ropa_id uuid not null references public.ropa(id) on delete cascade,
  adquirido boolean not null default false,
  equipado boolean not null default false,
  unique (mascota_id, ropa_id),
  check (not equipado or adquirido)
);

-- ==========================================
-- 3. NARRATIVA: CAPITULOS, ESCENAS Y DECISIONES
-- ==========================================
create table public.capitulo (
  id uuid primary key default gen_random_uuid(),
  orden integer not null unique check (orden > 0),
  nombre text not null,
  descripcion text,
  era text,
  portada_url text,
  disponible boolean not null default false
);

create table public.escena (
  id uuid primary key default gen_random_uuid(),
  capitulo_id uuid not null references public.capitulo(id) on delete cascade,
  escena_retorno_id uuid,
  titulo text,
  contenido_narrativo text,
  dialogo_mascota text,
  tipo_escena text not null default '2d' check (tipo_escena in ('2d', '3d_threejs')),
  -- Formato publico: [{"id": "a", "texto": "..."}]. NUNCA incluir aqui
  -- si es correcta ni la escena siguiente: eso vive en private.escena_opcion.
  decision jsonb not null default '[]'::jsonb check (jsonb_typeof(decision) = 'array'),
  es_inicio boolean not null default false,
  es_final boolean not null default false,
  es_consecuencia boolean not null default false,
  asset_url text,
  unique (capitulo_id, id),
  -- la escena de retorno debe ser del mismo capitulo
  foreign key (capitulo_id, escena_retorno_id)
    references public.escena (capitulo_id, id) on delete set null (escena_retorno_id)
);

-- Una sola escena de inicio por capitulo
create unique index escena_un_inicio_por_capitulo
  on public.escena (capitulo_id) where es_inicio;

create table public.decision_usuario (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.info_user(id) on delete cascade,
  escena_id uuid not null references public.escena(id) on delete cascade,
  opcion_id text not null,
  fallida boolean not null default false,
  intentos integer not null default 1 check (intentos >= 1),
  actualizado_at timestamptz not null default now(),
  unique (user_id, escena_id, opcion_id)
);

-- Resultado de cada opcion (privado: el cliente nunca lo lee)
create table private.escena_opcion (
  escena_id uuid not null references public.escena(id) on delete cascade,
  opcion_id text not null,
  es_correcta boolean not null,
  siguiente_escena_id uuid references public.escena(id) on delete set null,
  primary key (escena_id, opcion_id)
);
alter table private.escena_opcion enable row level security;

-- ==========================================
-- 4. PROGRESO, TESTS Y COLECCIONABLES
-- ==========================================
create table public.progreso_usuario (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.info_user(id) on delete cascade,
  capitulo_id uuid not null references public.capitulo(id) on delete cascade,
  escena_actual_id uuid,
  estado text not null default 'en_progreso'
    check (estado in ('bloqueado', 'en_progreso', 'completado')),
  completado_at timestamptz,
  unique (user_id, capitulo_id),
  check (estado <> 'completado' or completado_at is not null),
  -- la escena actual debe pertenecer al capitulo
  foreign key (capitulo_id, escena_actual_id)
    references public.escena (capitulo_id, id) on delete set null (escena_actual_id)
);

create table public.coleccionable (
  id uuid primary key default gen_random_uuid(),
  capitulo_id uuid references public.capitulo(id) on delete set null,
  nombre text not null,
  descripcion text,
  rareza text check (rareza is null or rareza in ('comun', 'rara', 'epica', 'legendaria')),
  tipo text check (tipo is null or tipo in ('historia', 'gachapon', 'cartas')),
  imagen_url text
);

create table public.coleccionable_user (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.info_user(id) on delete cascade,
  coleccionable_id uuid not null references public.coleccionable(id) on delete cascade,
  obtenido_en timestamptz not null default now(),
  unique (user_id, coleccionable_id)
);

create table public.test (
  id uuid primary key default gen_random_uuid(),
  capitulo_id uuid not null references public.capitulo(id) on delete cascade,
  pregunta text not null,
  -- Formato publico: [{"id": "a", "texto": "..."}]. La correcta vive en private.test_respuesta.
  opciones jsonb not null default '[]'::jsonb check (jsonb_typeof(opciones) = 'array'),
  recompensa_monedas integer not null default 0 check (recompensa_monedas >= 0),
  coleccionable_recompensa_id uuid references public.coleccionable(id) on delete set null
);

create table private.test_respuesta (
  test_id uuid primary key references public.test(id) on delete cascade,
  opcion_correcta_id text not null
);
alter table private.test_respuesta enable row level security;

create table public.test_usuario (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.info_user(id) on delete cascade,
  test_id uuid not null references public.test(id) on delete cascade,
  completado boolean not null default true,
  completado_at timestamptz not null default now(),
  unique (user_id, test_id)
);

-- ==========================================
-- 5. INDICES EN CLAVES FORANEAS
-- (los unique con user_id / capitulo_id / mascota_id al inicio ya cubren esas FK)
-- ==========================================
create index escena_escena_retorno_id_idx on public.escena (escena_retorno_id) where escena_retorno_id is not null;
create index decision_usuario_escena_id_idx on public.decision_usuario (escena_id);
create index progreso_usuario_capitulo_id_idx on public.progreso_usuario (capitulo_id);
create index progreso_usuario_escena_actual_id_idx on public.progreso_usuario (escena_actual_id) where escena_actual_id is not null;
create index coleccionable_capitulo_id_idx on public.coleccionable (capitulo_id) where capitulo_id is not null;
create index coleccionable_user_coleccionable_id_idx on public.coleccionable_user (coleccionable_id);
create index test_capitulo_id_idx on public.test (capitulo_id);
create index test_coleccionable_recompensa_id_idx on public.test (coleccionable_recompensa_id) where coleccionable_recompensa_id is not null;
create index mascota_ropa_ropa_id_idx on public.mascota_ropa (ropa_id);
create index test_usuario_test_id_idx on public.test_usuario (test_id);
create index escena_opcion_siguiente_idx on private.escena_opcion (siguiente_escena_id) where siguiente_escena_id is not null;

-- ==========================================
-- 6. ALTA AUTOMATICA DE USUARIO (schema privado, no invocable por la API)
-- ==========================================
create or replace function private.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_nombre text;
begin
  -- raw_user_meta_data lo edita el usuario: solo se usa como nombre visible, recortado
  v_nombre := nullif(left(btrim(coalesce(
    new.raw_user_meta_data->>'nombre',
    split_part(coalesce(new.email, ''), '@', 1)
  )), 50), '');

  insert into public.info_user (id, nombre) values (new.id, v_nombre);
  insert into public.mascota (user_id) values (new.id);
  return new;
end;
$$;

revoke all on function private.handle_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function private.handle_new_user();

-- ==========================================
-- 7. PRIVILEGIOS (minimo necesario) Y RLS
-- ==========================================
alter table public.info_user enable row level security;
alter table public.mascota enable row level security;
alter table public.ropa enable row level security;
alter table public.mascota_ropa enable row level security;
alter table public.capitulo enable row level security;
alter table public.escena enable row level security;
alter table public.decision_usuario enable row level security;
alter table public.progreso_usuario enable row level security;
alter table public.coleccionable enable row level security;
alter table public.coleccionable_user enable row level security;
alter table public.test enable row level security;
alter table public.test_usuario enable row level security;

revoke all on
  public.info_user, public.mascota, public.ropa, public.mascota_ropa,
  public.capitulo, public.escena, public.decision_usuario,
  public.progreso_usuario, public.coleccionable, public.coleccionable_user,
  public.test, public.test_usuario
from anon, authenticated;

grant select on
  public.info_user, public.mascota, public.ropa, public.mascota_ropa,
  public.capitulo, public.escena, public.decision_usuario,
  public.progreso_usuario, public.coleccionable, public.coleccionable_user,
  public.test, public.test_usuario
to authenticated;

-- Unicas escrituras directas del cliente
grant update (nombre, zona_horaria, hora_recordatorio) on public.info_user to authenticated;
grant update (nombre, emocion_actual) on public.mascota to authenticated;

-- Catalogo y contenido: solo usuarios autenticados
create policy "ropa_select_authenticated" on public.ropa
  for select to authenticated using (true);
create policy "capitulo_select_authenticated" on public.capitulo
  for select to authenticated using (true);
create policy "escena_select_authenticated" on public.escena
  for select to authenticated using (true);
create policy "coleccionable_select_authenticated" on public.coleccionable
  for select to authenticated using (true);
create policy "test_select_authenticated" on public.test
  for select to authenticated using (true);

-- Datos propios (lectura)
create policy "info_user_select_own" on public.info_user
  for select to authenticated using ((select auth.uid()) = id);
create policy "mascota_select_own" on public.mascota
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "mascota_ropa_select_own" on public.mascota_ropa
  for select to authenticated using (
    exists (
      select 1 from public.mascota m
      where m.id = mascota_id and m.user_id = (select auth.uid())
    )
  );
create policy "decision_usuario_select_own" on public.decision_usuario
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "progreso_usuario_select_own" on public.progreso_usuario
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "coleccionable_user_select_own" on public.coleccionable_user
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "test_usuario_select_own" on public.test_usuario
  for select to authenticated using ((select auth.uid()) = user_id);

-- Datos propios (edicion de columnas permitidas por el grant)
create policy "info_user_update_own" on public.info_user
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "mascota_update_own" on public.mascota
  for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- ==========================================
-- 8. FUNCIONES RPC (escrituras validadas en servidor)
-- security definer + search_path vacio + comprobacion de auth.uid().
-- EXECUTE solo para authenticated.
-- ==========================================

-- Boleto diario por inicio de sesion y actualizacion de racha (segun zona horaria del usuario)
create or replace function public.registrar_inicio_sesion()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_user public.info_user%rowtype;
  v_hoy date;
  v_ultimo date;
  v_racha integer;
  v_maxima integer;
begin
  if v_uid is null then
    raise exception 'No autenticado' using errcode = '28000';
  end if;

  select * into v_user from public.info_user where id = v_uid for update;
  if not found then
    raise exception 'Perfil no encontrado' using errcode = 'P0002';
  end if;

  v_hoy := (now() at time zone v_user.zona_horaria)::date;
  v_ultimo := (v_user.ultima_actividad_at at time zone v_user.zona_horaria)::date;

  if v_ultimo is not distinct from v_hoy then
    return jsonb_build_object(
      'boleto_otorgado', false, 'boletos', v_user.boletos,
      'racha_actual', v_user.racha_actual, 'racha_maxima', v_user.racha_maxima
    );
  end if;

  v_racha := case when v_ultimo = v_hoy - 1 then v_user.racha_actual + 1 else 1 end;
  v_maxima := greatest(v_user.racha_maxima, v_racha);

  update public.info_user
     set boletos = boletos + 1,
         racha_actual = v_racha,
         racha_maxima = v_maxima,
         ultima_actividad_at = now()
   where id = v_uid;

  return jsonb_build_object(
    'boleto_otorgado', true, 'boletos', v_user.boletos + 1,
    'racha_actual', v_racha, 'racha_maxima', v_maxima
  );
end;
$$;

create or replace function public.comprar_ropa(p_ropa_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_mascota uuid;
  v_precio integer;
  v_monedas integer;
begin
  if v_uid is null then
    raise exception 'No autenticado' using errcode = '28000';
  end if;

  select precio into v_precio from public.ropa where id = p_ropa_id;
  if not found then
    raise exception 'Prenda no encontrada' using errcode = 'P0002';
  end if;

  select id into v_mascota from public.mascota where user_id = v_uid;
  if v_mascota is null then
    raise exception 'Mascota no encontrada' using errcode = 'P0002';
  end if;

  select monedas into v_monedas from public.info_user where id = v_uid for update;

  if exists (
    select 1 from public.mascota_ropa
    where mascota_id = v_mascota and ropa_id = p_ropa_id and adquirido
  ) then
    raise exception 'La prenda ya fue adquirida' using errcode = '23505';
  end if;

  if v_monedas < v_precio then
    raise exception 'Monedas insuficientes' using errcode = '22023';
  end if;

  update public.info_user set monedas = monedas - v_precio where id = v_uid;

  insert into public.mascota_ropa (mascota_id, ropa_id, adquirido)
  values (v_mascota, p_ropa_id, true)
  on conflict (mascota_id, ropa_id) do update set adquirido = true;

  return jsonb_build_object('monedas', v_monedas - v_precio);
end;
$$;

-- Equipa o desequipa; al equipar, desequipa otras prendas de la misma categoria
create or replace function public.equipar_ropa(p_ropa_id uuid, p_equipar boolean)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_mascota uuid;
  v_categoria text;
begin
  if v_uid is null then
    raise exception 'No autenticado' using errcode = '28000';
  end if;

  select id into v_mascota from public.mascota where user_id = v_uid for update;
  if v_mascota is null then
    raise exception 'Mascota no encontrada' using errcode = 'P0002';
  end if;

  select categoria into v_categoria from public.ropa where id = p_ropa_id;
  if not found then
    raise exception 'Prenda no encontrada' using errcode = 'P0002';
  end if;

  if not exists (
    select 1 from public.mascota_ropa
    where mascota_id = v_mascota and ropa_id = p_ropa_id and adquirido
  ) then
    raise exception 'La prenda no ha sido adquirida' using errcode = '42501';
  end if;

  if p_equipar then
    update public.mascota_ropa mr
       set equipado = false
      from public.ropa r
     where mr.ropa_id = r.id
       and mr.mascota_id = v_mascota
       and r.categoria = v_categoria
       and mr.ropa_id <> p_ropa_id
       and mr.equipado;
  end if;

  update public.mascota_ropa
     set equipado = p_equipar
   where mascota_id = v_mascota and ropa_id = p_ropa_id;
end;
$$;

-- Inicia (o retoma) un capitulo disponible
create or replace function public.iniciar_capitulo(p_capitulo_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_inicio uuid;
  v_progreso public.progreso_usuario%rowtype;
begin
  if v_uid is null then
    raise exception 'No autenticado' using errcode = '28000';
  end if;

  if not exists (select 1 from public.capitulo where id = p_capitulo_id and disponible) then
    raise exception 'Capitulo no disponible' using errcode = '42501';
  end if;

  select id into v_inicio from public.escena
   where capitulo_id = p_capitulo_id and es_inicio;
  if v_inicio is null then
    raise exception 'El capitulo no tiene escena de inicio' using errcode = 'P0002';
  end if;

  insert into public.progreso_usuario (user_id, capitulo_id, escena_actual_id)
  values (v_uid, p_capitulo_id, v_inicio)
  on conflict (user_id, capitulo_id) do nothing;

  select * into v_progreso from public.progreso_usuario
   where user_id = v_uid and capitulo_id = p_capitulo_id;

  if v_progreso.estado = 'bloqueado' then
    raise exception 'Capitulo bloqueado' using errcode = '42501';
  end if;

  return jsonb_build_object(
    'escena_actual_id', v_progreso.escena_actual_id,
    'estado', v_progreso.estado
  );
end;
$$;

-- Registra una decision en la escena actual y avanza segun el resultado privado
create or replace function public.registrar_decision(p_escena_id uuid, p_opcion_id text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_capitulo uuid;
  v_progreso public.progreso_usuario%rowtype;
  v_opcion private.escena_opcion%rowtype;
  v_final boolean := false;
begin
  if v_uid is null then
    raise exception 'No autenticado' using errcode = '28000';
  end if;

  select e.capitulo_id into v_capitulo
    from public.escena e
    join public.capitulo c on c.id = e.capitulo_id
   where e.id = p_escena_id and c.disponible;
  if v_capitulo is null then
    raise exception 'Escena no disponible' using errcode = '42501';
  end if;

  select * into v_progreso from public.progreso_usuario
   where user_id = v_uid and capitulo_id = v_capitulo for update;
  if not found or v_progreso.estado <> 'en_progreso' then
    raise exception 'Capitulo no en progreso' using errcode = '42501';
  end if;
  if v_progreso.escena_actual_id is distinct from p_escena_id then
    raise exception 'La escena no es la escena actual' using errcode = '42501';
  end if;

  select * into v_opcion from private.escena_opcion
   where escena_id = p_escena_id and opcion_id = p_opcion_id;
  if not found then
    raise exception 'Opcion invalida' using errcode = '22023';
  end if;

  insert into public.decision_usuario (user_id, escena_id, opcion_id, fallida)
  values (v_uid, p_escena_id, p_opcion_id, not v_opcion.es_correcta)
  on conflict (user_id, escena_id, opcion_id) do update
    set intentos = public.decision_usuario.intentos + 1,
        fallida = excluded.fallida,
        actualizado_at = now();

  if v_opcion.siguiente_escena_id is not null then
    select es_final into v_final from public.escena where id = v_opcion.siguiente_escena_id;

    update public.progreso_usuario
       set escena_actual_id = v_opcion.siguiente_escena_id,
           estado = case when v_final then 'completado' else estado end,
           completado_at = case when v_final then now() else completado_at end
     where id = v_progreso.id;
  end if;

  return jsonb_build_object(
    'fallida', not v_opcion.es_correcta,
    'siguiente_escena_id', v_opcion.siguiente_escena_id,
    'capitulo_completado', coalesce(v_final, false)
  );
end;
$$;

-- Desde una escena de consecuencia, vuelve a la escena de retorno
create or replace function public.continuar_desde_consecuencia(p_escena_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_escena public.escena%rowtype;
begin
  if v_uid is null then
    raise exception 'No autenticado' using errcode = '28000';
  end if;

  select * into v_escena from public.escena where id = p_escena_id;
  if not found or not v_escena.es_consecuencia or v_escena.escena_retorno_id is null then
    raise exception 'Escena de consecuencia invalida' using errcode = '22023';
  end if;

  update public.progreso_usuario
     set escena_actual_id = v_escena.escena_retorno_id
   where user_id = v_uid
     and capitulo_id = v_escena.capitulo_id
     and estado = 'en_progreso'
     and escena_actual_id = p_escena_id;
  if not found then
    raise exception 'La escena no es la escena actual' using errcode = '42501';
  end if;

  return jsonb_build_object('escena_actual_id', v_escena.escena_retorno_id);
end;
$$;

-- Responde el test de un capitulo COMPLETADO; otorga recompensa una sola vez
create or replace function public.completar_test(p_test_id uuid, p_opcion_id text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_test public.test%rowtype;
  v_correcta text;
  v_filas integer;
begin
  if v_uid is null then
    raise exception 'No autenticado' using errcode = '28000';
  end if;

  select * into v_test from public.test where id = p_test_id;
  if not found then
    raise exception 'Test no encontrado' using errcode = 'P0002';
  end if;

  if not exists (
    select 1 from public.progreso_usuario
    where user_id = v_uid and capitulo_id = v_test.capitulo_id and estado = 'completado'
  ) then
    raise exception 'Debes completar el capitulo primero' using errcode = '42501';
  end if;

  select opcion_correcta_id into v_correcta from private.test_respuesta where test_id = p_test_id;
  if v_correcta is null then
    raise exception 'Test sin respuesta configurada' using errcode = 'P0002';
  end if;

  if p_opcion_id is distinct from v_correcta then
    return jsonb_build_object('correcto', false, 'monedas_otorgadas', 0, 'ya_completado', false);
  end if;

  insert into public.test_usuario (user_id, test_id)
  values (v_uid, p_test_id)
  on conflict (user_id, test_id) do nothing;
  get diagnostics v_filas = row_count;

  if v_filas = 0 then
    return jsonb_build_object('correcto', true, 'monedas_otorgadas', 0, 'ya_completado', true);
  end if;

  update public.info_user set monedas = monedas + v_test.recompensa_monedas where id = v_uid;

  if v_test.coleccionable_recompensa_id is not null then
    insert into public.coleccionable_user (user_id, coleccionable_id)
    values (v_uid, v_test.coleccionable_recompensa_id)
    on conflict (user_id, coleccionable_id) do nothing;
  end if;

  return jsonb_build_object(
    'correcto', true,
    'monedas_otorgadas', v_test.recompensa_monedas,
    'ya_completado', false
  );
end;
$$;

-- Maquina gachapon: gasta 1 boleto y entrega un coleccionable de tipo 'gachapon'.
-- Primero se sortea la rareza (60/25/10/5, solo entre las que tienen items) y luego un item al azar.
create or replace function public.usar_gachapon()
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := (select auth.uid());
  v_boletos integer;
  v_rareza text;
  v_item public.coleccionable%rowtype;
  v_filas integer;
  v_monedas integer := 0;
begin
  if v_uid is null then
    raise exception 'No autenticado' using errcode = '28000';
  end if;

  select boletos into v_boletos from public.info_user where id = v_uid for update;
  if not found then
    raise exception 'Perfil no encontrado' using errcode = 'P0002';
  end if;
  if v_boletos < 1 then
    raise exception 'Boletos insuficientes' using errcode = '22023';
  end if;

  select p.rareza into v_rareza
    from (values ('comun', 60), ('rara', 25), ('epica', 10), ('legendaria', 5)) as p(rareza, peso)
   where exists (
     select 1 from public.coleccionable c
      where c.tipo = 'gachapon' and c.rareza = p.rareza
   )
   order by -ln(1.0 - random()) / p.peso
   limit 1;
  if v_rareza is null then
    raise exception 'La maquina no tiene premios' using errcode = 'P0002';
  end if;

  select * into v_item from public.coleccionable
   where tipo = 'gachapon' and rareza = v_rareza
   order by random()
   limit 1;

  insert into public.coleccionable_user (user_id, coleccionable_id)
  values (v_uid, v_item.id)
  on conflict (user_id, coleccionable_id) do nothing;
  get diagnostics v_filas = row_count;

  -- Duplicado: compensacion en monedas segun rareza
  if v_filas = 0 then
    v_monedas := case v_item.rareza
      when 'comun' then 5
      when 'rara' then 15
      when 'epica' then 40
      when 'legendaria' then 100
      else 0
    end;
  end if;

  update public.info_user
     set boletos = boletos - 1,
         monedas = monedas + v_monedas
   where id = v_uid;

  return jsonb_build_object(
    'coleccionable_id', v_item.id,
    'nombre', v_item.nombre,
    'rareza', v_item.rareza,
    'imagen_url', v_item.imagen_url,
    'es_duplicado', v_filas = 0,
    'monedas_otorgadas', v_monedas,
    'boletos', v_boletos - 1
  );
end;
$$;

-- EXECUTE solo para authenticated
revoke all on function public.usar_gachapon() from public, anon;
grant execute on function public.usar_gachapon() to authenticated;
revoke all on function public.registrar_inicio_sesion() from public, anon;
revoke all on function public.comprar_ropa(uuid) from public, anon;
revoke all on function public.equipar_ropa(uuid, boolean) from public, anon;
revoke all on function public.iniciar_capitulo(uuid) from public, anon;
revoke all on function public.registrar_decision(uuid, text) from public, anon;
revoke all on function public.continuar_desde_consecuencia(uuid) from public, anon;
revoke all on function public.completar_test(uuid, text) from public, anon;

grant execute on function public.registrar_inicio_sesion() to authenticated;
grant execute on function public.comprar_ropa(uuid) to authenticated;
grant execute on function public.equipar_ropa(uuid, boolean) to authenticated;
grant execute on function public.iniciar_capitulo(uuid) to authenticated;
grant execute on function public.registrar_decision(uuid, text) to authenticated;
grant execute on function public.continuar_desde_consecuencia(uuid) to authenticated;
grant execute on function public.completar_test(uuid, text) to authenticated;
