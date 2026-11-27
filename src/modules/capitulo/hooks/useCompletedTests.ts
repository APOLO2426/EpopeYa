import { useQuery } from "@tanstack/react-query"
import { useAuth } from "@/modules/auth/hooks/useAuth"
import { service_capitulo_getTestsCompletados } from "../services/service_capitulo_getTestsCompletados"
import { chapterQueryKeys } from "../utils/chapterQueryKeys"

export function useCompletedTests(
  capituloId: string,
  testIds: string[] | undefined
) {
  const { user } = useAuth()
  const userId = user?.id

  return useQuery({
    queryKey: chapterQueryKeys.completedTests(capituloId, userId ?? ""),
    queryFn: () => service_capitulo_getTestsCompletados(testIds!, userId!),
    enabled: !!userId && !!testIds,
  })
}
