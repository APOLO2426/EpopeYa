# MEMORY.md - EpopeYa
Esta sera tu memoria entre sesiones, con un maximo de ~50 lineas: resume o modifica lo que ya no te aporte
## ESTADO ACTUAL
- Migracion inicial `supabase/migrations/20261127122938_esquema_inicial_epopeya.sql` APLICADA en el proyecto remoto via MCP (migracion `esquema_inicial_epopeya`). 12 tablas public + 2 private, todas con RLS. Sin datos (seed pendiente).
## Estructura de modulos
- src/modules/<modulo>/{services,hooks,types,utils,context,_components,<modulo>.tsx}: services solo Supabase, un hook por service, types zod reflejan la BD. Componentes generales en src/components/shared.
- Modulo auth hecho (Google OAuth + contexto de sesion). Ver src/modules/auth/MEMORY.md.
## Diseno
- Paleta Chinchilla Diplomatica en src/index.css (tokens shadcn): fondo #F1F5F9, superficies/card #E2E8F0, texto #334155, bordes #94A3B8, primary #475569, secondary #F8C6B6, destructive/alerta #D97706. muted-foreground #64748B (mas oscuro que #94A3B8 por contraste). Modo oscuro derivado, no definido en la imagen.
- ui/input.tsx y ui/label.tsx creados a mano (registro shadcn sin red).
## Decisiones
- Solo usuarios autenticados con cuenta (sin anonymous sign-ins). Sin acceso `anon`.
- Cliente solo hace SELECT; unicas escrituras directas: info_user(nombre, zona_horaria, hora_recordatorio) y mascota(nombre, emocion_actual).
- Escrituras via RPC security definer: registrar_inicio_sesion (boleto diario + racha), comprar_ropa, equipar_ropa, iniciar_capitulo, registrar_decision, continuar_desde_consecuencia, completar_test.
- Respuestas correctas y destinos de opciones en schema `private` (escena_opcion, test_respuesta). `escena.decision` y `test.opciones` publicos solo con [{id, texto}].
- Monedas solo por completar_test de un capitulo completado. Boletos: +1 por dia al iniciar sesion (zona del usuario).
- Emociones mascota: feliz, enojada, curiosa. ropa.categoria: cabeza, torso, piernas, pies, accesorio.
- Boletos se gastan en `usar_gachapon` (1 boleto, premio tipo 'gachapon', rareza 60/25/10/5). coleccionable.tipo: historia, gachapon, cartas.
- Escena lineal = decision con una sola opcion.
## Pendiente
- Seed de contenido (capitulos, escenas, escena_opcion, tests, ropa, coleccionables).
- Duplicado en gachapon da monedas por rareza (comun 5, rara 15, epica 40, legendaria 100): valores provisionales, confirmar.
- Types zod y servicios de los demas modulos.
- Instalar zod (hoy transitivo, no declarado) con aprobacion.
- Config manual de Google provider en Supabase (ver MEMORY del modulo auth).
## Integraciones ya hechas
- MCP supabase (project_ref fnzmutmetwhpealkocbm): operativo, coincide con VITE_SUPABASE_URL.
- .env con VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY.
## Librerias instaladas (para que sirve cada una)
- zustand 5: estado del juego en cliente (escena actual, historial de sesion, cola de dialogos, estado de audio). Ligero, para el motor narrativo.
- @tanstack/react-query 5: cache y sincronizacion de datos de Supabase (capitulos, progreso, ropa del usuario) y mutaciones/RPC sin re-fetches innecesarios.
- @supabase/supabase-js 2: cliente de Auth, lecturas y RPC contra Supabase.
- three + @react-three/fiber: escenas 3D declarativas en React (escena.tipo_escena = '3d_threejs', coleccionables 3D).
- @react-three/drei: helpers para fiber (controles de camara, luces, carga de modelos .glb, transiciones).
- @types/three (dev): tipos TS de three, necesarios para tipar el codigo 3D.## COSAS IMPORTANTES QUE RECORDAR
- Desactivar Anonymous sign-ins en Auth del dashboard.
- Nunca exponer service_role en el cliente.
- RECORDAR AL USUARIO (mas tarde): desactivar Anonymous sign-ins en Auth del dashboard.
