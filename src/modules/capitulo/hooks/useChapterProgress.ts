import { useQuery } from "@tanstack/react-query"
import { useAuth } from "@/modules/auth/hooks/useAuth"
import { service_capitulo_getProgreso } from "../services/service_capitulo_getProgreso"
import { chapterQueryKeys } from "../utils/chapterQueryKeys"

export function useChapterProgress(capituloId: string | undefined) {
  const { user } = useAuth()
  const userId = user?.id

  return useQuery({
    queryKey: chapterQueryKeys.progress(capituloId ?? "", userId ?? ""),
    queryFn: () => service_capitulo_getProgreso(capituloId!, userId!),
    enabled: !!capituloId && !!userId,
  })
}
