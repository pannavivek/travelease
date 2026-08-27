import { createClient } from "@/lib/supabase/server";
import type { Booking } from "@/types/booking";

type GetPaginatedUserBookingsParams = {
  page?: number;
  limit?: number;
  search?: string;
};

type GetPaginatedUserBookingsResponse = {
  bookings: Booking[];
  totalPages: number;
  currentPage: number;
};

export async function getPaginatedUserBookings({
  page = 1,
  limit = 3,
  search = "",
}: GetPaginatedUserBookingsParams): Promise<GetPaginatedUserBookingsResponse> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      bookings: [],
      totalPages: 0,
      currentPage: 1,
    };
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  // -------------------------
  // Search Package IDs
  // -------------------------

  let packageIds: string[] | null = null;

  if (search.trim()) {
    const { data: packageData } = await supabase
      .from("packages")
      .select("id")
      .ilike("title", `%${search.trim()}%`);

    packageIds = packageData?.map((pkg) => pkg.id) ?? [];

    if (packageIds.length === 0) {
      return {
        bookings: [],
        totalPages: 0,
        currentPage: page,
      };
    }
  }

  // -------------------------
  // Count Query
  // -------------------------

  let countQuery = supabase
    .from("bookings")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("user_id", user.id);

  if (packageIds) {
    countQuery = countQuery.in("package_id", packageIds);
  }

  const { count } = await countQuery;

  // -------------------------
  // Data Query
  // -------------------------

  let dataQuery = supabase
    .from("bookings")
    .select(`
      id,
      travel_date,
      adults,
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
        image,
        price,
        location, 
        duration,
        description
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .range(from, to);

  if (packageIds) {
    dataQuery = dataQuery.in("package_id", packageIds);
  }

  const { data, error } = await dataQuery;

  if (error) {
    throw new Error(error.message);
  }

  const bookings: Booking[] = (data ?? []).map((booking) => ({
    id: booking.id,
    travel_date: booking.travel_date,
    adults: booking.adults,
    child_free: booking.child_free,
    child_half: booking.child_half,
    children: booking.child_free + booking.child_half,
    total_price: booking.total_price,
    status: booking.status,
    notes: booking.notes,
    created_at: booking.created_at,

    profile: null,

    package: Array.isArray(booking.package)
      ? booking.package[0] ?? null
      : booking.package,
  }));
console.log(JSON.stringify(bookings, null, 2));
  return {
    bookings,
    totalPages: Math.ceil((count ?? 0) / limit),
    currentPage: page,
  };
}