"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth/requireUser";

export async function uploadAvatar(formData: FormData) {
  const user = await requireUser();
  const supabase = await createClient();

    const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    ];


    const file = formData.get("avatar");

    if (!(file instanceof File) || file.size === 0) {
        throw new Error("Please select an image.");
    }



  // Allow only images
     if (!allowedTypes.includes(file.type)) {
        throw new Error(
            "Only JPG, PNG and WEBP images are allowed."
        );
    }

  // Max 2 MB
    if (file.size > 2 * 1024 * 1024) {
        throw new Error(
            "Image must be smaller than 2 MB."
        );
    }

    const extension = file.type.split("/")[1] || "webp";

    const fileName = `${user.id}/avatar.${extension}`;

    const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(fileName, file, {
        upsert: true,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const {
    data: { publicUrl },
  } = supabase.storage
    .from("avatars")
    .getPublicUrl(fileName);

  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      avatar: publicUrl,
    })
    .eq("id", user.id);

  if (updateError) {
    throw new Error(updateError.message);
  }

    revalidatePath("/account");
    revalidatePath("/account/profile");

  return {
    success: true,
    avatar: publicUrl,
  };
}