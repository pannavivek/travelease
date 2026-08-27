import { notFound } from "next/navigation";

import ReviewForm from "@/components/reviews/ReviewForm";
import { getReviewById } from "@/lib/reviews/getReviewById";

type EditReviewPageProps = {
  params: Promise<{
    reviewId: string;
  }>;
};

export default async function EditReviewPage({
  params,
}: EditReviewPageProps) {
  const { reviewId } = await params;

  const review = await getReviewById(reviewId);

  if (!review) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold">
        Edit Review
      </h1>

      <p className="mt-2 text-gray-600">
        Update your review for this trip.
      </p>

      <ReviewForm
        mode="edit"
        reviewId={review.id}
        bookingId={review.booking_id}
        packageId={review.package_id}
        initialRating={review.rating}
        initialReview={review.review}
      />
    </div>
  );
}