import { supabase } from "@/lib/supabase"
import {
  completarTestResultSchema,
  type CompletarTestResult,
} from "../types/trivia.types"

type CompletarTestParams = {
  testId: string
  opcionId: string
}

// El servidor corrige la respuesta y otorga la recompensa una sola vez.
export async function service_capitulo_completarTest({
  testId,
  opcionId,
}: CompletarTestParams): Promise<CompletarTestResult> {
  const { data, error } = await supabase.rpc("completar_test", {
    p_test_id: testId,
    p_opcion_id: opcionId,
  })
  if (error) throw error
  return completarTestResultSchema.parse(data)
}
