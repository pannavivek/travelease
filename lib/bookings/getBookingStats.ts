import { requireAdmin } from "@/lib/auth/requireAdmin";
import { adminClient } from "@/lib/supabase/admin";

export type BookingStats = {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
};

export async function getBookingStats(): Promise<BookingStats> {
  await requireAdmin();

  const { data, error } = await adminClient
    .from("bookings")
    .select("status");

  if (error) {
    throw new Error(error.message);
  }

  return {
    total: data.length,
    pending: data.filter((b) => b.status === "pending").length,
    confirmed: data.filter((b) => b.status === "confirmed").length,
    completed: data.filter((b) => b.status === "completed").length,
    cancelled: data.filter((b) => b.status === "cancelled").length,
  };
}