import { useMutation } from "@tanstack/react-query"
import { service_capitulo_registrarDecision } from "../services/service_capitulo_registrarDecision"
import { getChapterErrorMessage } from "../utils/getChapterErrorMessage"
import { useInvalidateProgress } from "./useInvalidateProgress"

export function useRegisterDecision(capituloId: string) {
  const invalidateProgress = useInvalidateProgress(capituloId)
  const mutation = useMutation({
    mutationFn: service_capitulo_registrarDecision,
    onSuccess: invalidateProgress,
    // Si el progreso cambio en otro dispositivo, se resincroniza.
    onError: invalidateProgress,
  })

  return {
    registerDecision: mutation.mutate,
    isPending: mutation.isPending,
    pendingOptionId: mutation.isPending ? mutation.variables?.opcionId : null,
    errorMessage: mutation.isError
      ? getChapterErrorMessage(
          mutation.error,
          "No se pudo guardar tu decisión. Inténtalo de nuevo."
        )
      : null,
  }
}
