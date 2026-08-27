"use client";

import { Star } from "lucide-react";

type StarRatingProps = {
  rating: number;
  onChange?: (rating: number) => void;
  readonly?: boolean;
  size?: number;
};

export default function StarRating({
  rating,
  onChange,
  readonly = false,
  size = 24,
}: StarRatingProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((value) => {
        const filled = value <= rating;

        return (
          <button
            key={value}
            type="button"
            disabled={readonly}
            onClick={() => onChange?.(value)}
            className={
              readonly
                ? "cursor-default"
                : "cursor-pointer transition-transform hover:scale-110"
            }
          >
            <Star
              size={size}
              className={
                filled
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-300"
              }
            />
          </button>
        );
      })}
    </div>
  );
}