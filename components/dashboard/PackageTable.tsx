"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import DeletePackageButton from "./DeletePackageButton";
import PackageSearch from "./PackageSearch";

import { Package } from "@/types/package";

type PackageTableProps = {
  packages: Package[];
};

const ITEMS_PER_PAGE = 10;

export default function PackageTable({
  packages,
}: PackageTableProps) {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

    const filteredPackages = useMemo(() => {
    return packages.filter((pkg) => {
      const keyword = search.toLowerCase();

      return (
        pkg.title.toLowerCase().includes(keyword) ||
        pkg.location.toLowerCase().includes(keyword) ||
        pkg.slug.toLowerCase().includes(keyword)
      );
    });
  }, [packages, search]);

  const totalPages = Math.ceil(
    filteredPackages.length / ITEMS_PER_PAGE
  );
  const pageNumbers = Array.from(
  { length: totalPages },
  (_, index) => index + 1
);
  const paginatedPackages = filteredPackages.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="space-y-6">

      <PackageSearch
        value={search}
        onChange={(value) => {
          setSearch(value);
          setCurrentPage(1);
        }}
      />
      <div className="overflow-hidden rounded-lg border">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-3 text-left">Image</th>
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left">Location</th>
              <th className="px-4 py-3 text-left">Duration</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-center">Featured</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedPackages.map((pkg) => (
              <tr key={pkg.id} className="border-t">
                <td className="px-4 py-3">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    width={96}
                    height={64}
                    className="rounded object-cover"
                  />
                </td>

                <td className="px-4 py-3">{pkg.title}</td>

                <td className="px-4 py-3">{pkg.location}</td>

                <td className="px-4 py-3">{pkg.duration}</td>

                <td className="px-4 py-3">
                  ₹ {pkg.price.toLocaleString()}
                </td>

                <td className="px-4 py-3 text-center">
                  {pkg.is_featured ? "⭐" : "-"}
                </td>

                <td className="px-4 py-3">
                  <div className="flex justify-center gap-2">
                    <Link
                      href={`/dashboard/packages/${pkg.id}/edit`}
                      className="rounded bg-yellow-500 px-3 py-1 text-sm text-white hover:bg-yellow-600"
                    >
                      Edit
                    </Link>

                    <DeletePackageButton id={pkg.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      
          {filteredPackages.length === 0 && (
            <p className="py-8 text-center text-gray-500">
              No packages found.
            </p>
          )}

      </div>
      <div className="flex items-center justify-between">

          <div className="mt-6 flex items-center justify-center gap-2">

            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="rounded border px-4 py-2 disabled:opacity-50"
            >
              Previous
            </button>

            {pageNumbers.map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`rounded px-4 py-2 border transition ${
                  currentPage === page
                    ? "bg-blue-600 text-white"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="rounded border px-4 py-2 disabled:opacity-50"
            >
              Next
            </button>

          </div>

      </div>
    </div>
  );
}
