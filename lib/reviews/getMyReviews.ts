import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";

import type { Review } from "@/types/review";

export async function getMyReviews() {
  const user = await requireUser();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("reviews")
    .select(`
      *,
      package:packages(
        id,
        title,
        slug,
        image
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  return data as (Review & {
    package: {
      id: string;
      title: string;
      slug: string;
      image: string | null;
    } | null;
  })[];
}