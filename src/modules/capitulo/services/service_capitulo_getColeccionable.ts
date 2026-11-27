import { supabase } from "@/lib/supabase"
import {
  coleccionableSchema,
  type Coleccionable,
} from "../types/coleccionable.types"

export async function service_capitulo_getColeccionable(
  coleccionableId: string
): Promise<Coleccionable> {
  const { data, error } = await supabase
    .from("coleccionable")
    .select(
      "id, capitulo_id, nombre, descripcion, rareza, tipo, imagen_url, modelo_3d"
    )
    .eq("id", coleccionableId)
    .single()
  if (error) throw error
  return coleccionableSchema.parse(data)
}
