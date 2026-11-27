import { supabase } from "@/lib/supabase"

// Inicia el flujo OAuth con Google. Sirve para crear la cuenta (primer acceso,
// el trigger de la BD crea info_user y mascota) y para iniciar sesion.
export async function service_auth_signInWithGoogle(): Promise<void> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: window.location.origin,
      queryParams: { prompt: "select_account" },
    },
  })
  if (error) throw error
}
