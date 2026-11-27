import { supabase } from "@/lib/supabase"
import { capituloSchema, type Capitulo } from "../types/capitulo.types"

// Primer capitulo disponible de una era (null si la era aun no tiene capitulos).
export async function service_capitulo_getByEra(
  eraId: string
): Promise<Capitulo | null> {
  const { data, error } = await supabase
    .from("capitulo")
    .select("*")
    .eq("era", eraId)
    .eq("disponible", true)
    .order("orden", { ascending: true })
    .limit(1)
    .maybeSingle()
  if (error) throw error
  return data ? capituloSchema.parse(data) : null
}
