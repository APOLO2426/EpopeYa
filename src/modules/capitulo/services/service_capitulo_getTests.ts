import { supabase } from "@/lib/supabase"
import { testSchema, type Test } from "../types/trivia.types"

// Preguntas del capitulo. Orden estable por id (la tabla no tiene columna de orden).
export async function service_capitulo_getTests(
  capituloId: string
): Promise<Test[]> {
  const { data, error } = await supabase
    .from("test")
    .select(
      "id, capitulo_id, pregunta, opciones, recompensa_monedas, coleccionable_recompensa_id"
    )
    .eq("capitulo_id", capituloId)
    .order("id", { ascending: true })
  if (error) throw error
  return testSchema.array().parse(data)
}
