import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useAuth } from "@/modules/auth/hooks/useAuth"
import { service_capitulo_completarTest } from "../services/service_capitulo_completarTest"
import {
  chapterQueryKeys,
  collectibleQueryPrefix,
  profileQueryPrefix,
} from "../utils/chapterQueryKeys"
import { getChapterErrorMessage } from "../utils/getChapterErrorMessage"

export function useAnswerTest(capituloId: string) {
  const queryClient = useQueryClient()
  const { user } = useAuth()

  const mutation = useMutation({
    mutationFn: service_capitulo_completarTest,
    onSuccess: (result) => {
      if (!result.correcto) return
      void queryClient.invalidateQueries({
        queryKey: chapterQueryKeys.completedTests(capituloId, user?.id ?? ""),
      })
      // Refresca el contador de monedas del header.
      if (result.monedas_otorgadas > 0) {
        void queryClient.invalidateQueries({ queryKey: profileQueryPrefix })
      }
      // La pregunta pudo entregar un coleccionable.
      void queryClient.invalidateQueries({ queryKey: collectibleQueryPrefix })
    },
  })

  return {
    answerTest: mutation.mutate,
    isPending: mutation.isPending,
    pendingOptionId: mutation.isPending ? mutation.variables?.opcionId : null,
    errorMessage: mutation.isError
      ? getChapterErrorMessage(
          mutation.error,
          "No se pudo enviar tu respuesta. Inténtalo de nuevo."
        )
      : null,
    resetError: mutation.reset,
  }
}
