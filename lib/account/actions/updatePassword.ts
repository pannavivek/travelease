"use server";

import { createClient } from "@/lib/supabase/server";

export async function updatePassword(formData: FormData) {
  const supabase = await createClient();

  const password = formData.get("password")?.toString() ?? "";
  const confirmPassword =
    formData.get("confirmPassword")?.toString() ?? "";

  if (password.length < 6) {
    throw new Error(
      "Password must be at least 6 characters."
    );
  }

  if (password !== confirmPassword) {
    throw new Error("Passwords do not match.");
  }

  const { error } = await supabase.auth.updateUser({
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return {
    success: true,
  };
}