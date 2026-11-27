-- Capitulo 1: trivia de 3 preguntas. test.opciones publico solo con [{id, texto}];
-- la respuesta correcta vive en private.test_respuesta.
do $$
declare
  v_cap uuid;
  t1 uuid; t2 uuid; t3 uuid;
begin
  select id into v_cap from public.capitulo where orden = 1;
  if v_cap is null then
    raise exception 'No existe el capitulo 1';
  end if;
  if exists (select 1 from public.test where capitulo_id = v_cap) then
    raise exception 'El capitulo 1 ya tiene trivia';
  end if;

  insert into public.test (capitulo_id, pregunta, opciones, recompensa_monedas)
  values (v_cap,
    '¿En qué fecha estalló el levantamiento de Chuquisaca?',
    '[{"id":"a","texto":"6 de agosto de 1825"},{"id":"b","texto":"25 de mayo de 1809"},{"id":"c","texto":"16 de julio de 1809"}]'::jsonb,
    10)
  returning id into t1;

  insert into public.test (capitulo_id, pregunta, opciones, recompensa_monedas)
  values (v_cap,
    '¿Desde qué templo sonó la campana que despertó a toda la villa?',
    '[{"id":"a","texto":"La Catedral Metropolitana"},{"id":"b","texto":"San Felipe Neri"},{"id":"c","texto":"San Francisco"}]'::jsonb,
    10)
  returning id into t2;

  insert into public.test (capitulo_id, pregunta, opciones, recompensa_monedas)
  values (v_cap,
    '¿Qué rumor encendió la indignación de los vecinos?',
    '[{"id":"a","texto":"Que las autoridades entregarían estas tierras a la corona portuguesa"},{"id":"b","texto":"Que cerrarían la universidad de San Francisco Xavier"},{"id":"c","texto":"Que subirían el impuesto a la plata de Potosí"}]'::jsonb,
    10)
  returning id into t3;

  insert into private.test_respuesta (test_id, opcion_correcta_id) values
    (t1, 'b'),
    (t2, 'c'),
    (t3, 'a');
end;
$$;
