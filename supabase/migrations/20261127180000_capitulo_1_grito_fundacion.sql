-- Capitulo 1 (era "el-grito-de-la-fundacion"): escenas, consecuencias y opciones.
-- Las respuestas/destinos viven en private.escena_opcion; escena.decision solo lleva id y texto.
do $$
declare
  v_cap uuid;
  e1 uuid; e2 uuid; e3 uuid; e4 uuid; e5 uuid;
  c1 uuid; c2 uuid; c3 uuid; c4 uuid;
begin
  if exists (select 1 from public.capitulo where orden = 1) then
    raise exception 'El capitulo 1 ya existe';
  end if;

  insert into public.capitulo (orden, nombre, descripcion, era, portada_url, disponible)
  values (1, 'El Grito del 25 de Mayo de 1809',
    'Chuquisaca, 25 de mayo de 1809: la noche en que la campana de San Francisco encendió el primer grito libertario de América.',
    'el-grito-de-la-fundacion', '/escenas/3.jpg.jpeg', true)
  returning id into v_cap;

  insert into public.escena (capitulo_id, titulo, contenido_narrativo, dialogo_mascota, tipo_escena, decision, es_inicio, asset_url)
  values (v_cap, 'El Rumor en la Plaza',
    'Chuquisaca, 25 de mayo de 1809. La ciudad parece dormir, pero en cada esquina arde un secreto: se rumorea que las autoridades planean entregar estas tierras a la corona portuguesa y arrestar a los oidores de la Audiencia.',
    '¡Ojo aquí! La tensión se corta con cuchillo. Si nos quedamos de brazos cruzados, mañana amanecemos sin líderes y con bandera ajena. ¿Cómo movemos a la gente?',
    '2d',
    '[{"id":"a","texto":"Reunir a los universitarios y vecinos frente al edificio de la Audiencia para exigir la liberación de los detenidos."},{"id":"b","texto":"Repartir volantes invitando a un torneo nocturno de taba para distraer a los guardias."}]'::jsonb,
    true, '/escenas/3.jpg.jpeg')
  returning id into e1;

  insert into public.escena (capitulo_id, titulo, contenido_narrativo, dialogo_mascota, tipo_escena, decision, asset_url)
  values (v_cap, 'La Carrera hacia San Francisco',
    'El tumulto crece frente a la Audiencia y los disparos al aire dispersan a la primera multitud. Para que toda la villa despierte y no quede como una simple pelea callejera, hace falta una señal que se escuche en cada rincón.',
    '¡El campanario de San Francisco! Si logramos llegar antes de que cierren las puertas, toda Chuquisaca sabrá que el levantamiento empezó. ¡Cuidado en el cruce!',
    '2d',
    '[{"id":"a","texto":"Escabullirse por los callejones laterales junto a los estudiantes para entrar al templo antes de que llegue la guardia."},{"id":"b","texto":"Enfrentar de frente a la patrulla armada gritando discursos en latín jurídico."}]'::jsonb,
    '/escenas/1.jpg.jpeg')
  returning id into e2;

  insert into public.escena (capitulo_id, titulo, contenido_narrativo, dialogo_mascota, tipo_escena, decision, asset_url)
  values (v_cap, 'En lo Alto del Campanario',
    'Logran subir las escaleras de piedra hasta la torre. El aire es helado y el bronce de la campana brilla con el reflejo de las antorchas que ya empiezan a encenderse abajo.',
    'Ahí está. Si suena débil, creerán que es misa de madrugada. Si la haces repicar con todo, no habrá vuelta atrás para Charcas.',
    '2d',
    '[{"id":"a","texto":"Tirar de la cuerda con todas las fuerzas y golpear el bronce sin descanso hasta que la campana vibre al límite y se raje."},{"id":"b","texto":"Dar tres campanadas suaves y pausadas para no molestar el sueño de los vecinos mayores."}]'::jsonb,
    '/escenas/2.jpg.jpeg')
  returning id into e3;

  insert into public.escena (capitulo_id, titulo, contenido_narrativo, dialogo_mascota, tipo_escena, decision)
  values (v_cap, 'El Eco de la Campana Rajada',
    '¡CLANG! El golpe final parte el bronce con una grieta inconfundible, pero su estruendo retumba por toda la villa. Puertas y ventanas se abren de golpe; el pueblo toma las calles al grito de lealtad y libertad.',
    '¡Lo logramos! Esa grieta no fue un accidente: fue la marca del primer grito libertario de América. Pero la noche recién empieza; hay que mantener a la gente unida.',
    '2d',
    '[{"id":"a","texto":"Organizar guardias vecinales en las plazas y proclamar la junta que defenderá Chuquisaca frente a las autoridades coloniales."},{"id":"b","texto":"Declarar victoria inmediata e irse todos a dormir dejando las plazas vacías hasta el lunes."}]'::jsonb)
  returning id into e4;

  -- Cierre del capitulo (texto de cierre provisional, derivado de la opcion historica 4A)
  insert into public.escena (capitulo_id, titulo, contenido_narrativo, tipo_escena, decision, es_final)
  values (v_cap, 'Chuquisaca se mantiene en pie',
    'Los vecinos montan guardia en las plazas y la junta queda proclamada. Chuquisaca resiste unida frente a las autoridades coloniales.',
    '2d', '[]'::jsonb, true)
  returning id into e5;

  -- Escenas de consecuencia (desvios): regresan a su escena de decision
  insert into public.escena (capitulo_id, escena_retorno_id, titulo, contenido_narrativo, tipo_escena, decision, es_consecuencia, asset_url)
  values (v_cap, e1, 'Un desvío sin salida',
    'Los guardias ganan todas las apuestas, confiscan los volantes y nadie se entera del levantamiento. La chinchilla se tapa la cara con su bicornio.',
    '2d', '[]'::jsonb, true, '/escenas/error2.jpeg')
  returning id into c1;

  insert into public.escena (capitulo_id, escena_retorno_id, titulo, contenido_narrativo, dialogo_mascota, tipo_escena, decision, es_consecuencia, asset_url)
  values (v_cap, e2, 'El latín no basta',
    'El capitán no entiende una palabra de latín, ordena cerrar la calle y el campanario queda bloqueado toda la noche.',
    'El latín no detiene mosquetes.',
    '2d', '[]'::jsonb, true, '/escenas/error1.jpeg')
  returning id into c2;

  insert into public.escena (capitulo_id, escena_retorno_id, titulo, contenido_narrativo, tipo_escena, decision, es_consecuencia, asset_url)
  values (v_cap, e3, 'Demasiada cortesía',
    'Media ciudad piensa que son las tres de la mañana y se vuelve a tapar con frazadas. El levantamiento se pospone por exceso de cortesía.',
    '2d', '[]'::jsonb, true, '/escenas/error3.png')
  returning id into c3;

  insert into public.escena (capitulo_id, escena_retorno_id, titulo, contenido_narrativo, tipo_escena, decision, es_consecuencia, asset_url)
  values (v_cap, e4, 'Victoria a medias',
    'Al amanecer, los funcionarios recuperan el control sin resistencia mientras todos desayunan marraqueta. La chinchilla suspira ajustándose el sombrero.',
    '2d', '[]'::jsonb, true, '/escenas/error4.png')
  returning id into c4;

  -- Resultado privado de cada opcion
  insert into private.escena_opcion (escena_id, opcion_id, es_correcta, siguiente_escena_id) values
    (e1, 'a', true,  e2), (e1, 'b', false, c1),
    (e2, 'a', true,  e3), (e2, 'b', false, c2),
    (e3, 'a', true,  e4), (e3, 'b', false, c3),
    (e4, 'a', true,  e5), (e4, 'b', false, c4);
end;
$$;


