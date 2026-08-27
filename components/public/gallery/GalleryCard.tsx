import Image from "next/image";
import Link from "next/link";

import { Package } from "@/types/package";

type GalleryCardProps = {
  packageItem: Package;
};

export default function GalleryCard({
  packageItem,
}: GalleryCardProps) {
  return (
    <Link
        href={`/packages/${packageItem.slug}`}
        aria-label={`View ${packageItem.title} package`}
      className="group block overflow-hidden rounded-2xl"
    >
      <div className="relative h-72 overflow-hidden">
        <Image
        src={packageItem.image}
        alt={packageItem.title}
        fill
        sizes="(max-width: 768px) 100vw,
                (max-width: 1200px) 50vw,
                33vw"
        className="object-cover transition duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 transition group-hover:opacity-100" />

        <div className="absolute bottom-0 p-6 text-white">
          <h2 className="text-xl font-bold">
            {packageItem.title}
          </h2>

          <p className="mt-2 text-sm opacity-90">
            {packageItem.location}
          </p>
        </div>
      </div>
    </Link>
  );
}