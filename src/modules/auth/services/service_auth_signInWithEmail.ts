import { supabase } from "@/lib/supabase"
import type { EmailCredentials } from "../types/auth.types"

export async function service_auth_signInWithEmail({
  email,
  password,
}: EmailCredentials): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
}
