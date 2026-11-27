import { useMutation } from "@tanstack/react-query"
import { service_auth_signUpWithEmail } from "../services/service_auth_signUpWithEmail"
import { getAuthErrorMessage } from "../utils/getAuthErrorMessage"

export function useEmailSignUp() {
  const mutation = useMutation({ mutationFn: service_auth_signUpWithEmail })

  return {
    signUp: mutation.mutate,
    isPending: mutation.isPending,
    needsConfirmation: mutation.data?.needsConfirmation ?? false,
    errorMessage: mutation.isError ? getAuthErrorMessage(mutation.error) : null,
  }
}
