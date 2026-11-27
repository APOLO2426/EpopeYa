import { z } from "zod"

// Opcion publica de una pregunta: nunca incluye si es correcta.
export const testOptionSchema = z.object({
  id: z.string().min(1),
  texto: z.string().min(1),
})

// Refleja public.test
export const testSchema = z.object({
  id: z.uuid(),
  capitulo_id: z.uuid(),
  pregunta: z.string(),
  opciones: z.array(testOptionSchema),
  recompensa_monedas: z.number().int(),
  coleccionable_recompensa_id: z.uuid().nullable(),
})

// Refleja public.test_usuario (solo lo que usa la interfaz)
export const testUsuarioSchema = z.object({
  test_id: z.uuid(),
})

// Respuesta de la RPC completar_test
export const completarTestResultSchema = z.object({
  correcto: z.boolean(),
  monedas_otorgadas: z.number().int(),
  ya_completado: z.boolean(),
})

export type TestOption = z.infer<typeof testOptionSchema>
export type Test = z.infer<typeof testSchema>
export type TestUsuario = z.infer<typeof testUsuarioSchema>
export type CompletarTestResult = z.infer<typeof completarTestResultSchema>

// Estado de la pregunta en pantalla
export type AnswerFeedback =
  | { status: "idle" }
  | { status: "correct"; opcionId: string; monedas: number }
  | { status: "incorrect"; opcionId: string }
