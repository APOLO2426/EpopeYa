-- Capitulo 1: rutas de imagenes renombradas. El numero del archivo = numero de escena.
-- escenaN.* = escena N; escenaN-error.* = consecuencia del desvio de la decision N.
update public.escena e
   set asset_url = v.url
  from (values
    ('El Rumor en la Plaza',           '/escenas/cap1/escena1.jpeg'),
    ('La Carrera hacia San Francisco', '/escenas/cap1/escena2.jpeg'),
    ('En lo Alto del Campanario',      '/escenas/cap1/escena3.jpeg'),
    ('El Eco de la Campana Rajada',    '/escenas/cap1/escena4.jpeg'),
    ('Un desvío sin salida',           '/escenas/cap1/escena1-error.jpeg'),
    ('El latín no basta',              '/escenas/cap1/escena2-error.jpeg'),
    ('Demasiada cortesía',             '/escenas/cap1/escena3-error.png'),
    ('Victoria a medias',              '/escenas/cap1/escena4-error.png')
  ) as v(titulo, url)
 where e.titulo = v.titulo
   and e.capitulo_id = (select id from public.capitulo where orden = 1);

update public.capitulo
   set portada_url = '/escenas/cap1/escena1.jpeg'
 where orden = 1;
