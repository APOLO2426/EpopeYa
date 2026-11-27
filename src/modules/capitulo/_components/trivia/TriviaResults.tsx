import { Bell, Coins, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"

type TriviaResultsProps = {
  total: number
  earnedCoins: number
  wasAlreadyCompleted: boolean
  onExit: () => void
}

// Cierre del ciclo del capitulo: logro, recompensa y siguiente paso.
export function TriviaResults({
  total,
  earnedCoins,
  wasAlreadyCompleted,
  onExit,
}: TriviaResultsProps) {
  return (
    <section className="flex flex-1 animate-in flex-col items-center justify-center gap-6 py-8 text-center duration-300 zoom-in-95 fade-in motion-reduce:animate-none">
      <span className="flex size-20 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-md">
        <Trophy className="size-10" aria-hidden="true" />
      </span>

      <div className="flex flex-col gap-2">
        <h2 className="text-2xl font-bold tracking-tight">
          {wasAlreadyCompleted ? "Trivia ya completada" : "¡Trivia completada!"}
        </h2>
        <p className="text-sm text-muted-foreground">
          {wasAlreadyCompleted
            ? `Ya respondiste bien las ${total} preguntas de este capítulo.`
            : `Respondiste bien las ${total} preguntas. Chuquisaca no olvida a quien conoce su historia.`}
        </p>
      </div>

      {!wasAlreadyCompleted && (
        <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-card px-5 py-3">
          <Coins className="size-6" aria-hidden="true" />
          <span className="text-2xl font-bold">+{earnedCoins}</span>
          <span className="text-sm text-muted-foreground">monedas</span>
        </div>
      )}

      <div className="flex w-full items-center gap-3 rounded-xl border border-dashed border-border/70 p-4 text-left">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Bell className="size-5" aria-hidden="true" />
        </span>
        <p className="text-sm text-muted-foreground">
          Próximamente: la Campana de la Libertad en 3D para tu colección.
        </p>
      </div>

      <Button size="lg" className="h-12 w-full text-base" onClick={onExit}>
        Volver a las eras
      </Button>
    </section>
  )
}
