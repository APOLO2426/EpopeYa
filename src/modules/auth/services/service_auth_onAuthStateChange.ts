import type { Session } from "@supabase/supabase-js"
import { supabase } from "@/lib/supabase"

// Supabase emite INITIAL_SESSION al suscribirse (sesion persistida o nula),
// luego SIGNED_IN, TOKEN_REFRESHED y SIGNED_OUT. Devuelve la funcion de baja.
export function service_auth_onAuthStateChange(
  callback: (session: Session | null) => void
): () => void {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session)
  })
  return () => data.subscription.unsubscribe()
}
