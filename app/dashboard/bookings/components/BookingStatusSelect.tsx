"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { updateBookingStatus } from "@/lib/bookings/actions/updateBookingStatus";
import type { BookingStatus } from "@/types/booking";

type BookingStatusSelectProps = {
  bookingId: string;
  status: BookingStatus;
};

export default function BookingStatusSelect({
  bookingId,
  status,
}: BookingStatusSelectProps) {
  const [isPending, startTransition] = useTransition();

  function handleChange(status: BookingStatus) {
    startTransition(async () => {
      try {
        await updateBookingStatus({
          bookingId,
          status,
        });

        toast.success("Booking status updated successfully.");
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      }
    });
  }

  return (
    <select
      value={status}
      disabled={isPending}
      onChange={(e) =>
        handleChange(e.target.value as BookingStatus)
      }
      className="rounded-md border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
    >
      <option value="pending">🟡 Pending</option>
      <option value="confirmed">🟢 Confirmed</option>
      <option value="completed">🔵 Completed</option>
      <option value="cancelled">🔴 Cancelled</option>
    </select>
  );
}