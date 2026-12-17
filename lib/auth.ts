import { createClient } from "@/lib/supabase/server";

export async function getUserWithRole() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { supabase, user: null, role: null };
  }

  const { data: profil } = await supabase
    .from("profils")
    .select("role")
    .eq("id", user.id)
    .maybeSingle();

  const role: "admin" | "agence" =
    profil?.role === "admin" ? "admin" : "agence";

  return { supabase, user, role };
}