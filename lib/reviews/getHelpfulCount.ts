import { createClient } from "@/lib/supabase/server";

export async function getHelpfulCount(reviewId: string) {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("review_helpful")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("review_id", reviewId);

  if (error) {
    throw new Error(error.message);
  }

  return count ?? 0;
}