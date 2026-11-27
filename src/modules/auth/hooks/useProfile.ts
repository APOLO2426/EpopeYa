import { useQuery } from "@tanstack/react-query"
import { service_auth_getProfile } from "../services/service_auth_getProfile"
import { useAuth } from "./useAuth"

export function useProfile() {
  const { user } = useAuth()

  return useQuery({
    queryKey: ["auth", "profile", user?.id],
    queryFn: () => service_auth_getProfile(user!.id),
    enabled: !!user,
  })
}
