import { supabase } from "@/lib/supabase"

// true si el usuario ya tiene el coleccionable (RLS limita a sus filas).
export async function service_capitulo_getColeccionableObtenido(
  coleccionableId: string,
  userId: string
): Promise<boolean> {
  const { data, error } = await supabase
    .from("coleccionable_user")
    .select("coleccionable_id")
    .eq("user_id", userId)
    .eq("coleccionable_id", coleccionableId)
    .maybeSingle()
  if (error) throw error
  return data !== null
}
