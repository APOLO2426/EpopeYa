# MEMORY.md - EpopeYa
Esta sera tu memoria entre sesiones, con un maximo de ~50 lineas: resume o modifica lo que ya no te aporte
## ESTADO ACTUAL
- Esquema inicial APLICADO (migracion `esquema_inicial_epopeya`). 12 tablas public + 2 private, todas con RLS.
- Capitulo 1 CARGADO (era `el-grito-de-la-fundacion`, disponible=true): 4 escenas + final + 4 consecuencias; resultados en private.escena_opcion. Imagenes en `public/escenas/cap1/` en JPEG/PNG (los SVG perdian color, se descartaron): `escenaN.jpeg` = escena N, `escenaN-error.*` = desvio de la decision N (error1/2 .jpeg, error3/4 .png). El numero lo define el usuario y manda sobre el contenido. Escena final sin imagen. Portada = escena1.jpeg. Ultima migracion de rutas: `capitulo_1_imagenes_formato_original`.
## Estructura de modulos
- src/modules/<modulo>/{services,hooks,types,utils,context,_components,<modulo>.tsx}: services solo Supabase, un hook por service, types zod reflejan la BD. Componentes generales en src/components/shared.
- Modulo auth hecho (Google + correo/password, contexto de sesion). Ver src/modules/auth/MEMORY.md.
- Modulo eras hecho: 5 eras oficiales, solo 'el-grito-de-la-fundacion' disponible. Ver src/modules/eras/MEMORY.md.
- Modulo capitulo hecho, ciclo completo (sin verificar en navegador): portada -> escenas y decisiones -> desvios -> capitulo completado -> trivia -> resultados. Ver src/modules/capitulo/MEMORY.md.
- Home (App.tsx): header con nombre + boletos + monedas (`shared/StatBadge`) + cerrar sesion; al elegir era monta `Capitulo`.
## Diseno
- Paleta Chinchilla Diplomatica en src/index.css (tokens shadcn): fondo #F1F5F9, card #E2E8F0, texto #334155, bordes #94A3B8, primary #475569, secondary #F8C6B6, destructive #D97706, muted-foreground #64748B. Modo oscuro derivado.
- ui/input.tsx y ui/label.tsx creados a mano (registro shadcn sin red).
- Skill ux-ui aplicada: targets >=44px, animaciones 300ms con motion-reduce, errores con icono, `shared/EmptyState`.
- Docs de contexto: `docs/agents_md_epopeya_development_specification.md`.
## Decisiones
- Solo usuarios autenticados (sin anonymous). Sin acceso `anon`.
- Cliente solo hace SELECT; escrituras directas solo info_user(nombre, zona_horaria, hora_recordatorio) y mascota(nombre, emocion_actual). El resto via RPC security definer.
- Respuestas correctas y destinos en schema `private`. `escena.decision` y `test.opciones` publicos solo con [{id, texto}].
- Monedas solo por completar_test. Boletos: +1 por dia al iniciar sesion. Gachapon: 1 boleto, rareza 60/25/10/5; duplicado da 5/15/40/100 monedas (aprobado por ahora).
- Emociones mascota: feliz, enojada, curiosa. ropa.categoria: cabeza, torso, piernas, pies, accesorio.
## Pendiente
- Economia: el doc pide monedas por racha + recarga horaria, 10 boletos cada 7 dias, reintento de trivia con monedas y compra de eras. La BD no. Confirmar antes de cambiar.
- Trivia cap 1 CARGADA (migracion `capitulo_1_trivia`): 3 preguntas, 10 monedas c/u (provisional). Interfaz hecha. Premio: coleccionable "Campana de la Libertad" (migracion `capitulo_1_campana_coleccionable`, agrega columna `coleccionable.modelo_3d`), en la ultima pregunta por id; entregado retroactivamente a 2 usuarios que ya tenian las 3.
- 3D: `src/components/shared/three/` = CollectibleViewer (lazy, canvas + OrbitControls + boton de accion) + modelRegistry (clave = coleccionable.modelo_3d) + models/CampanaLibertad (port a R3F del HTML del usuario, sin CDN). Nuevos modelos: agregar componente y entrada en el registro.
- Config manual de Google provider en Supabase (ver MEMORY de auth).
- Bundle de 638 KB (>500): code-split cuando haya mas pantallas, sobre todo 3D.
## Integraciones
- MCP supabase (project_ref fnzmutmetwhpealkocbm), coincide con VITE_SUPABASE_URL. .env con URL y PUBLISHABLE_KEY.
## Librerias instaladas
- zustand 5: estado del juego en cliente (escena, historial, dialogos, audio).
- @tanstack/react-query 5: cache de datos de Supabase y mutaciones/RPC.
- @supabase/supabase-js 2: Auth, lecturas y RPC. zod 4: types y validacion.
- three + @react-three/fiber + @react-three/drei: escenas y coleccionables 3D. @types/three (dev).
## COSAS IMPORTANTES QUE RECORDAR
- RECORDAR AL USUARIO: desactivar Anonymous sign-ins en Auth del dashboard.
- Nunca exponer service_role en el cliente.
- VERIFICAR: la salida de la terminal llega mezclada con el eco del comando. Redirigir tsc/eslint/vite build a archivos .log y leerlos (vacio = ok). Editar codigo con str_replace o fs_write, no con reemplazos de texto en PowerShell.
