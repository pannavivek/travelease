"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export async function toggleWishlist(packageId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("You must be logged in to use the wishlist.");
  }

  const { data: existing, error: fetchError } = await supabase
    .from("wishlists")
    .select("id")
    .eq("user_id", user.id)
    .eq("package_id", packageId)
    .maybeSingle();

  if (fetchError) {
    throw fetchError;
  }

  if (existing) {
    const { error } = await supabase
      .from("wishlists")
      .delete()
      .eq("id", existing.id);

    if (error) {
      throw error;
    }
  } else {
    const { error } = await supabase.from("wishlists").insert({
      user_id: user.id,
      package_id: packageId,
    });

    if (error) {
      throw error;
    }
  }

  revalidatePath("/account/wishlist");
  revalidatePath("/packages");
}