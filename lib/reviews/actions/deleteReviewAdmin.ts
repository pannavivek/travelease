"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/auth/requireAdmin";
import { adminClient } from "@/lib/supabase/admin";

export async function deleteReviewAdmin(
  reviewId: string
) {
  await requireAdmin();

  const { error } = await adminClient
    .from("reviews")
    .delete()
    .eq("id", reviewId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard/reviews");
  revalidatePath("/account/reviews");
}