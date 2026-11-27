import { supabase } from "@/lib/supabase"
import {
  registrarDecisionResultSchema,
  type RegistrarDecisionResult,
} from "../types/capitulo.types"

type RegistrarDecisionParams = {
  escenaId: string
  opcionId: string
}

// El servidor valida la opcion y decide la siguiente escena.
export async function service_capitulo_registrarDecision({
  escenaId,
  opcionId,
}: RegistrarDecisionParams): Promise<RegistrarDecisionResult> {
  const { data, error } = await supabase.rpc("registrar_decision", {
    p_escena_id: escenaId,
    p_opcion_id: opcionId,
  })
  if (error) throw error
  return registrarDecisionResultSchema.parse(data)
}
