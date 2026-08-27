import { createClient } from "@/lib/supabase/server";

export async function getWishlistPackageIds(): Promise<string[]> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const { data, error } = await supabase
    .from("wishlists")
    .select("package_id")
    .eq("user_id", user.id);

  if (error) {
    console.error("Error fetching wishlist package IDs:", error);
    return [];
  }

  return (data ?? []).map((item) => item.package_id);
}