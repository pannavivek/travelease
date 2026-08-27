"use client";

import { useTransition } from "react";
import { ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { toggleHelpful } from "@/lib/reviews/actions/toggleHelpful";

type HelpfulButtonProps = {
  reviewId: string;
  count: number;
  isHelpful: boolean;
};

export default function HelpfulButton({
  reviewId,
  count,
  isHelpful,
}: HelpfulButtonProps) {
  const router = useRouter();

  const [isPending, startTransition] =
    useTransition();

  function handleClick() {
    startTransition(async () => {
      try {
        await toggleHelpful(reviewId);

        toast.success(
          isHelpful
            ? "Helpful vote removed."
            : "Marked as helpful."
        );

        router.refresh();
      } catch (error) {
        const message =
          error instanceof Error
            ? error.message
            : "Something went wrong.";

        // User not logged in
        if (
          message.toLowerCase().includes("login") ||
          message.toLowerCase().includes("unauthorized") ||
          message.toLowerCase().includes("not authenticated")
        ) {
          toast.error(
            "Please login to mark reviews as helpful."
          );

          setTimeout(() => {
            router.push("/login");
          }, 1000);

          return;
        }

        toast.error(message);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isPending}
      className={`mt-4 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition disabled:cursor-not-allowed disabled:opacity-50 ${
        isHelpful
          ? "border-blue-600 bg-blue-50 text-blue-600"
          : "hover:bg-gray-100"
      }`}
    >
      <ThumbsUp size={16} />

      <span>
        {isPending
          ? "Updating..."
          : `Helpful (${count})`}
      </span>
    </button>
  );
}