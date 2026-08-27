"use server";

import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export async function deletePackage(id: string) {
  await requireAdmin();
  const supabase = await createClient();

  // Get image path first
  const { data: pkg, error: fetchError } = await supabase
    .from("packages")
    .select("image")
    .eq("id", id)
    .single();

  if (fetchError) {
    throw new Error(fetchError.message);
  }

  // Delete image from Storage
  if (pkg?.image) {
    try {
      const imageUrl = new URL(pkg.image);

      const filePath = imageUrl.pathname.split("/object/public/package-images/")[1];

      if (filePath) {
        await supabase.storage
          .from("package-images")
          .remove([filePath]);
      }
    } catch {
      console.warn("Could not delete image from storage.");
    }
  }

  // Delete database record
  const { error } = await supabase
    .from("packages")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return true;
}