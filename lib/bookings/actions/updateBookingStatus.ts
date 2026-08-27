"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth/requireAdmin";
import type { BookingStatus } from "@/types/booking";

type UpdateBookingStatusInput = {
  bookingId: string;
  status: BookingStatus;
};

export async function updateBookingStatus({
  bookingId,
  status,
}: UpdateBookingStatusInput) {
  await requireAdmin();

  const supabase = await createClient();

  const { error } = await supabase
    .from("bookings")
    .update({
      status,
    })
    .eq("id", bookingId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard/bookings");

  return {
    success: true,
  };
}