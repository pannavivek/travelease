import { adminClient } from "@/lib/supabase/admin";
import type { User } from "@/types/user";

type GetUsersParams = {
  search?: string;
  page?: number;
  limit?: number;
};

export async function getUsers({
  search = "",
  page = 1,
  limit = 10,
}: GetUsersParams = {}) {
  let query = adminClient
    .from("profiles")
    .select("*", { count: "exact" });

  if (search.trim()) {
    query = query.or(
      `name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`
    );
  }

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  const {
    data: profiles,
    error,
    count,
  } = await query
    .order("created_at", { ascending: false })
    .range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  const userIds = (profiles ?? []).map((user) => user.id);

  const { data: bookings } = await adminClient
    .from("bookings")
    .select("user_id")
    .in("user_id", userIds);

  const bookingCountMap = new Map<string, number>();

  bookings?.forEach((booking) => {
    bookingCountMap.set(
      booking.user_id,
      (bookingCountMap.get(booking.user_id) ?? 0) + 1
    );
  });

  const users: User[] = (profiles ?? []).map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatar: user.avatar,
    address: user.address,
    role: user.role,
    created_at: user.created_at,
    bookingCount: bookingCountMap.get(user.id) ?? 0,
  }));

  return {
    users,
    total: count ?? 0,
    totalPages: Math.ceil((count ?? 0) / limit),
    currentPage: page,
  };
}