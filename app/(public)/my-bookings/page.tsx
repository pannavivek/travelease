import { getPaginatedUserBookings } from "@/lib/bookings/getPaginatedUserBookings";

import BookingSearch from "./components/BookingSearch";
import BookingsGrid from "./components/BookingsGrid";
import Pagination from "./components/Pagination";

type MyBookingsPageProps = {
  searchParams: Promise<{
    page?: string;
    search?: string;
  }>;
};

export default async function MyBookingsPage({
  searchParams,
}: MyBookingsPageProps) {
  const params = await searchParams;

  const page = Number(params.page ?? "1");
  const search = params.search ?? "";

  const bookingData = await getPaginatedUserBookings({
    page,
    limit: 3,
    search,
  });

  return (
    <div className="mx-auto max-w-6xl px-0 py-8">
    <div className="container mx-auto py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          My Bookings
        </h1>

        <p className="text-muted-foreground">
          View and manage your tour bookings.
        </p>
      </div>

      <BookingSearch />

      <BookingsGrid
        bookings={bookingData.bookings}
      />

      <Pagination
        currentPage={bookingData.currentPage}
        totalPages={bookingData.totalPages}
        search={search}
      />
    </div>
    </div>
  );
}