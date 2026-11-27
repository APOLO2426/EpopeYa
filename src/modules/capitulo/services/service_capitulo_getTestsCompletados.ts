import { supabase } from "@/lib/supabase"
import { testUsuarioSchema, type TestUsuario } from "../types/trivia.types"

// Preguntas que el usuario ya acerto (RLS limita a sus propias filas).
export async function service_capitulo_getTestsCompletados(
  testIds: string[],
  userId: string
): Promise<TestUsuario[]> {
  if (testIds.length === 0) return []
  const { data, error } = await supabase
    .from("test_usuario")
    .select("test_id")
    .eq("user_id", userId)
    .in("test_id", testIds)
  if (error) throw error
  return testUsuarioSchema.array().parse(data)
}
