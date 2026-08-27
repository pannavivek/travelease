import { getPackageRating } from "@/lib/reviews/getPackageRating";
import {
  getPackageReviews,
  ReviewSort,
} from "@/lib/reviews/getPackageReviews";

import RatingSummary from "./RatingSummary";
import ReviewCard from "./ReviewCard";
import ReviewPagination from "./ReviewPagination";

type PackageReviewsProps = {
  packageId: string;
  sort?: ReviewSort;
  page?: number;
};

export default async function PackageReviews({
  packageId,
  sort = "newest",
  page = 1,
}: PackageReviewsProps) {
  const [rating, result] = await Promise.all([
    getPackageRating(packageId),
    getPackageReviews({
      packageId,
      sort,
      page,
    }),
  ]);

  const {
    reviews,
    totalPages,
    currentPage,
  } = result;

  return (
    <section className="mt-16 space-y-8">
      <div>
        <h2 className="text-3xl font-bold">
          Customer Reviews
        </h2>

        <p className="mt-2 text-gray-500">
          See what travelers are saying about this package.
        </p>
      </div>

      <RatingSummary
        average={rating.average}
        total={rating.total}
        breakdown={rating.breakdown}
      />

      {reviews.length === 0 ? (
        <div className="rounded-2xl border bg-white p-10 text-center">
          <p className="text-gray-500">
            No reviews yet. Be the first to share your experience!
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-6">
            {reviews.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                helpfulCount={review.helpful_count}
                isHelpful={review.is_helpful}
              />
            ))}
          </div>

          <ReviewPagination
            currentPage={currentPage}
            totalPages={totalPages}
            sort={sort}
          />
        </>
      )}
    </section>
  );
}