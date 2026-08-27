import { createClient } from "@/lib/supabase/server";
import { Package } from "@/types/package";

export async function getPackageById(
  id: string
): Promise<Package | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return data as Package;
}