import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";
import type { RecentBooking } from "@/types/booking";

export async function getRecentBookings(): Promise<RecentBooking[]> {
  const user = await requireUser();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("bookings")
    .select(`
      id,
      travel_date,
      status,
      total_price,
      created_at,
      package:packages (
        id,
        title,
        slug,
        image
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5);

  if (error) {
    throw error;
  }

  return (
    data?.map((booking) => ({
      ...booking,
      package: Array.isArray(booking.package)
        ? booking.package[0] ?? null
        : booking.package,
    })) ?? []
  ) as RecentBooking[];
}