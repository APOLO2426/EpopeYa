# MEMORY.md - EpopeYa
Esta sera tu memoria entre sesiones, con un maximo de ~50 lineas: resume o modifica lo que ya no te aporte
## ESTADO ACTUAL
- Migracion inicial escrita en `supabase/migrations/20261127122938_esquema_inicial_epopeya.sql` (NO aplicada aun).
## Estructura de modulos
- Pendiente (src solo tiene components/ui, lib, theme-provider).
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
- Aplicar migracion (MCP supabase requiere autenticacion OAuth y recargar sesion).
- Duplicado en gachapon da monedas por rareza (comun 5, rara 15, epica 40, legendaria 100): valores provisionales, confirmar.
- Types zod por modulo y servicios.
## Integraciones ya hechas
- MCP supabase (project_ref fnzmutmetwhpealkocbm): NO configurado aun; el usuario debe agregarlo en `.kiro/settings/mcp.json` (escritura bloqueada para el agente).
- .env con VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY.
## COSAS IMPORTANTES QUE RECORDAR
- Desactivar Anonymous sign-ins en Auth del dashboard.
- Nunca exponer service_role en el cliente.
