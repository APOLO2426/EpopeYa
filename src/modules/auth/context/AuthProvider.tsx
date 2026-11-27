import { useMemo, type ReactNode } from "react"
import { useAuthSession } from "../hooks/useAuthSession"
import type { AuthContextValue } from "../types/auth.types"
import { AuthContext } from "./AuthContext"

// Mantiene la sesion persistida disponible para toda la aplicacion.
export function AuthProvider({ children }: { children: ReactNode }) {
  const { session, isLoading } = useAuthSession()

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      user: session?.user ?? null,
      isLoading,
      isAuthenticated: !!session,
    }),
    [session, isLoading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
