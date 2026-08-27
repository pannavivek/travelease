import Link from "next/link";

import ReviewStatusBadge from "./ReviewStatusBadge";
import ApproveReviewButton from "./ApproveReviewButton";
import DeleteReviewButton from "./DeleteReviewButton";



type ReviewTableProps = {
  reviews: Array<{
    id: string;
    rating: number;
    review: string;
    status: "pending" | "approved";
    created_at: string;

    profile: {
      id: string;
      name: string;
    } | null;

    package: {
      id: string;
      title: string;
      slug: string;
    } | null;
  }>;
};

export default function ReviewTable({
  reviews,
}: ReviewTableProps) {
  if (reviews.length === 0) {
    return (
      <div className="rounded-xl border bg-white p-10 text-center">
        <p className="text-gray-500">
          No reviews found.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border bg-white">
      <table className="min-w-full">
        <thead className="border-b bg-gray-50">
          <tr>
            <th className="px-4 py-3 text-left">Customer</th>
            <th className="px-4 py-3 text-left">Package</th>
            <th className="px-4 py-3 text-left">Rating</th>
            <th className="px-4 py-3 text-left">Review</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Date</th>
            <th className="px-4 py-3 text-center">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {reviews.map((review) => (
            <tr
              key={review.id}
              className="border-b last:border-none"
            >
              <td className="px-4 py-4">
                {review.profile?.name ?? "-"}
              </td>

              <td className="px-4 py-4">
                {review.package?.title ?? "-"}
              </td>

              <td className="px-4 py-4">
                ⭐ {review.rating}/5
              </td>

              <td className="max-w-xs px-4 py-4">
                <Link
                  href={`/dashboard/reviews/${review.id}`}
                  className="line-clamp-2 text-sm text-blue-600 hover:underline"
                >
                  {review.review}
                </Link>
              </td>

              <td className="px-4 py-4">
                <ReviewStatusBadge
                  status={review.status}
                />
              </td>

              <td className="px-4 py-4">
                {new Date(
                  review.created_at
                ).toLocaleDateString()}
              </td>

              <td className="px-4 py-4">
                <div className="flex justify-center gap-2">
                  {review.status === "pending" && (
                    <ApproveReviewButton
                      reviewId={review.id}
                    />
                  )}

                  <DeleteReviewButton
                    reviewId={review.id}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}