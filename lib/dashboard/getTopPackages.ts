import { adminClient } from "@/lib/supabase/admin";

type BookingRow = {
  package_id: string | null;
  packages:
    | {
        title: string | null;
        slug: string | null;
      }
    | {
        title: string | null;
        slug: string | null;
      }[]
    | null;
};

export type TopPackage = {
  package_id: string;
  bookings: number;
  packages: {
    title: string | null;
    slug: string | null;
  } | null;
};

export async function getTopPackages(): Promise<TopPackage[]> {
  const { data, error } = await adminClient
    .from("bookings")
    .select(`
      package_id,
      packages (
        title,
        slug
      )
    `);

  if (error) {
    throw new Error(error.message);
  }

  const bookings = (data ?? []) as BookingRow[];

  const packageMap = new Map<string, TopPackage>();

  bookings.forEach((booking) => {
  if (!booking.package_id) return;

  const pkg = Array.isArray(booking.packages)
    ? booking.packages[0] ?? null
    : booking.packages;

  const existing = packageMap.get(booking.package_id);

  if (existing) {
    existing.bookings++;
  } else {
    packageMap.set(booking.package_id, {
      package_id: booking.package_id,
      bookings: 1,
      packages: pkg,
    });
  }
});

  return Array.from(packageMap.values())
    .sort((a, b) => b.bookings - a.bookings)
    .slice(0, 5);
}