import { createClient } from "@/lib/supabase/server";
import type { WishlistItem } from "@/types/wishlist";

export async function getWishlist(): Promise<WishlistItem[]> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const { data, error } = await supabase
    .from("wishlists")
    .select(
      `
        id,
        created_at,
        package:packages(*)
      `
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("Error fetching wishlist:", error);
    return [];
  }

return (data ?? [])
  .map((item) => ({
    id: item.id,
    created_at: item.created_at,
    package: Array.isArray(item.package)
      ? item.package[0]
      : item.package,
  }))
  .filter(
    (item): item is WishlistItem => item.package !== null && item.package !== undefined
  );
}