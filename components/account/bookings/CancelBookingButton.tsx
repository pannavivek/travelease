"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { cancelBooking } from "@/lib/bookings/actions/cancelBooking";

type Props = {
  bookingId: string;
  status: string;
};

export default function CancelBookingButton({
  bookingId,
  status,
}: Props) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  if (status === "completed" || status === "cancelled") {
    return null;
  }

  const handleCancel = () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    startTransition(async () => {
      try {
        await cancelBooking(bookingId);

        toast.success("Booking cancelled successfully.");

        router.refresh();
      } catch (error) {
        console.error(error);

        toast.error("Failed to cancel booking.");
      }
    });
  };

  return (
    <button
      onClick={handleCancel}
      disabled={isPending}
      className="
        w-full
        rounded-xl
        border
        border-red-500
        bg-red-500
        px-5
        py-3
        font-semibold
        text-white
        transition-all
        duration-200
        hover:bg-red-600
        hover:shadow-md
        disabled:cursor-not-allowed
        disabled:opacity-50
        "
        >
      {isPending ? "Cancelling..." : "Cancel Booking"}
    </button>
  );
}