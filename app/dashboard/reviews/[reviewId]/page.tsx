import Link from "next/link";
import { notFound } from "next/navigation";

import StarRating from "@/components/common/StarRating";
import ApproveReviewButton from "@/components/dashboard/reviews/ApproveReviewButton";
import DeleteReviewButton from "@/components/dashboard/reviews/DeleteReviewButton";
import ReviewStatusBadge from "@/components/dashboard/reviews/ReviewStatusBadge";

import { getReviewDetails } from "@/lib/reviews/getReviewDetails";

type ReviewDetailsPageProps = {
  params: Promise<{
    reviewId: string;
  }>;
};

export default async function ReviewDetailsPage({
  params,
}: ReviewDetailsPageProps) {
  const { reviewId } = await params;

  const review = await getReviewDetails(reviewId);

  if (!review) {
    notFound();
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            Review Details
          </h1>

          <p className="mt-2 text-gray-500">
            View and manage customer review.
          </p>
        </div>

        <Link
          href="/dashboard/reviews"
          className="rounded-lg border px-4 py-2 hover:bg-gray-50"
        >
          ← Back to Reviews
        </Link>
      </div>

      {/* Review */}
      <div className="rounded-xl border bg-white p-6">
        <div className="mb-6 flex items-center justify-between">
          <StarRating
            rating={review.rating}
            readonly
          />

          <ReviewStatusBadge
            status={review.status}
          />
        </div>

        <p className="whitespace-pre-wrap text-gray-700">
          {review.review}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Customer */}
        <div className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-semibold">
            Customer
          </h2>

          <div className="space-y-3 text-sm">
            <p>
              <strong>Name:</strong>{" "}
              {review.profile?.name ?? "-"}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {review.profile?.email ?? "-"}
            </p>

            <p>
              <strong>User ID:</strong>{" "}
              {review.profile?.id ?? "-"}
            </p>
          </div>
        </div>

        {/* Package */}
        <div className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-semibold">
            Package
          </h2>

          <div className="space-y-3 text-sm">
            <p>
              <strong>Title:</strong>{" "}
              {review.package?.title ?? "-"}
            </p>

            <p>
              <strong>Slug:</strong>{" "}
              {review.package?.slug ?? "-"}
            </p>

            {review.package && (
              <Link
                href={`/packages/${review.package.slug}`}
                target="_blank"
                className="text-blue-600 hover:underline"
              >
                View Package →
              </Link>
            )}
          </div>
        </div>

        {/* Booking */}
        <div className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-semibold">
            Booking
          </h2>

          <div className="space-y-3 text-sm">
            <p>
              <strong>Booking ID:</strong>{" "}
              {review.booking?.id ?? "-"}
            </p>

            <p>
              <strong>Travel Date:</strong>{" "}
              {review.booking?.travel_date ?? "-"}
            </p>

            <p>
              <strong>Total Price:</strong> ₹
              {review.booking?.total_price ?? 0}
            </p>
          </div>
        </div>

        {/* Review Info */}
        <div className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 text-xl font-semibold">
            Review Info
          </h2>

          <div className="space-y-3 text-sm">
            <p>
              <strong>Created:</strong>{" "}
              {new Date(
                review.created_at
              ).toLocaleString()}
            </p>

            <p>
              <strong>Updated:</strong>{" "}
              {new Date(
                review.updated_at
              ).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        {review.status === "pending" && (
          <ApproveReviewButton
            reviewId={review.id}
          />
        )}

        <DeleteReviewButton
          reviewId={review.id}
        />
      </div>
    </div>
  );
}