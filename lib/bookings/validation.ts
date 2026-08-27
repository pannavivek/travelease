import { z } from "zod";

export const bookingSchema = z.object({
  packageId: z.uuid(),
  travelDate: z.string().min(1, "Travel date is required"),
  adults: z.number().min(1, "At least 1 adult is required"),
  children: z.number().min(0),
  notes: z.string().optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;