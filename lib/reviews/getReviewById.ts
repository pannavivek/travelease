import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";

import type { Review } from "@/types/review";

export async function getReviewById(reviewId: string) {
  const user = await requireUser();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("id", reviewId)
    .eq("user_id", user.id)
    .single();

  if (error) {
    return null;
  }

  return data as Review;
}