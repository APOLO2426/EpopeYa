import type { ReactNode } from "react"

// Marco de pantalla completa en movil; en escritorio, columna centrada.
export function SceneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-svh bg-foreground">
      <div className="relative mx-auto h-svh w-full max-w-md overflow-hidden bg-foreground">
        {children}
      </div>
    </div>
  )
}
