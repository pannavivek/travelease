import type { Metadata } from "next";

import { getGalleryPackages } from "@/lib/packages/actions/getGalleryPackages";

import GalleryCard from "@/components/public/gallery/GalleryCard";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Explore beautiful travel destinations with TravelEase.",
};

export default async function GalleryPage() {
  const packages = await getGalleryPackages();

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">
          Travel Gallery
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
          Explore beautiful destinations from our travel packages.
        </p>
      </div>

      {packages.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed p-12 text-center">
          <h2 className="text-2xl font-semibold">
            No Images Found
          </h2>

          <p className="mt-3 text-gray-600">
           We are adding beautiful travel destinations soon.
          </p>
        </div>
      ) : (
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((pkg) => (
            <GalleryCard
              key={pkg.id}
              packageItem={pkg}
            />
          ))}
        </div>
      )}
    </main>
  );
}