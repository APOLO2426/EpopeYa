import { supabase } from "@/lib/supabase"
import { infoUserSchema, type InfoUser } from "../types/auth.types"

export async function service_auth_getProfile(
  userId: string
): Promise<InfoUser> {
  const { data, error } = await supabase
    .from("info_user")
    .select("*")
    .eq("id", userId)
    .single()
  if (error) throw error
  return infoUserSchema.parse(data)
}
