import { CloudOff, ListChecks } from "lucide-react"
import { AuthLoader } from "@/components/shared/AuthLoader"
import { EmptyState } from "@/components/shared/EmptyState"
import { Button } from "@/components/ui/button"
import { useTriviaSession } from "../../hooks/useTriviaSession"
import { TriviaFeedbackBar } from "./TriviaFeedbackBar"
import { TriviaHeader } from "./TriviaHeader"
import { TriviaQuestion } from "./TriviaQuestion"
import { TriviaResults } from "./TriviaResults"

type TriviaScreenProps = {
  capituloId: string
  capituloNombre: string
  onExit: () => void
}

export function TriviaScreen({
  capituloId,
  capituloNombre,
  onExit,
}: TriviaScreenProps) {
  const trivia = useTriviaSession(capituloId)

  if (trivia.status === "loading") return <AuthLoader />

  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 px-4">
      <TriviaHeader
        capituloNombre={capituloNombre}
        answeredCount={trivia.answeredCount}
        total={trivia.total}
        onExit={onExit}
      />

      {trivia.status === "error" && (
        <EmptyState
          icon={CloudOff}
          title="No pudimos cargar la trivia"
          description="Revisa tu conexión e inténtalo de nuevo."
          action={
            <Button variant="outline" className="h-11" onClick={trivia.retry}>
              Reintentar
            </Button>
          }
        />
      )}

      {trivia.status === "empty" && (
        <EmptyState
          icon={ListChecks}
          title="Trivia en preparación"
          description="Este capítulo todavía no tiene preguntas. Vuelve pronto."
          action={
            <Button variant="outline" className="h-11" onClick={onExit}>
              Volver a las eras
            </Button>
          }
        />
      )}

      {trivia.status === "question" && trivia.currentTest && (
        <>
          <TriviaQuestion
            key={trivia.currentTest.id}
            test={trivia.currentTest}
            position={trivia.position}
            total={trivia.total}
            feedback={trivia.feedback}
            wrongOptionIds={trivia.wrongOptionIds}
            pendingOptionId={trivia.pendingOptionId}
            onChoose={trivia.chooseOption}
          />
          <TriviaFeedbackBar
            feedback={trivia.feedback}
            isLastQuestion={trivia.isLastQuestion}
            errorMessage={trivia.errorMessage}
            onNext={trivia.goToNext}
          />
        </>
      )}

      {trivia.status === "finished" && (
        <TriviaResults
          capituloId={capituloId}
          total={trivia.total}
          earnedCoins={trivia.earnedCoins}
          wasAlreadyCompleted={trivia.wasAlreadyCompleted}
          onExit={onExit}
        />
      )}
    </main>
  )
}
