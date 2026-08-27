import { notFound } from "next/navigation";

import PackageForm from "@/components/dashboard/PackageForm";
import { getPackageById } from "@/lib/packages/actions/getPackageById";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditPackagePage({
  params,
}: Props) {
  const { id } = await params;

  const pkg = await getPackageById(id);

  if (!pkg) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Edit Package
      </h1>

      <PackageForm packageData={pkg} />
    </div>
  );
}