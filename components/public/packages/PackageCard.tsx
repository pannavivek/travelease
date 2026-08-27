import Image from "next/image";
import Link from "next/link";

import { MapPin, Clock, Star } from "lucide-react";

import { Package } from "@/types/package";
import WishlistButton from "@/components/wishlist/WishlistButton";

type PackageCardProps = {
  packageItem: Package;
  initialWishlisted: boolean;
};

export default function PackageCard({
  packageItem,
  initialWishlisted,
}: PackageCardProps) {
  return (
    <article className="overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-64">
        <Image
          src={packageItem.image}
          alt={packageItem.title}
          fill
          className="object-cover"
        />

        {/* Featured Badge */}
        {packageItem.is_featured && (
          <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-yellow-400 px-3 py-1 text-xs font-semibold text-white">
            <Star className="h-4 w-4 fill-current" />
            Featured
          </div>
        )}

        {/* Wishlist Button */}
        <div className="absolute right-4 top-4 z-10 rounded-full bg-white shadow-md">
          <WishlistButton
            packageId={packageItem.id}
            initialWishlisted={initialWishlisted}
          />
        </div>
      </div>

      <div className="space-y-4 p-6">
        <h3 className="line-clamp-1 text-xl font-bold">
          {packageItem.title}
        </h3>

        <div className="flex items-center gap-2 text-gray-600">
          <MapPin className="h-4 w-4 text-blue-600" />
          <span>{packageItem.location}</span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <Clock className="h-4 w-4 text-blue-600" />
          <span>{packageItem.duration}</span>
        </div>

        <p className="line-clamp-3 text-sm leading-6 text-gray-600">
          {packageItem.description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <p className="text-2xl font-bold text-blue-600">
            ₹ {packageItem.price.toLocaleString("en-IN")}
          </p>

          <Link
            href={`/packages/${packageItem.slug}`}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}