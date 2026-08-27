"use client";

import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  search?: string;
};

export default function Pagination({
  currentPage,
  totalPages,
  search = "",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center gap-2">

      {Array.from(
        { length: totalPages },
        (_, i) => i + 1
      ).map((page) => (
        <Link
          key={page}
          href={`/my-bookings?page=${page}${
            search
              ? `&search=${encodeURIComponent(search)}`
              : ""
          }`}
          className={`rounded-lg px-4 py-2 border
          ${
            currentPage === page
              ? "bg-blue-600 text-white"
              : "bg-white"
          }`}
        >
          {page}
        </Link>
      ))}
    </div>
  );
}