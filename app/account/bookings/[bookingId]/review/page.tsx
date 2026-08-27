import { notFound, redirect } from "next/navigation";

import { getBookingById } from "@/lib/bookings/getBookingById";
import { getReviewByBooking } from "@/lib/reviews/getReviewByBooking";
import ReviewForm from "@/components/reviews/ReviewForm";


type ReviewPageProps = {
  params: Promise<{
    bookingId: string;
  }>;
};

export default async function ReviewPage({
  params,
}: ReviewPageProps) {
  const { bookingId } = await params;

  const booking = await getBookingById(bookingId);

if (!booking) {
  notFound();
}

if (!booking.package) {
  notFound();
}

if (booking.status !== "completed") {
  redirect(`/account/bookings/${bookingId}`);
}

const existingReview = await getReviewByBooking(bookingId);

if (existingReview) {
  redirect("/account/reviews");
}

return (
  <div className="mx-auto max-w-3xl space-y-6">
    <div>
      <h1 className="text-3xl font-bold">
        Write Review
      </h1>

      <p className="mt-2 text-gray-500">
        Share your experience about this trip.
      </p>
    </div>

    <ReviewForm
      bookingId={booking.id}
      packageId={booking.package.id}
    />
  </div>
);
}