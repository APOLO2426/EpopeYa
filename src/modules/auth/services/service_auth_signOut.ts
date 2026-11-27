import { supabase } from "@/lib/supabase"

export async function service_auth_signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}
