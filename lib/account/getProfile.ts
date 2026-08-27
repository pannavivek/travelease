import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";

export async function getProfile() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: profile, error } = await supabase
    .from("profiles")
    .select(`
      id,
      name,
      avatar,
      phone,
      address
    `)
    .eq("id", user.id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return {
    profile,
    email: user.email ?? "",
  };
}