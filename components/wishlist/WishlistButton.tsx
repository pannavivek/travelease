"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { toast } from "sonner";

import { toggleWishlist } from "@/lib/wishlist/actions/toggleWishlist";

type WishlistButtonProps = {
  packageId: string;
  initialWishlisted: boolean;
};

export default function WishlistButton({
  packageId,
  initialWishlisted,
}: WishlistButtonProps) {
  const router = useRouter();

  const [wishlisted, setWishlisted] = useState(initialWishlisted);
  const [isPending, startTransition] = useTransition();

  const handleToggle = () => {
    const previous = wishlisted;
    const next = !previous;

    // Optimistic UI
    setWishlisted(next);

    startTransition(async () => {
      try {
        await toggleWishlist(packageId);

        toast.success(
          next ? "Added to wishlist." : "Removed from wishlist."
        );

        router.refresh();
      } catch (error) {
        // Roll back optimistic update
        setWishlisted(previous);

        toast.error(
          error instanceof Error
            ? error.message
            : "Something went wrong."
        );
      }
    });
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={isPending}
      aria-label={
        wishlisted ? "Remove from wishlist" : "Add to wishlist"
      }
      aria-pressed={wishlisted}
      className="inline-flex items-center justify-center rounded-full p-2 transition hover:bg-gray-100 disabled:pointer-events-none disabled:opacity-50"
    >
      <Heart
        className={`h-5 w-5 transition-colors ${
          wishlisted
            ? "fill-red-500 text-red-500"
            : "text-gray-500 hover:text-red-500"
        }`}
      />
    </button>
  );
}