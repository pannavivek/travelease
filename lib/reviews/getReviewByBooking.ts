import { createClient } from "@/lib/supabase/server";
import type { Review } from "@/types/review";

export async function getReviewByBooking(
  bookingId: string
) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("reviews")
    .select("*")
    .eq("booking_id", bookingId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data as Review | null;
}