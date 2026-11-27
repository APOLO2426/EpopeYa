import { useQuery } from "@tanstack/react-query"
import { useAuth } from "@/modules/auth/hooks/useAuth"
import { service_capitulo_getColeccionableObtenido } from "../services/service_capitulo_getColeccionableObtenido"
import { chapterQueryKeys } from "../utils/chapterQueryKeys"

export function useOwnedCollectible(coleccionableId: string | null) {
  const { user } = useAuth()
  const userId = user?.id

  return useQuery({
    queryKey: chapterQueryKeys.ownedCollectible(
      coleccionableId ?? "",
      userId ?? ""
    ),
    queryFn: () =>
      service_capitulo_getColeccionableObtenido(coleccionableId!, userId!),
    enabled: !!coleccionableId && !!userId,
  })
}
