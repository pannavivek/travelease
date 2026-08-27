"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type CreateBookingInput = {
  packageId: string;
  travelDate: string;
  adults: number;
  childFree: number;
  childHalf: number;
  notes?: string;
};

export async function createBooking(data: CreateBookingInput) {
  const supabase = await createClient();

  // Login Required
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      success: false,
      requiresLogin: true,
    };
  }

  // Validation
  if (!data.travelDate) {
    throw new Error("Please select travel date.");
  }

  if (data.adults < 1) {
    throw new Error("At least one adult is required.");
  }

  // Package Price
  const { data: packageData, error: packageError } = await supabase
    .from("packages")
    .select("price")
    .eq("id", data.packageId)
    .single();

  if (packageError || !packageData) {
    throw new Error("Package not found.");
  }

  const price = Number(packageData.price);

  // Server Side Price Calculation
  const adultPrice = data.adults * price;

  const childHalfPrice = data.childHalf * (price * 0.5);

  const totalPrice = adultPrice + childHalfPrice;

  const { error } = await supabase.from("bookings").insert({
    user_id: user.id,

    package_id: data.packageId,

    travel_date: data.travelDate,

    adults: data.adults,

    children: data.childFree + data.childHalf,

    child_free: data.childFree,

    child_half: data.childHalf,

    total_price: totalPrice,

    notes: data.notes,
  });

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/my-bookings");

  return {
    success: true,
    requiresLogin: false,
  };
}