import { LoaderCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { DecisionOption } from "../types/capitulo.types"
import { InlineError } from "./InlineError"
import { ScenePanel } from "./ScenePanel"

type DecisionPanelProps = {
  options: DecisionOption[]
  onChoose: (opcionId: string) => void
  pendingOptionId: string | null | undefined
  isPending: boolean
  errorMessage: string | null
}

export function DecisionPanel({
  options,
  onChoose,
  pendingOptionId,
  isPending,
  errorMessage,
}: DecisionPanelProps) {
  return (
    <ScenePanel>
      <h2 className="text-lg font-bold">¿Qué haces?</h2>
      <ul className="flex flex-col gap-2">
        {options.map((option, index) => {
          const isChosen = pendingOptionId === option.id
          return (
            <li key={option.id}>
              <button
                type="button"
                onClick={() => onChoose(option.id)}
                disabled={isPending}
                className={cn(
                  "flex min-h-14 w-full items-center gap-3 rounded-xl border p-3 text-left text-sm leading-snug transition-all duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed",
                  isChosen
                    ? "border-primary bg-secondary text-secondary-foreground"
                    : "border-border/60 bg-card hover:border-primary hover:bg-secondary/60 active:scale-[0.99] disabled:opacity-50"
                )}
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {isChosen ? (
                    <LoaderCircle className="size-4 animate-spin" />
                  ) : (
                    String.fromCharCode(65 + index)
                  )}
                </span>
                {option.texto}
              </button>
            </li>
          )
        })}
      </ul>
      {errorMessage && <InlineError message={errorMessage} />}
    </ScenePanel>
  )
}
