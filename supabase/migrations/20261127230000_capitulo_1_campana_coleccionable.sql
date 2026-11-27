-- Coleccionable 3D "Campana de la Libertad" como premio de la trivia del capitulo 1.
-- 1) Nueva columna: clave del modelo 3D que el cliente busca en su registro de modelos.
alter table public.coleccionable
  add column modelo_3d text
  check (modelo_3d is null or modelo_3d ~ '^[a-z0-9-]+$');

comment on column public.coleccionable.modelo_3d is
  'Clave del modelo 3D en el registro del cliente (src/components/shared/three/modelRegistry.ts). Null si no tiene 3D.';

do $$
declare
  v_cap uuid;
  v_col uuid;
  v_ultimo_test uuid;
  v_total integer;
begin
  select id into v_cap from public.capitulo where orden = 1;
  if v_cap is null then
    raise exception 'No existe el capitulo 1';
  end if;
  if exists (select 1 from public.coleccionable where modelo_3d = 'campana-libertad') then
    raise exception 'La Campana de la Libertad ya existe';
  end if;

  insert into public.coleccionable (capitulo_id, nombre, descripcion, rareza, tipo, modelo_3d)
  values (v_cap, 'Campana de la Libertad',
    'Repicó en el templo de San Francisco la noche del 25 de mayo de 1809 hasta rajarse. Su fisura es la marca del primer grito libertario de América.',
    'legendaria', 'historia', 'campana-libertad')
  returning id into v_col;

  -- 2) Premio en la ultima pregunta (la interfaz las muestra en orden de id,
  --    asi que se obtiene al terminar la trivia).
  select id into v_ultimo_test from public.test
   where capitulo_id = v_cap order by id desc limit 1;
  update public.test set coleccionable_recompensa_id = v_col where id = v_ultimo_test;

  -- 3) Entrega retroactiva a quienes ya acertaron todas las preguntas.
  select count(*) into v_total from public.test where capitulo_id = v_cap;
  insert into public.coleccionable_user (user_id, coleccionable_id)
  select tu.user_id, v_col
    from public.test_usuario tu
    join public.test t on t.id = tu.test_id
   where t.capitulo_id = v_cap
   group by tu.user_id
  having count(*) = v_total
  on conflict (user_id, coleccionable_id) do nothing;
end;
$$;
