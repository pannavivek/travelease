import { createClient } from "@/lib/supabase/server";
import type { Booking } from "@/types/booking";

export async function getBookingById(id: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("bookings")
    .select(`
      id,
      package_id,
      travel_date,
      adults,
      children,
      child_free,
      child_half,
      total_price,
      status,
      notes,
      created_at,
      package:packages(
        id,
        title,
        slug,
        location,
        image,
        price,
        duration,
        description
      )
    `)
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data as unknown as Booking;
}