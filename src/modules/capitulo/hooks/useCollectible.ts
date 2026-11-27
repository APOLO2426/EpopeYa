import { useQuery } from "@tanstack/react-query"
import { service_capitulo_getColeccionable } from "../services/service_capitulo_getColeccionable"
import { chapterQueryKeys } from "../utils/chapterQueryKeys"

export function useCollectible(coleccionableId: string | null) {
  return useQuery({
    queryKey: chapterQueryKeys.collectible(coleccionableId ?? ""),
    queryFn: () => service_capitulo_getColeccionable(coleccionableId!),
    enabled: !!coleccionableId,
    staleTime: 1000 * 60 * 30,
  })
}
