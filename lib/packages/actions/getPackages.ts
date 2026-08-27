import { createClient } from "@/lib/supabase/server";
import { Package } from "@/types/package";

export async function getPackages(): Promise<Package[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Package[];
}