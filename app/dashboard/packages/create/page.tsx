import PackageForm from "@/components/dashboard/PackageForm";

export default function CreatePackagePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">
        Create Package
      </h1>

      <PackageForm />
    </div>
  );
}