"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export async function toggleHelpful(
  reviewId: string
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Login required");
  }

  const { data: existing } = await supabase
    .from("review_helpful")
    .select("id")
    .eq("review_id", reviewId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("review_helpful")
      .delete()
      .eq("id", existing.id);

    if (error) {
      throw new Error(error.message);
    }
  } else {
    const { error } = await supabase
      .from("review_helpful")
      .insert({
        review_id: reviewId,
        user_id: user.id,
      });

    if (error) {
      throw new Error(error.message);
    }
  }

  revalidatePath("/packages");
}