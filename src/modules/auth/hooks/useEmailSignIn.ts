import { useMutation } from "@tanstack/react-query"
import { service_auth_signInWithEmail } from "../services/service_auth_signInWithEmail"
import { getAuthErrorMessage } from "../utils/getAuthErrorMessage"

export function useEmailSignIn() {
  const mutation = useMutation({ mutationFn: service_auth_signInWithEmail })

  return {
    signIn: mutation.mutate,
    isPending: mutation.isPending,
    errorMessage: mutation.isError ? getAuthErrorMessage(mutation.error) : null,
  }
}
