import { adminClient } from "@/lib/supabase/admin";

export async function getDashboardOverview(): Promise<{
  recentBookings: RecentBooking[];
  recentUsers: RecentUser[];
}> {
  const [{ data: bookings }, { data: users }] =
    await Promise.all([
      adminClient
        .from("bookings")
        .select(`
          id,
          travel_date,
          status,
          total_price,
          created_at,
          profiles (
            name
          ),
          packages (
            title
          )
        `)
        .order("created_at", { ascending: false })
        .limit(5),

      adminClient
        .from("profiles")
        .select(`
          id,
          name,
          email,
          role,
          created_at
        `)
        .order("created_at", { ascending: false })
        .limit(5),
    ]);
    

  return {
    recentBookings:
    (bookings as unknown as RecentBooking[]) ?? [],

    recentUsers:
    (users as unknown as RecentUser[]) ?? [],
    };
}


export type RecentBooking = {
  id: string;
  travel_date: string;
  status: string;
  total_price: number;
  created_at: string;
  profiles: {
    name: string | null;
  } | null;
  packages: {
    title: string | null;
  } | null;
};

export type RecentUser = {
  id: string;
  name: string | null;
  email: string | null;
  role: string;
  created_at: string;
};