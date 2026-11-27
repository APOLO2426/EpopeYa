import { supabase } from "@/lib/supabase"
import { progresoSchema, type Progreso } from "../types/capitulo.types"

// null si el usuario aun no empezo el capitulo.
export async function service_capitulo_getProgreso(
  capituloId: string,
  userId: string
): Promise<Progreso | null> {
  const { data, error } = await supabase
    .from("progreso_usuario")
    .select("*")
    .eq("capitulo_id", capituloId)
    .eq("user_id", userId)
    .maybeSingle()
  if (error) throw error
  return data ? progresoSchema.parse(data) : null
}
