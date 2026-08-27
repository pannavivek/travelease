"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";

export async function updateReview(
  reviewId: string,
  rating: number,
  review: string
) {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: existingReview } = await supabase
    .from("reviews")
    .select("id")
    .eq("id", reviewId)
    .eq("user_id", user.id)
    .single();

  if (!existingReview) {
    throw new Error("Review not found.");
  }

  const { error } = await supabase
    .from("reviews")
    .update({
      rating,
      review,
      status: "pending", // Re-approval required after edit
      updated_at: new Date().toISOString(),
    })
    .eq("id", reviewId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/account/reviews");
}