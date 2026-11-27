import { lazy, Suspense, useState } from "react"
import { Coins, LoaderCircle, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useChapterReward } from "../../hooks/useChapterReward"
import { RewardCard } from "./RewardCard"

// three.js solo se descarga al abrir el visor.
const CollectibleViewer = lazy(() =>
  import("@/components/shared/three/CollectibleViewer").then((module) => ({
    default: module.CollectibleViewer,
  }))
)

type TriviaResultsProps = {
  capituloId: string
  total: number
  earnedCoins: number
  wasAlreadyCompleted: boolean
  onExit: () => void
}

// Cierre del ciclo del capitulo: logro, recompensa y siguiente paso.
export function TriviaResults({
  capituloId,
  total,
  earnedCoins,
  wasAlreadyCompleted,
  onExit,
}: TriviaResultsProps) {
  const { reward, isOwned, isLoading } = useChapterReward(capituloId)
  const [isViewerOpen, setIsViewerOpen] = useState(false)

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

      {isLoading && (
        <LoaderCircle
          className="size-6 animate-spin text-muted-foreground"
          aria-label="Cargando recompensa"
        />
      )}

      {!isLoading && reward && (
        <RewardCard
          reward={reward}
          isOwned={isOwned}
          onView={() => setIsViewerOpen(true)}
        />
      )}

      <Button
        size="lg"
        variant={reward && isOwned ? "outline" : "default"}
        className="h-12 w-full text-base"
        onClick={onExit}
      >
        Volver a las eras
      </Button>

      {isViewerOpen && reward?.modelo_3d && (
        <Suspense
          fallback={
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground">
              <LoaderCircle
                className="size-8 animate-spin text-primary-foreground"
                aria-label="Cargando modelo 3D"
              />
            </div>
          }
        >
          <CollectibleViewer
            modelKey={reward.modelo_3d}
            nombre={reward.nombre}
            descripcion={reward.descripcion}
            rareza={reward.rareza}
            onClose={() => setIsViewerOpen(false)}
          />
        </Suspense>
      )}
    </section>
  )
}
