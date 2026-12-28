import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getSession() {
  if (!isSupabaseConfigured()) return { supabase: null, user: null, isAdmin: false };
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, isAdmin: false };
  const { data } = await supabase.rpc("is_afgi_admin");
  return { supabase, user, isAdmin: data === true };
}
