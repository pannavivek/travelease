import { getUserBookings } from "@/lib/bookings/getUserBookings";

import BookingCard from "@/components/account/bookings/BookingCard";
import BookingSearch from "@/components/account/bookings/BookingSearch";
import BookingFilter from "@/components/account/bookings/BookingFilter";
import BookingPagination from "@/components/account/bookings/BookingPagination";

type Props = {
  searchParams: Promise<{
    page?: string;
    search?: string;
    status?: string;
  }>;
};

export default async function AccountBookingsPage({
  searchParams,
}: Props) {
  const params = await searchParams;

  const page = Number(params.page ?? "1");
  const search = params.search ?? "";
  const status = params.status ?? "all";

  const {
    bookings,
    total,
    totalPages,
  } = await getUserBookings({
    page,
    limit: 3,
    search,
    status,
  });

  return (
    <div className="space-y-6">

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            My Bookings
          </h1>

          <p className="mt-2 text-gray-500">
            {total} Booking{total !== 1 ? "s" : ""} Found
          </p>
        </div>

        <div className="flex flex-col gap-3 md:flex-row">
          <BookingSearch />
          <BookingFilter />
        </div>

      </div>

      {bookings.length === 0 ? (
        <div className="rounded-xl border bg-white p-10 text-center text-gray-500">
          No bookings found.
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
            />
          ))}
        </div>
      )}

        {totalPages > 1 && (
            <BookingPagination
                currentPage={page}
                totalPages={totalPages}
            />
        )}

    </div>
  );
}