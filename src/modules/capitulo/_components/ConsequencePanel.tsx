import { LoaderCircle, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InlineError } from "./InlineError"
import { ScenePanel } from "./ScenePanel"

type ConsequencePanelProps = {
  onRetry: () => void
  isPending: boolean
  errorMessage: string | null
}

// Cierre de un desvio: sin castigo, vuelve directo a la decision.
export function ConsequencePanel({
  onRetry,
  isPending,
  errorMessage,
}: ConsequencePanelProps) {
  return (
    <ScenePanel>
      <div className="flex flex-col gap-1">
        <span className="w-fit rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
          Final alternativo
        </span>
        <h2 className="text-lg font-bold">Así no fue la historia</h2>
        <p className="text-sm text-muted-foreground">
          Vuelve a la decisión y elige otro camino.
        </p>
      </div>
      {errorMessage && <InlineError message={errorMessage} />}
      <Button
        size="lg"
        className="h-12 w-full text-base"
        onClick={onRetry}
        disabled={isPending}
      >
        {isPending ? <LoaderCircle className="animate-spin" /> : <RotateCcw />}
        Volver a decidir
      </Button>
    </ScenePanel>
  )
}
