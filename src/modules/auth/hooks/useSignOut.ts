import { useMutation, useQueryClient } from "@tanstack/react-query"
import { service_auth_signOut } from "../services/service_auth_signOut"
import { getAuthErrorMessage } from "../utils/getAuthErrorMessage"

export function useSignOut() {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: service_auth_signOut,
    // Evita que datos del usuario anterior queden en cache.
    onSuccess: () => queryClient.clear(),
  })

  return {
    signOut: mutation.mutate,
    isPending: mutation.isPending,
    errorMessage: mutation.isError ? getAuthErrorMessage(mutation.error) : null,
  }
}
