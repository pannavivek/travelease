"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";
import type { CreateReviewInput } from "@/types/review";

export async function createReview(
  data: CreateReviewInput
) {
  const user = await requireUser();
  const supabase = await createClient();

  // Verify booking belongs to current user
  const { data: booking, error: bookingError } =
    await supabase
      .from("bookings")
      .select("id, status")
      .eq("id", data.booking_id)
      .eq("user_id", user.id)
      .single();

  if (bookingError || !booking) {
    throw new Error("Booking not found.");
  }

  // Only completed bookings can be reviewed
  if (booking.status !== "completed") {
    throw new Error(
      "Only completed bookings can be reviewed."
    );
  }

  // Prevent duplicate reviews
  const { data: existingReview } = await supabase
    .from("reviews")
    .select("id")
    .eq("booking_id", data.booking_id)
    .maybeSingle();

  if (existingReview) {
    throw new Error(
      "You have already reviewed this booking."
    );
  }

  const { error } = await supabase
    .from("reviews")
    .insert({
      booking_id: data.booking_id,
      package_id: data.package_id,
      user_id: user.id,
      rating: data.rating,
      review: data.review,
      status: "pending",
    });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/account/reviews");
  revalidatePath(`/account/bookings/${data.booking_id}`);
}