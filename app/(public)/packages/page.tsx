import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import PackagesGrid from "@/components/public/packages/PackagesGrid";
import { getPaginatedPackages } from "@/lib/packages/getPaginatedPackages";
import Pagination from "@/components/public/packages/Pagination";
import PackageSearch from "@/components/public/packages/PackageSearch";
import ReviewSort from "@/components/reviews/ReviewSort";


export const metadata: Metadata = {
  title: "Tour Packages | TravelEase",
  description:
    "Browse all travel packages available on TravelEase.",
};

type PackagesPageProps = {
  searchParams: Promise<{
    page?: string;
    search?: string;
  }>;
};

export default async function PackagesPage({
  searchParams,
}: PackagesPageProps) {
  const params = await searchParams;

const pageParam = Number(params.page);
const search = params.search ?? "";

const page =
  Number.isNaN(pageParam) || pageParam < 1
    ? 1
    : pageParam;

const {
  packages,
  total,
  totalPages,
  currentPage,
} = await getPaginatedPackages({
  page,
  limit: 6,
  search,
});

if (page > totalPages && totalPages > 0) {
  notFound();
}

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      {/* Breadcrumb */}
      <nav className="mb-6 flex items-center text-sm text-gray-500">
        <Link href="/" className="transition hover:text-blue-600">
          Home
        </Link>

        <ChevronRight className="mx-2 h-4 w-4" />

        <span className="font-medium text-gray-900">
          Packages
        </span>
      </nav>

      {/* Heading */}
      <div className="mb-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
          Explore
        </p>

        <h1 className="mt-2 text-4xl font-bold text-gray-900">
          Tour Packages
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-gray-600">
          Browse our complete collection of curated travel experiences and
          choose your next unforgettable journey.
        </p>

        <p className="mt-5 text-sm font-medium text-gray-500">
  {search.trim() ? (
    <>
      {total} result{total !== 1 ? "s" : ""} found for{" "}
      <span className="font-semibold text-blue-600">
        {search}
      </span>
    </>
  ) : (
    <>
      {total} Package{total !== 1 ? "s" : ""} Found
    </>
  )}
</p>
<ReviewSort />
        <PackageSearch />
      </div>

      {packages.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 py-20 text-center">
          <h2 className="text-2xl font-semibold text-gray-900">
            {search
              ? "No Matching Packages"
              : "No Packages Found"}
          </h2>

          <p className="mt-3 text-gray-600">
            {search
              ? `No packages matched "${search}". Try another search.`
              : "We're working on adding exciting travel packages. Please check back soon."}
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Back to Home
          </Link>
        </div>
      ) : (
        <>
          <PackagesGrid packages={packages} />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            search={search}
          />
        </>
      )}
    </section>
  );
}