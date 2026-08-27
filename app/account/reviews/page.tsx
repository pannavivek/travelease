import Link from "next/link";

import { getMyReviews } from "@/lib/reviews/getMyReviews";
import StarRating from "@/components/common/StarRating";
import DeleteReviewButton from "@/components/reviews/DeleteReviewButton";

export default async function MyReviewsPage() {
  const reviews = await getMyReviews();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          My Reviews
        </h1>

        <p className="mt-2 text-gray-500">
          Manage your travel reviews.
        </p>
      </div>

      {reviews.length === 0 ? (
        <div className="rounded-xl border bg-white p-8 text-center">
          <p className="text-gray-500">
            You havenot written any reviews yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="rounded-xl border bg-white p-6"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-3">
                  <Link
                    href={`/packages/${review.package?.slug}`}
                    className="text-lg font-semibold hover:text-blue-600"
                  >
                    {review.package?.title}
                  </Link>

                  <StarRating
                    rating={review.rating}
                    readonly
                  />

                  <p className="text-gray-600">
                    {review.review}
                  </p>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-sm font-medium ${
                    review.status === "approved"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {review.status}
                </span>
                <div className="flex items-center gap-2">
                    {review.status === "pending" && (
  <Link
    href={`/account/reviews/${review.id}/edit`}
    className="rounded-lg border border-blue-200 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
  >
    Edit
  </Link>
)}
                    <DeleteReviewButton reviewId={review.id} />
                    </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}