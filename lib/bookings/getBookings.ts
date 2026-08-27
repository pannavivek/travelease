import { requireAdmin } from "@/lib/auth/requireAdmin";
import { adminClient } from "@/lib/supabase/admin";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

type GetBookingsOptions = {
  search?: string;
  status?: BookingStatus | "all";
};

export async function getBookings({
  search = "",
  status = "all",
}: GetBookingsOptions = {}) {
  await requireAdmin();

  const { data: bookings, error } = await adminClient
    .from("bookings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const { data: profiles } = await adminClient
    .from("profiles")
    .select("id, name");

  const { data: packages } = await adminClient
    .from("packages")
    .select("id, title, slug");

  let result =
    bookings?.map((booking) => ({
      ...booking,
      profile:
        profiles?.find((p) => p.id === booking.user_id) ?? null,
      package:
        packages?.find((p) => p.id === booking.package_id) ?? null,
    })) ?? [];

  if (status !== "all") {
    result = result.filter(
      (booking) => booking.status === status
    );
  }

  if (search.trim()) {
    const keyword = search.toLowerCase();

    result = result.filter((booking) => {
      const customer =
        booking.profile?.name?.toLowerCase() ?? "";

      const packageName =
        booking.package?.title?.toLowerCase() ?? "";

      return (
        customer.includes(keyword) ||
        packageName.includes(keyword)
      );
    });
  }

  return result;
}