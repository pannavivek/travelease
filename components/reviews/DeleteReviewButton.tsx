"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { deleteReview } from "@/lib/reviews/actions/deleteReview";

type DeleteReviewButtonProps = {
  reviewId: string;
};

export default function DeleteReviewButton({
  reviewId,
}: DeleteReviewButtonProps) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    startTransition(async () => {
      try {
        await deleteReview(reviewId);

        toast.success("Review deleted successfully.");
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to delete review."
        );
      }
    });
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:opacity-50"
    >
      {isPending ? "Deleting..." : "Delete"}
    </button>
  );
}