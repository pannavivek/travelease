import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";

export async function getAccountInfo() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: profile, error } = await supabase
    .from("profiles")
    .select(`
      name,
      phone,
      address,
      role,
      created_at
    `)
    .eq("id", user.id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return {
    email: user.email ?? "",
    name: profile?.name ?? "",
    phone: profile?.phone ?? "",
    address: profile?.address ?? "",
    role: profile?.role ?? "user",
    created_at: profile?.created_at ?? "",
  };
}