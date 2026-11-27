import { useChapterTests } from "./useChapterTests"
import { useCollectible } from "./useCollectible"
import { useOwnedCollectible } from "./useOwnedCollectible"

// Coleccionable que premia la trivia del capitulo y si el usuario ya lo tiene.
export function useChapterReward(capituloId: string) {
  const tests = useChapterTests(capituloId)
  const rewardId =
    tests.data?.find((test) => test.coleccionable_recompensa_id)
      ?.coleccionable_recompensa_id ?? null

  const collectible = useCollectible(rewardId)
  const owned = useOwnedCollectible(rewardId)

  return {
    reward: collectible.data ?? null,
    isOwned: owned.data ?? false,
    isLoading: !!rewardId && (collectible.isPending || owned.isPending),
  }
}
