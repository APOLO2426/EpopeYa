import { Box, Lock, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Coleccionable } from "../../types/coleccionable.types"

type RewardCardProps = {
  reward: Coleccionable
  isOwned: boolean
  onView: () => void
}

// Reliquia ganada en la trivia. Bloqueada si aun no se obtuvo.
export function RewardCard({ reward, isOwned, onView }: RewardCardProps) {
  if (!isOwned) {
    return (
      <div className="flex w-full items-center gap-3 rounded-xl border border-dashed border-border/70 p-4 text-left">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Lock className="size-5" aria-hidden="true" />
        </span>
        <p className="text-sm text-muted-foreground">
          Acierta todas las preguntas para desbloquear {reward.nombre}.
        </p>
      </div>
    )
  }

  return (
    <div className="flex w-full animate-in flex-col gap-3 rounded-2xl border-2 border-primary/60 bg-secondary p-4 text-left text-secondary-foreground shadow-md duration-500 fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Sparkles className="size-6" aria-hidden="true" />
        </span>
        <div className="flex min-w-0 flex-col">
          <span className="text-xs font-semibold tracking-wide uppercase">
            Reliquia desbloqueada
          </span>
          <span className="text-lg leading-tight font-bold">
            {reward.nombre}
          </span>
        </div>
      </div>
      {reward.modelo_3d && (
        <Button size="lg" className="h-12 w-full text-base" onClick={onView}>
          <Box />
          Ver en 3D
        </Button>
      )}
    </div>
  )
}
