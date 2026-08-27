"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function cancelBooking(bookingId: string) {
  const supabase = await createClient();

  // Current User
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }

  // Check booking ownership
  const { data: booking, error } = await supabase
    .from("bookings")
    .select("id, user_id, status")
    .eq("id", bookingId)
    .single();

  if (error || !booking) {
    throw new Error("Booking not found");
  }

  if (booking.user_id !== user.id) {
    throw new Error("Unauthorized");
  }

  if (
    booking.status !== "pending" &&
    booking.status !== "confirmed"
  ) {
  throw new Error(
    "Only pending or confirmed bookings can be cancelled."
  );
}

  const { error: updateError } = await supabase
    .from("bookings")
    .update({
      status: "cancelled",
    })
    .eq("id", bookingId);

  if (updateError) {
    throw new Error(updateError.message);
  }

  revalidatePath("/account");
  revalidatePath("/account/bookings");
  revalidatePath(`/account/bookings/${bookingId}`);
}