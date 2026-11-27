import { supabase } from "@/lib/supabase"
import { escenaSchema, type Escena } from "../types/capitulo.types"

export async function service_capitulo_getEscenas(
  capituloId: string
): Promise<Escena[]> {
  const { data, error } = await supabase
    .from("escena")
    .select("*")
    .eq("capitulo_id", capituloId)
  if (error) throw error
  return escenaSchema.array().parse(data)
}
