import { ArrowRight, Coins } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { AnswerFeedback } from "../../types/trivia.types"
import { InlineError } from "../InlineError"

type TriviaFeedbackBarProps = {
  feedback: AnswerFeedback
  isLastQuestion: boolean
  errorMessage: string | null
  onNext: () => void
}

// Zona inferior fija: explica el resultado y lleva a la siguiente accion.
export function TriviaFeedbackBar({
  feedback,
  isLastQuestion,
  errorMessage,
  onNext,
}: TriviaFeedbackBarProps) {
  return (
    <div
      aria-live="polite"
      className="sticky bottom-0 -mx-4 mt-auto flex flex-col gap-3 border-t border-border/50 bg-background/95 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur"
    >
      {errorMessage && <InlineError message={errorMessage} />}

      {feedback.status === "idle" && !errorMessage && (
        <p className="text-center text-sm text-muted-foreground">
          Elige la respuesta correcta.
        </p>
      )}

      {feedback.status === "incorrect" && (
        <p className="text-center text-sm font-medium">
          No fue así. Piensa en lo que viviste en el capítulo e inténtalo otra
          vez.
        </p>
      )}

      {feedback.status === "correct" && (
        <div className="flex animate-in flex-col gap-3 duration-300 fade-in slide-in-from-bottom-2 motion-reduce:animate-none">
          <div className="flex items-center justify-center gap-2">
            <span className="text-base font-bold">¡Correcto!</span>
            {feedback.monedas > 0 && (
              <span className="flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-sm font-semibold text-secondary-foreground">
                <Coins className="size-4" aria-hidden="true" />+
                {feedback.monedas}
              </span>
            )}
          </div>
          <Button size="lg" className="h-12 w-full text-base" onClick={onNext}>
            {isLastQuestion ? "Ver resultados" : "Siguiente pregunta"}
            <ArrowRight />
          </Button>
        </div>
      )}
    </div>
  )
}
