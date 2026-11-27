import type { ReactNode } from "react"

// Hoja inferior comun a todos los pasos de una escena.
export function ScenePanel({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-x-0 bottom-0 z-20 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="flex animate-in flex-col gap-4 rounded-2xl bg-background/95 p-5 text-foreground shadow-lg backdrop-blur duration-300 fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
        {children}
      </div>
    </div>
  )
}
