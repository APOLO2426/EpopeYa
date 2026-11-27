-- Capitulo 1: imagenes convertidas a SVG (escena3-error y escena4-error pendientes).
update public.escena
   set asset_url = replace(asset_url, '.jpeg', '.svg')
 where capitulo_id = (select id from public.capitulo where orden = 1)
   and asset_url in (
     '/escenas/cap1/escena1.jpeg', '/escenas/cap1/escena2.jpeg',
     '/escenas/cap1/escena3.jpeg', '/escenas/cap1/escena4.jpeg',
     '/escenas/cap1/escena1-error.jpeg', '/escenas/cap1/escena2-error.jpeg'
   );

update public.capitulo
   set portada_url = '/escenas/cap1/escena1.svg'
 where orden = 1;
