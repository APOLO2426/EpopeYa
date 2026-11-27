import { useQuery } from "@tanstack/react-query"
import { service_capitulo_getTests } from "../services/service_capitulo_getTests"
import { chapterQueryKeys } from "../utils/chapterQueryKeys"

export function useChapterTests(capituloId: string) {
  return useQuery({
    queryKey: chapterQueryKeys.tests(capituloId),
    queryFn: () => service_capitulo_getTests(capituloId),
    staleTime: 1000 * 60 * 30,
  })
}
