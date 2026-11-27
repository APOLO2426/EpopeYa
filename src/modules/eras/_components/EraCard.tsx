import { ArrowRight, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Era } from "../types/eras.types"

type EraCardProps = {
  era: Era
  onSelect: (era: Era) => void
}

export function EraCard({ era, onSelect }: EraCardProps) {
  return (
    <button
      type="button"
      disabled={!era.disponible}
      onClick={() => onSelect(era)}
      className={cn(
        "flex w-full items-center gap-4 rounded-2xl border text-left transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        era.disponible
          ? "min-h-24 border-primary/60 bg-secondary p-5 text-secondary-foreground shadow-md hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 active:scale-[0.99]"
          : "min-h-16 cursor-not-allowed border-dashed border-border/70 bg-transparent p-4 text-muted-foreground"
      )}
    >
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full font-semibold",
          era.disponible
            ? "size-12 bg-primary text-lg text-primary-foreground"
            : "size-9 bg-muted text-sm"
        )}
      >
        {era.orden}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={cn(
            "leading-snug",
            era.disponible ? "text-lg font-bold" : "text-sm font-medium"
          )}
        >
          {era.nombre}
        </span>
        <span className="text-xs">
          {era.disponible ? "Disponible ahora" : "Próximamente"}
        </span>
      </span>
      {era.disponible ? (
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
          Comenzar
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </span>
      ) : (
        <Lock className="size-4 shrink-0" aria-label="Bloqueada" />
      )}
    </button>
  )
}
