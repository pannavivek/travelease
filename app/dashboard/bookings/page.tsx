import { getPaginatedBookings } from "@/lib/bookings/getPaginatedBookings";
import { getBookingStats } from "@/lib/bookings/getBookingStats";

import BookingFilters from "./components/BookingFilters";
import BookingStats from "./components/BookingStats";
import BookingTable from "./components/BookingTable";
import Pagination from "./components/Pagination";

type BookingsPageProps = {
  searchParams: Promise<{
    page?: string;
    search?: string;
    status?: string;
  }>;
};

export default async function BookingsPage({
  searchParams,
}: BookingsPageProps) {
  const params = await searchParams;

  const page = Number(params.page ?? "1");

  const search = params.search ?? "";

  const status =
    (params.status as
      | "all"
      | "pending"
      | "confirmed"
      | "completed"
      | "cancelled") ?? "all";

  const [bookingData, stats] = await Promise.all([
    getPaginatedBookings({
      page,
      limit: 4,
      search,
      status,
    }),
    getBookingStats(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Bookings</h1>

        <p className="text-muted-foreground">
          Manage all customer bookings.
        </p>
      </div>

      <BookingStats {...stats} />

      <BookingFilters />

      <BookingTable bookings={bookingData.bookings} />

      <Pagination
        currentPage={bookingData.currentPage}
        totalPages={bookingData.totalPages}
        search={search}
        status={status}
      />
    </div>
  );
}