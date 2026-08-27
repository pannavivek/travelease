import { adminClient } from "@/lib/supabase/admin";

export async function getDashboardStats() {
  const [
    users,
    packages,
    bookings,
  ] = await Promise.all([
    adminClient
      .from("profiles")
      .select("*", {
        count: "exact",
        head: true,
      }),

    adminClient
      .from("packages")
      .select("*", {
        count: "exact",
        head: true,
      }),

    adminClient
      .from("bookings")
      .select(
        "status,total_price",
        {
          count: "exact",
        }
      ),
  ]);

  const bookingRows = bookings.data ?? [];

  const totalRevenue =
    bookingRows.reduce(
      (sum, booking) =>
        sum + booking.total_price,
      0
    );

  const pending =
    bookingRows.filter(
      (b) => b.status === "pending"
    ).length;

  const confirmed =
    bookingRows.filter(
      (b) => b.status === "confirmed"
    ).length;

  const completed =
    bookingRows.filter(
      (b) => b.status === "completed"
    ).length;

  const cancelled =
    bookingRows.filter(
      (b) => b.status === "cancelled"
    ).length;

  return {
    totalUsers: users.count ?? 0,
    totalPackages:
      packages.count ?? 0,
    totalBookings:
      bookings.count ?? 0,

    totalRevenue,

    pending,
    confirmed,
    completed,
    cancelled,
  };
}