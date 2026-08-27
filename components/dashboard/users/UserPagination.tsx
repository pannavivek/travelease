"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

type Props = {
  currentPage: number;
  totalPages: number;
};

export default function UserPagination({
  currentPage,
  totalPages,
}: Props) {
  const searchParams = useSearchParams();

  if (totalPages <= 1) {
    return null;
  }

  const createPageLink = (page: number) => {
    const params = new URLSearchParams(searchParams);

    params.set("page", page.toString());

    return `/dashboard/users?${params.toString()}`;
  };

  return (
    <div className="flex items-center justify-between">
      <Link
        href={createPageLink(currentPage - 1)}
        className={`rounded-lg border px-4 py-2 ${
          currentPage === 1
            ? "pointer-events-none opacity-50"
            : "hover:bg-gray-100"
        }`}
      >
        Previous
      </Link>

      <span className="text-sm text-gray-600">
        Page {currentPage} of {totalPages}
      </span>

      <Link
        href={createPageLink(currentPage + 1)}
        className={`rounded-lg border px-4 py-2 ${
          currentPage === totalPages
            ? "pointer-events-none opacity-50"
            : "hover:bg-gray-100"
        }`}
      >
        Next
      </Link>
    </div>
  );
}