import { X } from "lucide-react"

type TriviaHeaderProps = {
  capituloNombre: string
  answeredCount: number
  total: number
  onExit: () => void
}

export function TriviaHeader({
  capituloNombre,
  answeredCount,
  total,
  onExit,
}: TriviaHeaderProps) {
  const percent = total > 0 ? Math.round((answeredCount / total) * 100) : 0

  return (
    <header className="sticky top-0 z-10 -mx-4 flex flex-col gap-3 border-b border-border/50 bg-background/90 px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 backdrop-blur">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onExit}
          aria-label="Salir de la trivia"
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <X className="size-5" />
        </button>
        <div className="flex min-w-0 flex-col">
          <span className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
            Trivia
          </span>
          <span className="truncate text-sm font-semibold">
            {capituloNombre}
          </span>
        </div>
      </div>
      <div
        role="progressbar"
        aria-label="Preguntas acertadas"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={answeredCount}
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
          style={{ width: `${percent}%` }}
        />
      </div>
    </header>
  )
}
