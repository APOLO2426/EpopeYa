import { useQuery } from "@tanstack/react-query"
import { service_capitulo_getByEra } from "../services/service_capitulo_getByEra"
import { chapterQueryKeys } from "../utils/chapterQueryKeys"

export function useChapterByEra(eraId: string) {
  return useQuery({
    queryKey: chapterQueryKeys.byEra(eraId),
    queryFn: () => service_capitulo_getByEra(eraId),
    // El contenido del capitulo casi no cambia.
    staleTime: 1000 * 60 * 30,
  })
}
