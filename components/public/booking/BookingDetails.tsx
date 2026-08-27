import Image from "next/image";
import Link from "next/link";
import type { Booking } from "@/types/booking";
import CancelBookingButton from "./CancelBookingButton";

type BookingDetailsProps = {
  booking: Booking;
};

export default function BookingDetails({
  booking,
}: BookingDetailsProps) {

  const totalGuests =
    booking.adults +
    booking.child_free +
    booking.child_half;

  const formattedDate = new Date(
    booking.travel_date
  ).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const createdDate = new Date(
    booking.created_at
  ).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

    return (
    <div className="mx-auto max-w-6xl px-4 py-10">

      {/* Back Button */}
      <Link
        href="/my-bookings"
        className="mb-8 inline-flex text-sm font-medium text-blue-600 hover:underline"
      >
        ← Back to My Bookings
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">

        {/* Left Side */}
        <div>
            <div className="space-y-6">

                {/* Package Image */}
                <div className="relative h-72 overflow-hidden rounded-2xl border md:h-96">
                    <Image
                    src={booking.package?.image || "/placeholder.jpg"}
                    alt={booking.package?.title || "Package"}
                    fill
                    className="object-cover"
                    priority
                    />
                </div>

                {/* Package Info */}
                <div className="rounded-2xl border bg-white p-6 shadow-sm">

                    <h1 className="text-3xl font-bold leading-tight">
                    {booking.package?.title}
                    </h1>

                    <div className="mt-4 flex flex-wrap gap-4 text-gray-600">

                    <span>
                        📍 {booking.package?.location}
                    </span>

                    <span>
                        🕒 {booking.package?.duration}
                    </span>

                    </div>

                    <div className="mt-6">
                    <h2 className="mb-2 text-lg font-semibold">
                        Package Description
                    </h2>

                    <p className="leading-7 text-gray-600">
                        {booking.package?.description}
                    </p>
                    </div>

                </div>

            </div>
        </div>

        {/* Right Side */}
        <div>
            <div className="space-y-6">

  {/* Booking Status */}
  <div className="rounded-2xl border bg-white p-6 shadow-sm">

    <div className="flex items-center justify-between">

      <h2 className="text-xl font-semibold">
        Booking Details
      </h2>

      <span
        className={`rounded-full px-4 py-2 text-sm font-semibold
        ${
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

    <div className="mt-6 space-y-4">

      <div className="flex justify-between">
        <span className="text-gray-500">
          Booking Date
        </span>

        <span className="font-medium">
          {createdDate}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="text-gray-500">
          Travel Date
        </span>

        <span className="font-medium">
          {formattedDate}
        </span>
      </div>

      <div className="flex justify-between">
        <span className="text-gray-500">
          Adults
        </span>

        <span>{booking.adults}</span>
      </div>

      <div className="flex justify-between">
        <span className="text-gray-500">
          Children (0–5)
        </span>

        <span>{booking.child_free}</span>
      </div>

      <div className="flex justify-between">
        <span className="text-gray-500">
          Children (5–14)
        </span>

        <span>{booking.child_half}</span>
      </div>

      <div className="flex justify-between border-t pt-4 font-semibold">
        <span>Total Guests</span>

        <span>{totalGuests}</span>
      </div>

    </div>

  </div>

  {/* Price Card */}
  <div className="rounded-2xl bg-blue-50 p-6">

    <div className="flex items-center justify-between">

      <span className="text-gray-600">
        Package Price
      </span>

      <span className="font-semibold">
        ₹
        {new Intl.NumberFormat("en-IN").format(
          booking.package?.price ?? 0
        )}
      </span>

    </div>

    <div className="mt-4 flex items-center justify-between border-t pt-4">

      <span className="text-lg font-semibold">
        Total Paid
      </span>

      <span className="text-2xl font-bold text-blue-600">
        ₹
        {new Intl.NumberFormat("en-IN").format(
          booking.total_price
        )}
      </span>

    </div>

  </div>

  {/* Notes */}
  {booking.notes && (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">

      <h3 className="mb-3 text-lg font-semibold">
        Special Notes
      </h3>

      <p className="leading-7 text-gray-600">
        {booking.notes}
      </p>

    </div>
  )}

  {/* Buttons */}
  <div className="flex flex-col gap-3 sm:flex-row">

    <Link
      href={`/packages/${booking.package?.slug}`}
      className="flex-1 rounded-xl bg-blue-600 px-5 py-3 text-center font-medium text-white transition hover:bg-blue-700"
    >
      View Package
    </Link>

    <Link
      href="/my-bookings"
      className="flex-1 rounded-xl border px-5 py-3 text-center font-medium transition hover:bg-gray-50"
    >
      Back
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

    </div>
  );
}