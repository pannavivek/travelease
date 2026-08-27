import { requireAdmin } from "@/lib/auth/requireAdmin";
import { adminClient } from "@/lib/supabase/admin";
import { Booking } from "@/types/booking";

export type BookingStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

type GetPaginatedBookingsParams = {
  page?: number;
  limit?: number;
  search?: string;
  status?: BookingStatus | "all";
};

type GetPaginatedBookingsResponse = {
  bookings: Booking[];
  total: number;
  totalPages: number;
  currentPage: number;
};

export async function getPaginatedBookings({
  page = 1,
  limit = 4,
  search = "",
  status = "all",
}: GetPaginatedBookingsParams = {}): Promise<GetPaginatedBookingsResponse> {
  await requireAdmin();

  // -----------------------------
  // Load Data
  // -----------------------------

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

  // -----------------------------
  // Merge Relations
  // -----------------------------

  let result: Booking[] =
    bookings?.map((booking) => ({
      ...booking,
      profile:
        profiles?.find((profile) => profile.id === booking.user_id) ??
        null,
      package:
        packages?.find(
          (pkg) => pkg.id === booking.package_id
        ) ?? null,
    })) ?? [];

  // -----------------------------
  // Status Filter
  // -----------------------------

  if (status !== "all") {
    result = result.filter(
      (booking) => booking.status === status
    );
  }

  // -----------------------------
  // Search
  // -----------------------------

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

  // -----------------------------
  // Pagination
  // -----------------------------

  const total = result.length;
  const totalPages = Math.max(
    1,
    Math.ceil(total / limit)
  );

  const from = (page - 1) * limit;
  const to = from + limit;

  const paginatedBookings = result.slice(from, to);

  return {
    bookings: paginatedBookings,
    total,
    totalPages,
    currentPage: page,
  };
}