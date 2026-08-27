import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Clock } from "lucide-react";
import { notFound } from "next/navigation";

import { getPackageBySlug } from "@/lib/packages/actions/getPackageBySlug";
import { getRelatedPackages } from "@/lib/packages/actions/getRelatedPackages";
import PackageCard from "@/components/public/packages/PackageCard";
import BookingForm from "./components/BookingForm";
import PackageReviews from "@/components/reviews/PackageReviews";
import ReviewSort from "@/components/reviews/ReviewSort";

type PackageDetailsPageProps = {
  params: Promise<{
    slug: string;
  }>;

  searchParams: Promise<{
    sort?: "newest" | "oldest" | "highest" | "lowest";
    page?: string;
  }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const travelPackage = await getPackageBySlug(slug);
  

  if (!travelPackage) {
    return {
      title: "Package Not Found",
      description: "The requested package could not be found.",
    };
  }

  const description =
    travelPackage.description.length > 160
      ? `${travelPackage.description.substring(0, 157)}...`
      : travelPackage.description;

  return {
    title: travelPackage.title,

    description,

    alternates: {
      canonical: `/packages/${travelPackage.slug}`,
    },

    openGraph: {
      title: travelPackage.title,
      description,
      images: [
        {
          url: travelPackage.image,
          width: 1200,
          height: 630,
          alt: travelPackage.title,
        },
      ],
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title: travelPackage.title,
      description,
      images: [travelPackage.image],
    },
  };
}

export default async function PackageDetailsPage({
  params,
  searchParams,
}: PackageDetailsPageProps) {
  const { slug } = await params;
  const { sort = "newest", page = "1"  } = await searchParams;

  const travelPackage = await getPackageBySlug(slug);

if (!travelPackage) {
  notFound();
}

const relatedPackages = await getRelatedPackages(
  travelPackage.id,
  3
);

  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Image */}
        <div className="overflow-hidden rounded-2xl">
          <Image
            src={travelPackage.image}
            alt={travelPackage.title}
            width={900}
            height={600}
            priority
            className="`h-[450px]` w-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-bold text-gray-900">
            {travelPackage.title}
          </h1>

          <div className="mt-6 flex flex-wrap gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span>{travelPackage.location}</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              <span>{travelPackage.duration}</span>
            </div>
          </div>

          <p className="mt-5 leading-8 text-gray-700">
            {travelPackage.description}
          </p>

          <div className="mt-5 rounded-2xl border bg-gray-50 p-3">
            <p className="text-sm font-medium uppercase tracking-wide text-gray-500">
              Starting From
            </p>

            <p className="mt-2 text-4xl font-bold text-blue-600">
              ₹ {travelPackage.price.toLocaleString("en-IN")}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Per Person
            </p>

          </div>

          <BookingForm
            packageId={travelPackage.id}
            price={travelPackage.price}
          />

            <div className="mt-6 rounded-2xl border p-6">
              <h2 className="text-lg font-semibold">
                Package Information
              </h2>

              <div className="mt-4 space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span>Destination</span>
                  <span className="font-medium">
                    {travelPackage.location}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Duration</span>
                  <span className="font-medium">
                    {travelPackage.duration}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Package Type</span>
                  <span className="font-medium">
                    Tour Package
                  </span>
                </div>
              </div>
            </div>

        </div>
      </div>
      {relatedPackages.length > 0 && (
        <section className="mt-20">
          <div className="border-t pt-12">
            <h2 className="text-3xl font-bold text-gray-900">
              You May Also Like
            </h2>

            <p className="mt-2 text-gray-600">
              Explore more amazing destinations.
            </p>

            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  packageItem={pkg}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <ReviewSort />
      <PackageReviews
        packageId={travelPackage.id}
        sort={sort}
        page={Number(page)}
      />
    </main>
  );
}