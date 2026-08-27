import { Package } from "@/types/package";
import { getWishlistPackageIds } from "@/lib/wishlist/getWishlistPackageIds";

import PackageCard from "./PackageCard";

type PackagesGridProps = {
  packages: Package[];
};

export default async function PackagesGrid({
  packages,
}: PackagesGridProps) {
  const wishlistPackageIds = await getWishlistPackageIds();

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {packages.map((packageItem) => (
        <PackageCard
          key={packageItem.id}
          packageItem={packageItem}
          initialWishlisted={wishlistPackageIds.includes(packageItem.id)}
        />
      ))}
    </div>
  );
}