import { supabase } from "@/lib/supabase"
import {
  continuarConsecuenciaResultSchema,
  type ContinuarConsecuenciaResult,
} from "../types/capitulo.types"

// Desde una escena de desvio, vuelve a la decision original.
export async function service_capitulo_continuarConsecuencia(
  escenaId: string
): Promise<ContinuarConsecuenciaResult> {
  const { data, error } = await supabase.rpc("continuar_desde_consecuencia", {
    p_escena_id: escenaId,
  })
  if (error) throw error
  return continuarConsecuenciaResultSchema.parse(data)
}
