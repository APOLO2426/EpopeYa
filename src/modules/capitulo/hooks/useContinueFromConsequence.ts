import { useMutation } from "@tanstack/react-query"
import { service_capitulo_continuarConsecuencia } from "../services/service_capitulo_continuarConsecuencia"
import { getChapterErrorMessage } from "../utils/getChapterErrorMessage"
import { useInvalidateProgress } from "./useInvalidateProgress"

export function useContinueFromConsequence(capituloId: string) {
  const invalidateProgress = useInvalidateProgress(capituloId)
  const mutation = useMutation({
    mutationFn: service_capitulo_continuarConsecuencia,
    onSuccess: invalidateProgress,
    onError: invalidateProgress,
  })

  return {
    continueFromConsequence: mutation.mutate,
    isPending: mutation.isPending,
    errorMessage: mutation.isError
      ? getChapterErrorMessage(
          mutation.error,
          "No se pudo volver a la decisión. Inténtalo de nuevo."
        )
      : null,
  }
}
