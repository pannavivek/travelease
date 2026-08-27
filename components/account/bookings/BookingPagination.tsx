"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSearchParams } from "next/navigation";

type Props = {
  currentPage: number;
  totalPages: number;
};

export default function BookingPagination({
  currentPage,
  totalPages,
}: Props) {
  const searchParams = useSearchParams();

  function createPageLink(page: number) {
    const params = new URLSearchParams(
      searchParams.toString()
    );

    params.set("page", page.toString());

    return `/account/bookings?${params.toString()}`;
  }

  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-3 pt-6">

      {/* Previous */}
      <Link
        href={createPageLink(currentPage - 1)}
        className={`flex items-center gap-2 rounded-lg border px-4 py-2 transition ${
          currentPage === 1
            ? "pointer-events-none opacity-50"
            : "hover:bg-gray-100"
        }`}
      >
        <ChevronLeft size={18} />
        Previous
      </Link>

      {/* Page Number */}
      <span className="rounded-lg border bg-white px-4 py-2 font-medium">
        Page {currentPage} of {totalPages}
      </span>

      {/* Next */}
      <Link
        href={createPageLink(currentPage + 1)}
        className={`flex items-center gap-2 rounded-lg border px-4 py-2 transition ${
          currentPage === totalPages
            ? "pointer-events-none opacity-50"
            : "hover:bg-gray-100"
        }`}
      >
        Next
        <ChevronRight size={18} />
      </Link>

    </div>
  );
}