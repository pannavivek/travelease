"use server";

import { createClient } from "@/lib/supabase/server";
import { Package } from "@/types/package";
import { requireAdmin } from "@/lib/auth/requireAdmin";

type UpdatePackageInput = Omit<
  Package,
  "id" | "created_at" | "updated_at"
>;

export async function updatePackage(
  id: string,
  packageData: UpdatePackageInput
) {
  await requireAdmin();
  const supabase = await createClient();

  const { error } = await supabase
    .from("packages")
    .update({
      title: packageData.title,
      slug: packageData.slug,
      description: packageData.description,
      price: packageData.price,
      duration: packageData.duration,
      location: packageData.location,
      image: packageData.image,
      is_featured: packageData.is_featured,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  return true;
}