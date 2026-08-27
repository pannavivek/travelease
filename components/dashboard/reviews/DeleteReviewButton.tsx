"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { deleteReviewAdmin } from "@/lib/reviews/actions/deleteReviewAdmin";

type Props = {
  reviewId: string;
};

export default function DeleteReviewButton({
  reviewId,
}: Props) {
  const [isPending, startTransition] =
    useTransition();

  function handleDelete() {
    const confirmed = window.confirm(
      "Delete this review?"
    );

    if (!confirmed) return;

    startTransition(async () => {
      try {
        await deleteReviewAdmin(reviewId);

        toast.success(
          "Review deleted successfully."
        );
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
      className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:opacity-50"
    >
      {isPending
        ? "Deleting..."
        : "Delete"}
    </button>
  );
}