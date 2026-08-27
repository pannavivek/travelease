import Link from "next/link";

type ReviewPaginationProps = {
  currentPage: number;
  totalPages: number;
  sort: string;
};

export default function ReviewPagination({
  currentPage,
  totalPages,
  sort,
}: ReviewPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="mt-8 flex items-center justify-center gap-3">
      {currentPage > 1 && (
        <Link
          href={`?page=${currentPage - 1}&sort=${sort}`}
          className="rounded-lg border px-4 py-2 transition hover:bg-gray-100"
        >
          ← Previous
        </Link>
      )}

      <span className="text-sm text-gray-600">
        Page {currentPage} of {totalPages}
      </span>

      {currentPage < totalPages && (
        <Link
          href={`?page=${currentPage + 1}&sort=${sort}`}
          className="rounded-lg border px-4 py-2 transition hover:bg-gray-100"
        >
          Next →
        </Link>
      )}
    </div>
  );
}