import { useMutation } from "@tanstack/react-query"
import { service_capitulo_iniciar } from "../services/service_capitulo_iniciar"
import { getChapterErrorMessage } from "../utils/getChapterErrorMessage"
import { useInvalidateProgress } from "./useInvalidateProgress"

export function useStartChapter(capituloId: string | undefined) {
  const invalidateProgress = useInvalidateProgress(capituloId)
  const mutation = useMutation({
    mutationFn: () => service_capitulo_iniciar(capituloId!),
    onSuccess: invalidateProgress,
  })

  return {
    startChapter: mutation.mutate,
    isPending: mutation.isPending,
    errorMessage: mutation.isError
      ? getChapterErrorMessage(
          mutation.error,
          "No se pudo abrir el capítulo. Inténtalo de nuevo."
        )
      : null,
  }
}
