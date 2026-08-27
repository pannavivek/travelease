import Link from "next/link";
import BookingStatusBadge from "./BookingStatusBadge";
import { formatDate } from "@/lib/utils/formatDate";

type Package = {
  id: string;
  title: string;
  slug: string;
  image: string | null;
};

type Booking = {
  id: string;
  travel_date: string;
  status: string;
  total_price: number;
  package: Package | null;
};

type Props = {
  booking: Booking;
};

export default function BookingCard({ booking }: Props) {
  const packageData = booking.package;

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        
        {/* Left Side */}
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-gray-900">
            {packageData?.title ?? "Package"}
          </h3>

          <p className="text-sm text-gray-500">
            Travel Date: {formatDate(booking.travel_date)}
          </p>

          <BookingStatusBadge status={booking.status} />
        </div>

        {/* Right Side */}
        <div className="flex flex-col items-end gap-4">
          <p className="text-3xl font-bold text-gray-900">
            ₹{booking.total_price.toLocaleString("en-IN")}
          </p>

          <div className="flex flex-wrap justify-end gap-3">
            <Link
              href={`/packages/${packageData?.slug}`}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
            >
              View Package
            </Link>

            <Link
              href={`/account/bookings/${booking.id}`}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}