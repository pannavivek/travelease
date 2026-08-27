import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  search?: string;
  status?: string;
};

export default function Pagination({
  currentPage,
  totalPages,
  search = "",
  status = "all",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const createLink = (page: number) => {
    const params = new URLSearchParams();

    params.set("page", page.toString());

    if (search) {
      params.set("search", search);
    }

    if (status !== "all") {
      params.set("status", status);
    }

    return `/dashboard/bookings?${params.toString()}`;
  };

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  );

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
      {/* Previous */}
      <Link
        href={createLink(Math.max(currentPage - 1, 1))}
        className={`rounded-md border px-4 py-2 text-sm transition ${
          currentPage === 1
            ? "pointer-events-none opacity-50"
            : "hover:bg-gray-100"
        }`}
      >
        Previous
      </Link>

      {/* Page Numbers */}
      {pages.map((page) => (
        <Link
          key={page}
          href={createLink(page)}
          className={`rounded-md border px-4 py-2 text-sm transition ${
            page === currentPage
              ? "bg-black text-white"
              : "hover:bg-gray-100"
          }`}
        >
          {page}
        </Link>
      ))}

      {/* Next */}
      <Link
        href={createLink(
          Math.min(currentPage + 1, totalPages)
        )}
        className={`rounded-md border px-4 py-2 text-sm transition ${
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