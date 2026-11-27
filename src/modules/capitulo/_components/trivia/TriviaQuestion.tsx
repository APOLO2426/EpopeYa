import { Coins } from "lucide-react"
import type { AnswerFeedback, Test } from "../../types/trivia.types"
import { TriviaOption, type TriviaOptionState } from "./TriviaOption"

type TriviaQuestionProps = {
  test: Test
  position: number
  total: number
  feedback: AnswerFeedback
  wrongOptionIds: string[]
  pendingOptionId: string | null | undefined
  onChoose: (opcionId: string) => void
}

function getOptionState(
  opcionId: string,
  feedback: AnswerFeedback,
  wrongOptionIds: string[],
  pendingOptionId: string | null | undefined
): TriviaOptionState {
  if (pendingOptionId === opcionId) return "pending"
  if (feedback.status === "correct") {
    return feedback.opcionId === opcionId ? "correct" : "disabled"
  }
  if (wrongOptionIds.includes(opcionId)) return "incorrect"
  if (pendingOptionId) return "disabled"
  return "idle"
}

export function TriviaQuestion({
  test,
  position,
  total,
  feedback,
  wrongOptionIds,
  pendingOptionId,
  onChoose,
}: TriviaQuestionProps) {
  return (
    <section className="flex animate-in flex-col gap-5 duration-300 fade-in slide-in-from-right-4 motion-reduce:animate-none">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
          <span>
            Pregunta {position} de {total}
          </span>
          {test.recompensa_monedas > 0 && (
            <span className="flex items-center gap-1">
              <Coins className="size-3.5" aria-hidden="true" />
              {test.recompensa_monedas} monedas
            </span>
          )}
        </div>
        <h2 className="text-xl leading-snug font-bold tracking-tight">
          {test.pregunta}
        </h2>
      </div>

      <ul className="flex flex-col gap-3">
        {test.opciones.map((option, index) => (
          <li key={option.id}>
            <TriviaOption
              letter={String.fromCharCode(65 + index)}
              text={option.texto}
              state={getOptionState(
                option.id,
                feedback,
                wrongOptionIds,
                pendingOptionId
              )}
              onSelect={() => onChoose(option.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}
