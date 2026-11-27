import { useEffect, useState } from "react"
import type { Session } from "@supabase/supabase-js"
import { service_auth_onAuthStateChange } from "../services/service_auth_onAuthStateChange"

// Puente entre el listener de sesion de Supabase y la interfaz.
export function useAuthSession() {
  const [session, setSession] = useState<Session | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = service_auth_onAuthStateChange((newSession) => {
      setSession(newSession)
      setIsLoading(false)
    })
    return unsubscribe
  }, [])

  return { session, isLoading }
}
