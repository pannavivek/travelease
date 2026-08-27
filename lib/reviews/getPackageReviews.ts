import { createClient } from "@/lib/supabase/server";

export type ReviewSort =
  | "newest"
  | "oldest"
  | "highest"
  | "lowest";

type GetPackageReviewsOptions = {
  packageId: string;
  sort?: ReviewSort;
  page?: number;
  limit?: number;
};

export async function getPackageReviews({
  packageId,
  sort = "newest",
  page = 1,
  limit = 1,
}: GetPackageReviewsOptions) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  let query = supabase
    .from("reviews")
    .select(
      `
        id,
        rating,
        review,
        created_at,
        profiles (
          name
        ),
        review_helpful (
          user_id
        )
      `,
      {
        count: "exact",
      }
    )
    .eq("package_id", packageId)
    .eq("status", "approved");

  switch (sort) {
    case "oldest":
      query = query.order("created_at", {
        ascending: true,
      });
      break;

    case "highest":
      query = query
        .order("rating", {
          ascending: false,
        })
        .order("created_at", {
          ascending: false,
        });
      break;

    case "lowest":
      query = query
        .order("rating", {
          ascending: true,
        })
        .order("created_at", {
          ascending: false,
        });
      break;

    default:
      query = query.order("created_at", {
        ascending: false,
      });
  }

  const {
    data,
    error,
    count,
  } = await query.range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  const reviews =
    data?.map((review) => {
      const helpfulUsers =
        review.review_helpful ?? [];

      return {
        ...review,

        profiles: Array.isArray(review.profiles)
          ? review.profiles[0] ?? null
          : review.profiles,

        helpful_count:
          helpfulUsers.length,

        is_helpful: user
          ? helpfulUsers.some(
              (item) =>
                item.user_id === user.id
            )
          : false,
      };
    }) ?? [];

  const total = count ?? 0;

  const totalPages = Math.ceil(
    total / limit
  );

  return {
    reviews,
    total,
    totalPages,
    currentPage: page,
  };
}