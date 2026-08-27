"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";

export async function deleteReview(reviewId: string) {
  const user = await requireUser();
  const supabase = await createClient();

  // Verify ownership
  const { data: review, error: reviewError } = await supabase
    .from("reviews")
    .select("id")
    .eq("id", reviewId)
    .eq("user_id", user.id)
    .single();

  if (reviewError || !review) {
    throw new Error("Review not found.");
  }

  const { error } = await supabase
    .from("reviews")
    .delete()
    .eq("id", reviewId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/account/reviews");
}