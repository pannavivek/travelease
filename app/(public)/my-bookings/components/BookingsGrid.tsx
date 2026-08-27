import type { Booking } from "@/types/booking";
import BookingCard from "./BookingCard";

type BookingsGridProps = {
  bookings: Booking[];
};

export default function BookingsGrid({
  bookings,
}: BookingsGridProps) {
  if (bookings.length === 0) {
    return (
      <div className="rounded-xl border p-10 text-center">
        <h2 className="text-xl font-semibold">
          No Bookings Found
        </h2>

        <p className="mt-2 text-gray-500">
          You havent booked any tour yet.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {bookings.map((booking) => (
        <BookingCard
          key={booking.id}
          booking={booking}
        />
      ))}
    </div>
  );
}