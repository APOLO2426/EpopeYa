import { supabase } from "@/lib/supabase"
import type { EmailCredentials } from "../types/auth.types"

// needsConfirmation es true cuando Supabase exige confirmar el correo antes de
// crear la sesion. Tambien es true si el correo ya existia (no se distingue,
// para no revelar que correos estan registrados).
export async function service_auth_signUpWithEmail({
  email,
  password,
}: EmailCredentials): Promise<{ needsConfirmation: boolean }> {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: window.location.origin },
  })
  if (error) throw error
  return { needsConfirmation: !data.session }
}
