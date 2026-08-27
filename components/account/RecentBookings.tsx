import Link from "next/link";
import type { RecentBooking } from "@/types/booking";
import { formatDate } from "@/lib/utils/formatDate";

type RecentBookingsProps = {
  bookings: RecentBooking[];
};

export default function RecentBookings({
  bookings,
}: RecentBookingsProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold">
          Recent Bookings
        </h2>

        <Link
          href="/account/bookings"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          View All
        </Link>
      </div>

      {bookings.length === 0 ? (
        <p className="text-sm text-gray-500">
          No recent bookings found.
        </p>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="flex items-center justify-between rounded-lg border p-4 transition hover:bg-gray-50"
            >
              <div>
                <h3 className="font-semibold text-gray-900">
                  {booking.package?.title ?? "Package"}
                </h3>

                <p className="text-sm text-gray-500">
                  {formatDate(booking.travel_date)}
                </p>

                <p className="mt-1 text-sm">
                  Status:{" "}
                  <span className="font-medium capitalize">
                    {booking.status}
                  </span>
                </p>
              </div>

              <div className="text-right">
                <p className="mb-2 text-lg font-semibold">
                  ₹{booking.total_price.toLocaleString("en-IN")}
                </p>

                <Link
                  href={`/account/bookings/${booking.id}`}
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}