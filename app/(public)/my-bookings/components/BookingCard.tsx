import Image from "next/image";
import Link from "next/link";
import type { Booking } from "@/types/booking";
import CancelBookingButton from "@/components/public/booking/CancelBookingButton";

type BookingCardProps = {
  booking: Booking;
};

export default function BookingCard({
  booking,
}: BookingCardProps) {
  const totalGuests =
    booking.adults +
    booking.child_free +
    booking.child_half;

    const formattedDate = new Date(
      booking.travel_date
    ).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
  <div className="rounded-xl border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
    <div className="flex flex-col gap-4 md:flex-row">
      {/* Image */}
      <div className="relative h-44 w-full overflow-hidden rounded-xl md:h-32 md:w-44">
        <Image
          src={booking.package?.image || "/placeholder.jpg"}
          alt={booking.package?.title || "Package"}
          fill
          className="object-cover"
        />
      </div>

      {/* Right Side */}
      <div className="flex-1 min-w-0">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold leading-tight line-clamp-2">
              {booking.package?.title}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              📍 {booking.package?.location}
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
              booking.status === "pending"
                ? "bg-yellow-100 text-yellow-700"
                : booking.status === "confirmed"
                ? "bg-blue-100 text-blue-700"
                : booking.status === "completed"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {booking.status}
          </span>
        </div>

        {/* Details */}
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Travel Date</span>
            <span className="font-medium">{formattedDate}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Adults</span>
            <span>{booking.adults}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Children (0–5)</span>
            <span>{booking.child_free}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Children (5–14)</span>
            <span>{booking.child_half}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600">Total Guests</span>
            <span>{totalGuests}</span>
          </div>
        </div>

        {/* Price */}
        <div className="mt-5 flex items-center justify-between rounded-xl p-4">
          <span className="font-medium text-gray-600">
            Total Price
          </span>

          <span className="text-2xl font-bold text-blue-700">
            ₹{new Intl.NumberFormat("en-IN").format(
                        booking.total_price
                      )}
          </span>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-3">
          <Link
            href={`/my-bookings/${booking.id}`}
            className={`${
              booking.status === "pending"
                ? "flex-1"
                : "w-full"
            } rounded-lg bg-blue-600 py-3 text-center font-medium text-white transition hover:bg-blue-700`}
          >
            View Details
          </Link>

           

          {booking.status === "pending" && (
            <CancelBookingButton
              bookingId={booking.id}
            />
           
          )}
        </div>
      </div>
    </div>
  </div>
);
}