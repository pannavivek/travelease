import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold">
        Review Not Found
      </h1>

      <p className="mt-4 text-gray-500">
        The review you are looking for does not exist.
      </p>

      <Link
        href="/dashboard/reviews"
        className="mt-8 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
      >
        Back to Reviews
      </Link>
    </div>
  );
}