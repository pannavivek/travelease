import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getBookingById } from "@/lib/bookings/getBookingById";
import BookingStatusBadge from "@/components/account/bookings/BookingStatusBadge";
import CancelBookingButton from "@/components/account/bookings/CancelBookingButton";
import { getReviewByBooking } from "@/lib/reviews/getReviewByBooking";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  IndianRupee,
} from "lucide-react";

type Props = {
  params: Promise<{
    bookingId: string;
  }>;
};

export default async function BookingDetailsPage({
  params,
}: Props) {
  const { bookingId } = await params;

  const booking = await getBookingById(bookingId);

  if (!booking) {
    notFound();
  }

  const packageData = booking.package;
  const review = await getReviewByBooking(booking.id);

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

        <div>
            <Link
            href="/account/bookings"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-black"
            >
            <ArrowLeft size={18} />
            Back to My Bookings
            </Link>

            <h1 className="text-4xl font-bold tracking-tight">
            Booking Details
            </h1>

            <p className="mt-2 text-gray-500">
            View your complete booking information.
            </p>
        </div>

            <BookingStatusBadge
                status={booking.status}
            />

     </div>

      {/* Card */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">

        {/* Package Image */}
        <div className="relative h-[320px] w-full overflow-hidden rounded-2xl shadow-lg lg:h-[420px]">

            <Image
                src={packageData?.image || "/placeholder.jpg"}
                alt={packageData?.title ?? "Package"}
                fill
                priority
                className="object-cover transition duration-500 hover:scale-105"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Package Content */}
                <div className="absolute bottom-0 left-0 w-full p-8 text-white">

                    <BookingStatusBadge
                    status={booking.status}
                    />

                    <h2 className="mt-4 text-4xl font-bold drop-shadow-lg">
                    {packageData?.title}
                    </h2>

                    <div className="mt-4 flex flex-wrap items-center gap-6 text-sm md:text-base">

                    {packageData?.location && (
                        <div className="flex items-center gap-2">
                        <MapPin size={18} />
                        <span>{packageData.location}</span>
                        </div>
                    )}

                    {packageData?.duration && (
                        <div className="flex items-center gap-2">
                        <Clock3 size={18} />
                        <span>{packageData.duration}</span>
                        </div>
                    )}

                    <div className="flex items-center gap-2">
                        <CalendarDays size={18} />
                        <span>
                        {new Date(
                            booking.travel_date
                        ).toLocaleDateString("en-GB", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                        })}
                        </span>
                    </div>

                    </div>

                </div>

            </div>

        <div className="space-y-8 p-8">

          {/* Package Info */}
            <div className="flex flex-col gap-5 lg:flex-row">

                <div className="lg:w-80">

                    <div className="rounded-2xl border bg-gradient-to-br from-blue-600 to-indigo-600 p-8 text-white shadow-lg">

                        <p className="text-sm uppercase tracking-wider text-blue-100">
                        Total Amount
                        </p>

                        <div className="mt-3 flex items-center gap-2">
                            <IndianRupee size={32} />
                            <span className="text-4xl font-bold">
                                {booking.total_price.toLocaleString("en-IN")}
                            </span>
                        </div>

                        <div className="mt-8 space-y-3">

                            <Link
                                href={`/packages/${packageData?.slug}`}
                                className="block rounded-xl bg-white px-5 py-3 text-center font-semibold text-blue-700 transition hover:bg-blue-50"
                            >
                                View Package
                            </Link>

                                {(booking.status === "pending" ||
                                    booking.status === "confirmed") && (
                                    <CancelBookingButton
                                    bookingId={booking.id}
                                    status={booking.status}
                                    />
                                )}

                        </div>

                    </div>

                </div>

            </div>

             {/* Booking Information */}
            <div className="rounded-2xl border bg-white p-8 shadow-sm">

                <h3 className="mb-6 text-2xl font-bold">
                    Booking Information
                </h3>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="rounded-xl border p-5">
                    <div className="mb-3 flex items-center gap-2 text-blue-600">
                        <Users size={18} />
                        <span className="text-sm font-medium">
                        Adults
                        </span>
                    </div>

                    <p className="text-3xl font-bold">
                        {booking.adults}
                    </p>
                    </div>

                    <div className="rounded-xl border p-5">
                    <div className="mb-3 flex items-center gap-2 text-green-600">
                        <Users size={18} />
                        <span className="text-sm font-medium">
                        Children
                        </span>
                    </div>

                    <p className="text-3xl font-bold">
                        {booking.children}
                    </p>
                    </div>

                    <div className="rounded-xl border p-5">
                    <div className="mb-3 flex items-center gap-2 text-purple-600">
                        <Users size={18} />
                        <span className="text-sm font-medium">
                        Child Free
                        </span>
                    </div>

                    <p className="text-3xl font-bold">
                        {booking.child_free}
                    </p>
                    </div>

                    <div className="rounded-xl border p-5">
                    <div className="mb-3 flex items-center gap-2 text-orange-600">
                        <Users size={18} />
                        <span className="text-sm font-medium">
                        Child Half
                        </span>
                    </div>

                    <p className="text-3xl font-bold">
                        {booking.child_half}
                    </p>
                    </div>

                    <div className="rounded-xl border p-5">
                    <div className="mb-3 flex items-center gap-2 text-red-600">
                        <CalendarDays size={18} />
                        <span className="text-sm font-medium">
                        Booking Date
                        </span>
                    </div>

                    <p className="text-lg font-semibold">
                        {new Date(
                        booking.created_at
                        ).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        })}
                    </p>
                    </div>

                    <div className="rounded-xl border p-5">
                    <div className="mb-3 flex items-center gap-2 text-indigo-600">
                        <CalendarDays size={18} />
                        <span className="text-sm font-medium">
                        Travel Date
                        </span>
                    </div>

                    <p className="text-lg font-semibold">
                        {new Date(
                        booking.travel_date
                        ).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        })}
                    </p>
                    </div>

                </div>

                <div className="mt-8 rounded-xl border bg-gray-50 p-6">

                    <h4 className="mb-3 text-lg font-semibold">
                    Notes
                    </h4>

                    {booking.notes ? (
                    <p className="max-w-4xl leading-8 text-gray-600">
                        {booking.notes}
                    </p>
                    ) : (
                    <p className="italic text-gray-400">
                        No notes added.
                    </p>
                    )}

                </div>

            </div> 
            {/* Package Description */} 
            {packageData?.description && ( 
                <div className="rounded-2xl border bg-white p-8 shadow-sm">
                    <h3 className="mb-4 text-2xl font-bold"> Package Description </h3> 
                    <p className="max-w-4xl leading-8 text-gray-600">
                         {packageData.description} 
                    </p> 
                </div>
             )}

             <div className="rounded-xl border bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold">
            Review
        </h2>

        {booking.status !== "completed" ? (
            <p className="text-sm text-gray-500">
            Reviews can be submitted after your trip is completed.
            </p>
        ) : review ? (
            <div className="space-y-2">
            <p className="font-medium text-green-600">
                Review Submitted
            </p>

            <p className="text-sm text-gray-500">
                Status: {review.status}
            </p>
            </div>
        ) : (
            <Link
            href={`/account/bookings/${booking.id}/review`}
            className="inline-flex rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
            >
            ⭐ Write Review
            </Link>
        )}
        </div>

                   
        </div>

        
      </div>

    </div>
  );
}