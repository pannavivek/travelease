import { requireAdmin } from "@/lib/auth/requireAdmin";
import { adminClient } from "@/lib/supabase/admin";

export async function getReviewDetails(
  reviewId: string
) {
  await requireAdmin();

  const { data: review, error } = await adminClient
    .from("reviews")
    .select("*")
    .eq("id", reviewId)
    .single();

  if (error || !review) {
    return null;
  }

  const { data: profile } = await adminClient
    .from("profiles")
    .select("id, name, email")
    .eq("id", review.user_id)
    .single();

  const { data: packageData } =
    await adminClient
      .from("packages")
      .select("id, title, slug")
      .eq("id", review.package_id)
      .single();

  const { data: booking } =
    await adminClient
      .from("bookings")
      .select("id, travel_date, total_price")
      .eq("id", review.booking_id)
      .single();

  return {
    ...review,
    profile,
    package: packageData,
    booking,
  };
}