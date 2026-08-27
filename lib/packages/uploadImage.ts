import { createClient } from "@/lib/supabase/client";

export async function uploadImage(file: File): Promise<string> {
  const supabase = createClient();

  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}.${fileExt}`;
  const filePath = `packages/${fileName}`;

  const { error } = await supabase.storage
    .from("package-images")
    .upload(filePath, file);

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage
    .from("package-images")
    .getPublicUrl(filePath);

  return data.publicUrl;
}