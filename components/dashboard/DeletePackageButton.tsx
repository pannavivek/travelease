"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { deletePackage } from "@/lib/packages/actions/deletePackage";

type Props = {
  id: string;
};

export default function DeletePackageButton({ id }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this package?"
  );

  if (!confirmed) return;

  setLoading(true);

  try {
    await deletePackage(id);

    toast.success("Package deleted successfully.");

    router.refresh();
  } catch (error) {
    console.error(error);

    if (error instanceof Error) {
      toast.error(error.message);
    } else {
      toast.error("Something went wrong.");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <button
    onClick={handleDelete}
    disabled={loading}
    className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700 disabled:opacity-50"
    >
    {loading ? "Deleting..." : "Delete"}
    </button>
  );
}