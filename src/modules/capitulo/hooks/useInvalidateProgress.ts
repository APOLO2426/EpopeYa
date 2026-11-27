import { useQueryClient } from "@tanstack/react-query"
import { useAuth } from "@/modules/auth/hooks/useAuth"
import { chapterQueryKeys } from "../utils/chapterQueryKeys"

// Refresca el progreso del capitulo y espera a tenerlo, para que la
// interfaz cambie de escena sin parpadeos.
export function useInvalidateProgress(capituloId: string | undefined) {
  const queryClient = useQueryClient()
  const { user } = useAuth()

  return () =>
    queryClient.invalidateQueries({
      queryKey: chapterQueryKeys.progress(capituloId ?? "", user?.id ?? ""),
    })
}
