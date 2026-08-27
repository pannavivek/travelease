import { createClient } from "@/lib/supabase/server";

type Params = {
  search?: string;
  status?: string;
  page?: number;
  limit?: number;
};

export async function getUserBookings({
  search = "",
  status = "",
  page = 1,
  limit = 6,
}: Params = {}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      bookings: [],
      total: 0,
      totalPages: 0,
    };
  }

  let packageIds: string[] | null = null;

  // Search package title first
  if (search.trim()) {
    const { data: packages, error: packageError } = await supabase
      .from("packages")
      .select("id")
      .ilike("title", `%${search.trim()}%`);

    if (packageError) {
      throw new Error(packageError.message);
    }

    packageIds = packages.map((pkg) => pkg.id);

    // No matching packages
    if (packageIds.length === 0) {
      return {
        bookings: [],
        total: 0,
        totalPages: 0,
      };
    }
  }

  let query = supabase
    .from("bookings")
    .select(
      `
        *,
        package:packages(
          id,
          title,
          slug,
          image
        )
      `,
      {
        count: "exact",
      }
    )
    .eq("user_id", user.id);

  // Status Filter
  if (status && status !== "all") {
    query = query.eq("status", status);
  }

  // Package Filter
  if (packageIds) {
    query = query.in("package_id", packageIds);
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const { data, error, count } = await query
    .order("created_at", {
      ascending: false,
    })
    .range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  return {
    bookings: data ?? [],
    total: count ?? 0,
    totalPages: Math.ceil((count ?? 0) / limit),
  };
}