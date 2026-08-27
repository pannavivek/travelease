import { createClient } from "@/lib/supabase/server";
import { Package } from "@/types/package";

export async function getPackageBySlug(
  slug: string
): Promise<Package | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data as Package | null;
}