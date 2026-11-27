import { useQuery } from "@tanstack/react-query"
import { service_capitulo_getEscenas } from "../services/service_capitulo_getEscenas"
import { chapterQueryKeys } from "../utils/chapterQueryKeys"

export function useChapterScenes(capituloId: string | undefined) {
  return useQuery({
    queryKey: chapterQueryKeys.scenes(capituloId ?? ""),
    queryFn: () => service_capitulo_getEscenas(capituloId!),
    enabled: !!capituloId,
    staleTime: 1000 * 60 * 30,
  })
}
