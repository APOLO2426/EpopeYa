import { useState } from "react"
import { Coins, LogOut, Ticket } from "lucide-react"
import { AuthLoader } from "@/components/shared/AuthLoader"
import { StatBadge } from "@/components/shared/StatBadge"
import { Button } from "@/components/ui/button"
import { Auth } from "@/modules/auth/auth"
import { useAuth } from "@/modules/auth/hooks/useAuth"
import { useProfile } from "@/modules/auth/hooks/useProfile"
import { useSignOut } from "@/modules/auth/hooks/useSignOut"
import { Capitulo } from "@/modules/capitulo/capitulo"
import { Eras } from "@/modules/eras/eras"
import type { Era } from "@/modules/eras/types/eras.types"

function Home() {
  const { data: profile } = useProfile()
  const { signOut, isPending } = useSignOut()
  const [selectedEra, setSelectedEra] = useState<Era | null>(null)

  // El capitulo ocupa toda la pantalla (modo inmersivo, sin cabecera).
  if (selectedEra) {
    return (
      <Capitulo
        eraId={selectedEra.id}
        eraNombre={selectedEra.nombre}
        onExit={() => setSelectedEra(null)}
      />
    )
  }

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-5 px-4 pb-8">
      <header className="sticky top-0 z-10 -mx-4 flex items-center justify-between gap-3 border-b border-border/50 bg-background/90 px-4 py-3 backdrop-blur">
        <div className="flex min-w-0 flex-col">
          <span className="text-xs text-muted-foreground">Hola,</span>
          <h1 className="truncate text-base leading-tight font-bold">
            {profile?.nombre ?? "explorador"}
          </h1>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <StatBadge icon={Ticket} label="Boletos" value={profile?.boletos} />
          <StatBadge icon={Coins} label="Monedas" value={profile?.monedas} />
          <Button
            variant="outline"
            size="icon"
            className="size-11"
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            onClick={() => signOut()}
            disabled={isPending}
          >
            <LogOut />
          </Button>
        </div>
      </header>

      <Eras onSelectEra={setSelectedEra} />
    </main>
  )
}

export function App() {
  const { isLoading, isAuthenticated } = useAuth()

  if (isLoading) return <AuthLoader />
  return isAuthenticated ? <Home /> : <Auth />
}

export default App
