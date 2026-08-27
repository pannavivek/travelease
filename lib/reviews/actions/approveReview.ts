"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/auth/requireAdmin";
import { adminClient } from "@/lib/supabase/admin";

export async function approveReview(
  reviewId: string
) {
  await requireAdmin();

  const { error } = await adminClient
    .from("reviews")
    .update({
      status: "approved",
      updated_at: new Date().toISOString(),
    })
    .eq("id", reviewId);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/dashboard/reviews");
  revalidatePath("/account/reviews");
}