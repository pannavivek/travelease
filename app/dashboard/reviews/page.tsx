import { getReviews } from "@/lib/reviews/getReviews";

import ReviewFilters from "@/components/dashboard/reviews/ReviewFilters";
import ReviewTable from "@/components/dashboard/reviews/ReviewTable";

type ReviewsPageProps = {
  searchParams: Promise<{
    search?: string;
    status?: "all" | "pending" | "approved";
  }>;
};
export default async function ReviewsPage({
  searchParams,
}: ReviewsPageProps) {
  const params = await searchParams;

  const reviews = await getReviews({
    search: params.search,
    status: params.status,
  });

  return (
  <div className="space-y-8">
    <div>
      <h1 className="text-4xl font-bold">
        Reviews
      </h1>

      <p className="mt-2 text-gray-500">
        Manage customer reviews.
      </p>
    </div>

    <ReviewFilters />

    <ReviewTable reviews={reviews} />
  </div>
);
}