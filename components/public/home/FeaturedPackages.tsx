import Link from "next/link";

import { getFeaturedPackages } from "@/lib/packages/actions/getFeaturedPackages";

import PackagesGrid from "../packages/PackagesGrid";

export default async function FeaturedPackages() {
  const packages = await getFeaturedPackages();

  if (packages.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="mb-12 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Featured Packages
          </p>

          <h2 className="mt-2 text-4xl font-bold text-gray-900">
            Popular Tour Packages
          </h2>

          <p className="mt-3 text-gray-600">
            Discover our hand-picked travel experiences.
          </p>
        </div>

        <Link
          href="/packages"
          className="hidden rounded-lg border px-5 py-3 font-medium transition hover:bg-gray-100 md:block"
        >
          View All
        </Link>
      </div>

      <PackagesGrid packages={packages} />

      <div className="mt-10 text-center md:hidden">
        <Link
          href="/packages"
          className="rounded-lg border px-5 py-3 font-medium transition hover:bg-gray-100"
        >
          View All Packages
        </Link>
      </div>
    </section>
  );
}