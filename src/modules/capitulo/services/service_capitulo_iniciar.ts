import { supabase } from "@/lib/supabase"
import {
  iniciarCapituloResultSchema,
  type IniciarCapituloResult,
} from "../types/capitulo.types"

// Inicia o retoma el capitulo (RPC idempotente).
export async function service_capitulo_iniciar(
  capituloId: string
): Promise<IniciarCapituloResult> {
  const { data, error } = await supabase.rpc("iniciar_capitulo", {
    p_capitulo_id: capituloId,
  })
  if (error) throw error
  return iniciarCapituloResultSchema.parse(data)
}
