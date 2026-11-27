import { AuthLoader } from "@/components/shared/AuthLoader"
import { Button } from "@/components/ui/button"
import { Auth } from "@/modules/auth/auth"
import { useAuth } from "@/modules/auth/hooks/useAuth"
import { useProfile } from "@/modules/auth/hooks/useProfile"
import { useSignOut } from "@/modules/auth/hooks/useSignOut"

// Pantalla temporal para usuarios autenticados hasta que existan los demas modulos.
function Home() {
  const { data: profile } = useProfile()
  const { signOut, isPending } = useSignOut()

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-xl font-semibold">
        Hola{profile?.nombre ? `, ${profile.nombre}` : ""}
      </h1>
      <Button variant="outline" onClick={() => signOut()} disabled={isPending}>
        Cerrar sesión
      </Button>
    </main>
  )
}

export function App() {
  const { isLoading, isAuthenticated } = useAuth()

  if (isLoading) return <AuthLoader />
  return isAuthenticated ? <Home /> : <Auth />
}

export default App
