import { useState } from "react"
import type { AnswerFeedback } from "../types/trivia.types"
import { useAnswerTest } from "./useAnswerTest"
import { useChapterTests } from "./useChapterTests"
import { useCompletedTests } from "./useCompletedTests"

type TriviaStatus = "loading" | "error" | "empty" | "question" | "finished"

// Orquesta la trivia: retoma en la primera pregunta sin acertar, permite
// reintentar las incorrectas y suma las monedas ganadas en esta sesion.
export function useTriviaSession(capituloId: string) {
  const tests = useChapterTests(capituloId)
  const testIds = tests.data?.map((test) => test.id)
  const completed = useCompletedTests(capituloId, testIds)
  const answer = useAnswerTest(capituloId)

  const [sessionCorrectIds, setSessionCorrectIds] = useState<string[]>([])
  // Mantiene en pantalla la pregunta recien acertada hasta que el usuario avance.
  const [pinnedTestId, setPinnedTestId] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<AnswerFeedback>({ status: "idle" })
  const [wrongOptionIds, setWrongOptionIds] = useState<string[]>([])
  const [earnedCoins, setEarnedCoins] = useState(0)

  const allTests = tests.data ?? []
  const doneIds = new Set([
    ...(completed.data ?? []).map((row) => row.test_id),
    ...sessionCorrectIds,
  ])
  const currentTest = pinnedTestId
    ? allTests.find((test) => test.id === pinnedTestId)
    : allTests.find((test) => !doneIds.has(test.id))

  let status: TriviaStatus
  if (tests.isPending || (allTests.length > 0 && completed.isPending)) {
    status = "loading"
  } else if (tests.isError || completed.isError) {
    status = "error"
  } else if (allTests.length === 0) {
    status = "empty"
  } else if (currentTest) {
    status = "question"
  } else {
    status = "finished"
  }

  const chooseOption = (opcionId: string) => {
    if (!currentTest || feedback.status === "correct" || answer.isPending) {
      return
    }
    const testId = currentTest.id
    answer.answerTest(
      { testId, opcionId },
      {
        onSuccess: (result) => {
          if (result.correcto) {
            setSessionCorrectIds((prev) => [...prev, testId])
            setPinnedTestId(testId)
            setEarnedCoins((prev) => prev + result.monedas_otorgadas)
            setFeedback({
              status: "correct",
              opcionId,
              monedas: result.monedas_otorgadas,
            })
          } else {
            setWrongOptionIds((prev) => [...prev, opcionId])
            setFeedback({ status: "incorrect", opcionId })
          }
        },
      }
    )
  }

  const goToNext = () => {
    setPinnedTestId(null)
    setFeedback({ status: "idle" })
    setWrongOptionIds([])
    answer.resetError()
  }

  const retry = () => {
    void tests.refetch()
    void completed.refetch()
  }

  const position = currentTest ? allTests.indexOf(currentTest) + 1 : 0
  const remainingAfterCurrent = allTests.filter(
    (test) => !doneIds.has(test.id) && test.id !== currentTest?.id
  ).length

  return {
    status,
    currentTest,
    position,
    total: allTests.length,
    answeredCount: doneIds.size,
    isLastQuestion: remainingAfterCurrent === 0,
    feedback,
    wrongOptionIds,
    earnedCoins,
    // true si el usuario ya tenia todo acertado al abrir la trivia
    wasAlreadyCompleted:
      status === "finished" && sessionCorrectIds.length === 0,
    chooseOption,
    goToNext,
    retry,
    isAnswering: answer.isPending,
    pendingOptionId: answer.pendingOptionId,
    errorMessage: answer.errorMessage,
  }
}
