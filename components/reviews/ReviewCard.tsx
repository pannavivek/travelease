import StarRating from "@/components/common/StarRating";
import HelpfulButton from "./HelpfulButton";

type ReviewCardProps = {
  review: {
    id: string;
    rating: number;
    review: string;
    created_at: string;

    profiles: {
      name: string;
    } | null;
  };

  helpfulCount: number;
  isHelpful: boolean;
};

export default function ReviewCard({
  review,
  helpfulCount,
  isHelpful,
}: ReviewCardProps) {
  return (
    <article className="rounded-2xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-gray-900">
            {review.profiles?.name ?? "Anonymous"}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {new Date(review.created_at).toLocaleDateString()}
          </p>
        </div>

        <StarRating
          rating={review.rating}
          readonly
        />
      </div>

      {/* Review */}
      <p className="mt-4 whitespace-pre-wrap leading-7 text-gray-700">
        {review.review}
      </p>

      <div className="mt-4">
        <HelpfulButton
          reviewId={review.id}
          count={helpfulCount}
          isHelpful={isHelpful}
        />
      </div>
    </article>
  );
}