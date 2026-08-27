import Link from "next/link";
import { getPackages } from "@/lib/packages/actions/getPackages";
import PackageTable from "@/components/dashboard/PackageTable";

export default async function PackagesPage() {
  const packages = await getPackages();
  

   return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Tour Packages</h1>

        <Link
          href="/dashboard/packages/create"
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + Add Package
        </Link>
      </div>

      <PackageTable packages={packages} />
    </div>
  );
}
