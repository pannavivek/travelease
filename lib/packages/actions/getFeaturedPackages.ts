import { createClient } from "@/lib/supabase/server";
import { Package } from "@/types/package";

export async function getFeaturedPackages(
  limit = 6
): Promise<Package[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Package[];
}