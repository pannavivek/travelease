import { adminClient } from "@/lib/supabase/admin";

export async function getUserById(id: string) {
  const { data: profile, error } = await adminClient
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  const { data: bookings, error: bookingError } =
    await adminClient
      .from("bookings")
      .select(`
        *,
        package:packages(
          id,
          title,
          slug
        )
      `)
      .eq("user_id", id)
      .order("created_at", {
        ascending: false,
      });

  if (bookingError) {
    throw new Error(bookingError.message);
  }

  return {
    profile,
    bookings: bookings ?? [],
  };
}