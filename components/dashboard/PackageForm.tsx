"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import PackageImage from "./PackageImage";


import { generateSlug } from "@/lib/packages/generateSlug";
import { uploadImage } from "@/lib/packages/uploadImage";
import { validatePackage } from "@/lib/packages/validation";
import { createPackage } from "@/lib/packages/actions/createPackage";
import { Package } from "@/types/package";
import { updatePackage } from "@/lib/packages/actions/updatePackage";

type PackageFormProps = {
  packageData?: Package;
};

export default function PackageForm({
  packageData,
}: PackageFormProps) {
const router = useRouter();

const [loading, setLoading] = useState(false);
const [selectedFile, setSelectedFile] = useState<File | null>(null);

const [title, setTitle] = useState(packageData?.title ?? "");
const [location, setLocation] = useState(
  packageData?.location ?? ""
);
const [duration, setDuration] = useState(
  packageData?.duration ?? ""
);
const [price, setPrice] = useState(
  packageData?.price?.toString() ?? ""
);
const [description, setDescription] = useState(
  packageData?.description ?? ""
);
const [featured, setFeatured] = useState(
  packageData?.is_featured ?? false
);

const [preview, setPreview] = useState<string | null>(
  packageData?.image ?? null
);

const handleImageChange = (file: File | null) => {
  setSelectedFile(file);

  if (!file) {
    setPreview(null);
    return;
  }

  setPreview(URL.createObjectURL(file));
};

const handleRemoveImage = () => {
  setSelectedFile(null);
  setPreview(null);
};


const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const validationError = validatePackage({
    title,
    location,
    duration,
    price,
    description,
  });

  if (validationError) {
    toast.error(validationError);
    return;
  }

  if (!packageData && !selectedFile) {
  toast.error("Please select a package image.");
  return;
}
  setLoading(true);

  try {
  let imageUrl = packageData?.image ?? "";

  if (selectedFile) {
    imageUrl = await uploadImage(selectedFile);
  }

  const slug = generateSlug(title);

  const payload = {
    title,
    slug,
    location,
    duration,
    price: Number(price),
    description,
    image: imageUrl,
    is_featured: featured,
  };

  if (packageData) {
    await updatePackage(packageData.id, payload);
    toast.success("Package updated successfully.");
  } else {
    await createPackage(payload);
    toast.success("Package created successfully.");
  }
     router.refresh();
    router.push("/dashboard/packages");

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
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      <div>
        <label className="block mb-2 font-medium">
          Package Title
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded-lg border px-4 py-2"
          placeholder="Goa Beach Tour"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Location
        </label>

        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full rounded-lg border px-4 py-2"
          placeholder="Goa"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block mb-2 font-medium">
            Duration
          </label>

          <input
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full rounded-lg border px-4 py-2"
            placeholder="5 Days / 4 Nights"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Price
          </label>

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-lg border px-4 py-2"
            placeholder="19999"
          />
        </div>
      </div>

      <div>
        <label className="block mb-2 font-medium">
          Description
        </label>

        <textarea
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-lg border px-4 py-2"
        />
      </div>

      <div>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
          />

          Featured Package
        </label>
      </div>

      <div>


        <PackageImage
          preview={preview}
          onImageChange={handleImageChange}
          onRemoveImage={handleRemoveImage}
        />
      </div>

        <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-blue-600 px-6 py-3 text-white disabled:opacity-50"
        >
        {loading
            ? "Saving..."
            : packageData
            ? "Update Package"
            : "Save Package"}
        </button>
    </form>
  );
}