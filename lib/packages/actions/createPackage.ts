"use server";

import { createClient } from "@/lib/supabase/server";
import { CreatePackageInput } from "@/types/package";
import { requireAdmin } from "@/lib/auth/requireAdmin";

export async function createPackage(data: CreatePackageInput) {
  await requireAdmin();

  const supabase = await createClient();

  const { error } = await supabase
    .from("packages")
    .insert(data);

  if (error) {
    throw new Error(error.message);
  }
}