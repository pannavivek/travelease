import { requireAdmin } from "@/lib/auth/requireAdmin";
import { adminClient } from "@/lib/supabase/admin";

import type { ReviewStatus } from "@/types/review";

type GetReviewsOptions = {
  search?: string;
  status?: ReviewStatus | "all";
};

export async function getReviews({
  search = "",
  status = "all",
}: GetReviewsOptions = {}) {
  await requireAdmin();

  const { data: reviews, error } = await adminClient
    .from("reviews")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  const { data: profiles } = await adminClient
    .from("profiles")
    .select("id, name");

  const { data: packages } = await adminClient
    .from("packages")
    .select("id, title, slug");

  let result =
    reviews?.map((review) => ({
      ...review,

      profile:
        profiles?.find(
          (profile) => profile.id === review.user_id
        ) ?? null,

      package:
        packages?.find(
          (pkg) => pkg.id === review.package_id
        ) ?? null,
    })) ?? [];

  if (status !== "all") {
    result = result.filter(
      (review) => review.status === status
    );
  }

  if (search.trim()) {
    const keyword = search.toLowerCase();

    result = result.filter((review) => {
      const customer =
        review.profile?.name?.toLowerCase() ?? "";

      const packageName =
        review.package?.title?.toLowerCase() ?? "";

      const reviewText =
        review.review?.toLowerCase() ?? "";

      return (
        customer.includes(keyword) ||
        packageName.includes(keyword) ||
        reviewText.includes(keyword)
      );
    });
  }

  return result;
}