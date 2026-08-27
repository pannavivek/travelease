import { requireUser } from "@/lib/auth/requireUser";
import { createClient } from "@/lib/supabase/server";

export type DashboardStats = {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
};

export async function getDashboardStats(): Promise<DashboardStats> {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: bookings, error } = await supabase
    .from("bookings")
    .select("status")
    .eq("user_id", user.id);

  if (error) {
    throw error;
  }

  return {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };
}