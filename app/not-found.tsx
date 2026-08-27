import Link from "next/link";
import { Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6 py-16">
      <div className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
          404 Error
        </p>

        <h1 className="mt-4 text-5xl font-bold text-gray-900">
          Page Not Found
        </h1>

        <p className="mt-6 text-lg leading-8 text-gray-600">
          Sorry, the page you are looking for doesnot exist or may have been
          moved. Lets help you find your next adventure.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            <Home className="h-5 w-5" />
            Back to Home
          </Link>

          <Link
            href="/packages"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-100"
          >
            <Compass className="h-5 w-5" />
            Browse Packages
          </Link>
        </div>
      </div>
    </main>
  );
}