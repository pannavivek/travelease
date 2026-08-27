import { createClient } from "@/lib/supabase/server";

export type PackageRating = {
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

export async function getPackageRating(
  packageId: string
): Promise<PackageRating> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("reviews")
    .select("rating")
    .eq("package_id", packageId)
    .eq("status", "approved");

  if (error) {
    throw new Error(error.message);
  }

  const reviews = data ?? [];

  const breakdown: PackageRating["breakdown"] = {
    5: 0,
    4: 0,
    3: 0,
    2: 0,
    1: 0,
  };

  let totalRating = 0;

  for (const review of reviews) {
    totalRating += review.rating;

    if (review.rating >= 1 && review.rating <= 5) {
      breakdown[
        review.rating as keyof typeof breakdown
      ]++;
    }
  }

  const total = reviews.length;

  return {
    average:
      total === 0
        ? 0
        : Number((totalRating / total).toFixed(1)),
    total,
    breakdown,
  };
}