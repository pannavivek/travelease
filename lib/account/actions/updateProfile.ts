"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";

type UpdateProfileInput = {
  name: string;
  phone: string;
  address: string;
};

export async function updateProfile({
  name,
  phone,
  address,
}: UpdateProfileInput) {
  const user = await requireUser();
  const supabase = await createClient();

  const { error } = await supabase
    .from("profiles")
    .update({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
    })
    .eq("id", user.id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/account/profile");

  return {
    success: true,
    message: "Profile updated successfully.",
  };
}