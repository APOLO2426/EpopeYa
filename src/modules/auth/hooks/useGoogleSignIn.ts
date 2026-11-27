import { useMutation } from "@tanstack/react-query"
import { service_auth_signInWithGoogle } from "../services/service_auth_signInWithGoogle"
import { getAuthErrorMessage } from "../utils/getAuthErrorMessage"

export function useGoogleSignIn() {
  const mutation = useMutation({ mutationFn: service_auth_signInWithGoogle })

  return {
    signInWithGoogle: mutation.mutate,
    // Tras el exito el navegador redirige a Google, por eso se mantiene "cargando".
    isPending: mutation.isPending || mutation.isSuccess,
    errorMessage: mutation.isError ? getAuthErrorMessage(mutation.error) : null,
  }
}
