"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import StarRating from "@/components/common/StarRating";
import { createReview } from "@/lib/reviews/actions/createReview";
import { updateReview } from "@/lib/reviews/actions/updateReview";

type ReviewFormProps = {
  bookingId: string;
  packageId: string;

  mode?: "create" | "edit";

  reviewId?: string;

  initialRating?: number;
  initialReview?: string;
};

export default function ReviewForm({
  bookingId,
  packageId,
  mode = "create",
  reviewId,
  initialRating = 5,
  initialReview = "",
}: ReviewFormProps) {
  const [rating, setRating] = useState(initialRating);
  const [review, setReview] = useState(initialReview);
  const [isPending, startTransition] = useTransition();

  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!review.trim()) {
      toast.error("Please write your review.");
      return;
    }

    startTransition(async () => {
      try {
        if (mode === "edit") {
          await updateReview(
            reviewId!,
            rating,
            review
          );

          toast.success("Review updated successfully!");

          router.replace("/account/reviews");
          router.refresh();
        } else {
          await createReview({
            booking_id: bookingId,
            package_id: packageId,
            rating,
            review,
          });

          toast.success(
            "Review submitted. Waiting for admin approval."
          );

          router.replace("/account/reviews");
          router.refresh();
        }
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to submit review."
        );
      }
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-6 rounded-xl border bg-white p-6 shadow-sm"
    >
      <div>
        <label className="mb-2 block font-medium">
          Rating
        </label>

        <StarRating
          rating={rating}
          onChange={setRating}
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Review
        </label>

        <textarea
          rows={6}
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Share your travel experience..."
          className="w-full rounded-lg border p-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending
          ? mode === "edit"
            ? "Updating..."
            : "Submitting..."
          : mode === "edit"
            ? "Update Review"
            : "Submit Review"}
      </button>
    </form>
  );
}