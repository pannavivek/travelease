"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { approveReview } from "@/lib/reviews/actions/approveReview";

type Props = {
  reviewId: string;
};

export default function ApproveReviewButton({
  reviewId,
}: Props) {
  const [isPending, startTransition] =
    useTransition();

  function handleApprove() {
    startTransition(async () => {
      try {
        await approveReview(reviewId);

        toast.success(
          "Review approved successfully."
        );
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to approve review."
        );
      }
    });
  }

  return (
    <button
      onClick={handleApprove}
      disabled={isPending}
      className="rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-green-700 disabled:opacity-50"
    >
      {isPending
        ? "Approving..."
        : "Approve"}
    </button>
  );
}