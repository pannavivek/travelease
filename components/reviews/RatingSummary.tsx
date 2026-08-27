import StarRating from "@/components/common/StarRating";

type RatingSummaryProps = {
  average: number;
  total: number;
  breakdown: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
};

export default function RatingSummary({
  average,
  total,
  breakdown,
}: RatingSummaryProps) {
  const ratings = [5, 4, 3, 2, 1];

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="grid gap-8 md:grid-cols-[220px_1fr]">
        {/* Average Rating */}
        <div className="text-center">
          <p className="text-5xl font-bold text-blue-600">
            {average.toFixed(1)}
          </p>

          <div className="mt-3 flex justify-center">
            <StarRating
              rating={Math.round(average)}
              readonly
            />
          </div>

          <p className="mt-2 text-sm text-gray-500">
            {total} {total === 1 ? "Review" : "Reviews"}
          </p>
        </div>

        {/* Rating Breakdown */}
        <div className="space-y-3">
          {ratings.map((star) => {
            const count =
              breakdown[star as keyof typeof breakdown];

            const percentage =
              total === 0
                ? 0
                : (count / total) * 100;

            return (
              <div
                key={star}
                className="flex items-center gap-3"
              >
                <span className="w-8 text-sm font-medium">
                  {star}★
                </span>

                <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-yellow-400 transition-all"
                    style={{
                      width: `${percentage}%`,
                    }}
                  />
                </div>

                <span className="w-8 text-right text-sm text-gray-600">
                  {count}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}