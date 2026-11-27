import { z } from "zod"

// Refleja public.capitulo
export const capituloSchema = z.object({
  id: z.uuid(),
  orden: z.number().int(),
  nombre: z.string(),
  descripcion: z.string().nullable(),
  era: z.string().nullable(),
  portada_url: z.string().nullable(),
  disponible: z.boolean(),
})

// Elemento publico de escena.decision: nunca incluye si es correcta.
export const decisionOptionSchema = z.object({
  id: z.string().min(1),
  texto: z.string().min(1),
})

// Refleja public.escena
export const escenaSchema = z.object({
  id: z.uuid(),
  capitulo_id: z.uuid(),
  escena_retorno_id: z.uuid().nullable(),
  titulo: z.string().nullable(),
  contenido_narrativo: z.string().nullable(),
  dialogo_mascota: z.string().nullable(),
  tipo_escena: z.enum(["2d", "3d_threejs"]),
  decision: z.array(decisionOptionSchema),
  es_inicio: z.boolean(),
  es_final: z.boolean(),
  es_consecuencia: z.boolean(),
  asset_url: z.string().nullable(),
})

export const estadoProgresoSchema = z.enum([
  "bloqueado",
  "en_progreso",
  "completado",
])

// Refleja public.progreso_usuario
export const progresoSchema = z.object({
  id: z.uuid(),
  user_id: z.uuid(),
  capitulo_id: z.uuid(),
  escena_actual_id: z.uuid().nullable(),
  estado: estadoProgresoSchema,
  completado_at: z.string().nullable(),
})

// Respuestas de las RPC
export const iniciarCapituloResultSchema = z.object({
  escena_actual_id: z.uuid().nullable(),
  estado: estadoProgresoSchema,
})

export const registrarDecisionResultSchema = z.object({
  fallida: z.boolean(),
  siguiente_escena_id: z.uuid().nullable(),
  capitulo_completado: z.boolean(),
})

export const continuarConsecuenciaResultSchema = z.object({
  escena_actual_id: z.uuid(),
})

export type Capitulo = z.infer<typeof capituloSchema>
export type DecisionOption = z.infer<typeof decisionOptionSchema>
export type Escena = z.infer<typeof escenaSchema>
export type EstadoProgreso = z.infer<typeof estadoProgresoSchema>
export type Progreso = z.infer<typeof progresoSchema>
export type IniciarCapituloResult = z.infer<typeof iniciarCapituloResultSchema>
export type RegistrarDecisionResult = z.infer<
  typeof registrarDecisionResultSchema
>
export type ContinuarConsecuenciaResult = z.infer<
  typeof continuarConsecuenciaResultSchema
>

// Paso de lectura dentro de una escena (se avanza al tocar).
export type SceneStep = "narrador" | "mascota" | "accion"
