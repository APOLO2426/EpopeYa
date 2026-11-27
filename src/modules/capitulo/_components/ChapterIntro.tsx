import { ListChecks, LoaderCircle, Play, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Capitulo, EstadoProgreso } from "../types/capitulo.types"
import { InlineError } from "./InlineError"
import { SceneBackdrop } from "./SceneBackdrop"
import { SceneFrame } from "./SceneFrame"
import { ScenePanel } from "./ScenePanel"
import { SceneTopBar } from "./SceneTopBar"

type ChapterIntroProps = {
  capitulo: Capitulo
  eraNombre: string
  estado: EstadoProgreso | null
  onStart: () => void
  onOpenTrivia: () => void
  onExit: () => void
  isPending: boolean
  errorMessage: string | null
}

const ctaByEstado = {
  nuevo: { label: "Comenzar", icon: Play },
  en_progreso: { label: "Continuar", icon: RotateCcw },
  completado: { label: "Ir a la trivia", icon: ListChecks },
  bloqueado: { label: "Comenzar", icon: Play },
} as const

export function ChapterIntro({
  capitulo,
  eraNombre,
  estado,
  onStart,
  onOpenTrivia,
  onExit,
  isPending,
  errorMessage,
}: ChapterIntroProps) {
  const cta = ctaByEstado[estado ?? "nuevo"]
  const Icon = cta.icon
  // Capitulo ya completado: se va directo a la trivia (sin repetir el final).
  const handlePrimary = estado === "completado" ? onOpenTrivia : onStart

  return (
    <SceneFrame>
      <SceneBackdrop src={capitulo.portada_url} alt={capitulo.nombre} />
      <SceneTopBar title={eraNombre} onExit={onExit} />
      <ScenePanel>
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Capítulo {capitulo.orden}
            {estado === "completado" && " · Completado"}
          </span>
          <h1 className="text-2xl leading-tight font-bold tracking-tight">
            {capitulo.nombre}
          </h1>
          {capitulo.descripcion && (
            <p className="text-sm text-muted-foreground">
              {capitulo.descripcion}
            </p>
          )}
        </div>
        {errorMessage && <InlineError message={errorMessage} />}
        <Button
          size="lg"
          className="h-12 w-full text-base"
          onClick={handlePrimary}
          disabled={isPending}
        >
          {isPending ? <LoaderCircle className="animate-spin" /> : <Icon />}
          {cta.label}
        </Button>
      </ScenePanel>
    </SceneFrame>
  )
}
